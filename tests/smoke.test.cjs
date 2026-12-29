const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
function localAsset(url) {
  assert(!/^(?:https?:|data:|\/)/i.test(url), 'Expected relative asset: '+url);
  const target = path.resolve(root,url.split(/[?#]/)[0]);
  assert(target === root || target.startsWith(root+path.sep),'Asset outside project: '+url);
  assert(fs.existsSync(target),'Missing local asset: '+url);
}
test('activity configuration is nonempty, unique and uses HTTPS resource links', () => {
  const sandbox={window:{}}; vm.runInNewContext(read('config.js'),sandbox,{timeout:1000});
  const activities=sandbox.window.activities;
  assert(Array.isArray(activities) && activities.length === 9, 'Preserve nine activity tiles');
  const titles=new Set();
  for(const a of activities) {
    assert(typeof a.title==='string' && a.title.trim());
    assert(!titles.has(a.title),'Duplicate activity title'); titles.add(a.title);
    assert(typeof a.icon==='string' && a.icon.trim());
    assert(a.local || (a.links && a.links.length));
    for(const link of a.links||[]) {
      assert(Array.isArray(link) && link.length===2);
      assert(typeof link[0]==='string' && link[0].trim());
      assert.equal(new URL(link[1]).protocol,'https:');
    }
  }
});
test('HTML references exist, and core scripts and controls are present', () => {
  const html=read('index.html');
  for(const attr of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (attr[1].startsWith('https://')) assert.equal(attr[1], 'https://tigh-na-drochaid-staff-register.gleamingtamarind3.chatgpt.site/', 'Only the approved reviewer dashboard link is allowed');
    else localAsset(attr[1]);
  }
  assert.match(html, /id="product-backlog-link" href="https:\/\/tigh-na-drochaid-staff-register\.gleamingtamarind3\.chatgpt\.site\/" referrerpolicy="no-referrer" rel="noreferrer">Product backlog \(reviewers\)/);
  assert(html.indexOf('id="product-backlog-link"') < html.indexOf('id="grid"'));
  for(const id of ['home','status','update','heading','grid','activity']) assert(html.includes('id="'+id+'"'),'Missing '+id);
  assert(html.includes('src="config.js"') && html.includes('src="app.js"'));
});
test('manifest has a scoped, standalone relative entry point and valid icon assets', () => {
  const m=JSON.parse(read('manifest.webmanifest'));
  assert.equal(m.start_url,'./'); assert.equal(m.scope,'./'); assert.equal(m.display,'standalone');
  assert(m.icons.some(i=>i.sizes==='192x192')); assert(m.icons.some(i=>i.sizes==='512x512'));
  for(const i of m.icons) localAsset(i.src);
});
test('service worker precache covers core UI, scripts, and manifest icons', () => {
  const sw=read('sw.js');
  assert(/CACHE=['"]bridge-house-v\d+['"]/.test(sw),'Versioned cache required');
  const match=sw.match(/ASSETS\s*=\s*\[([^\]]+)\]/);
  assert(match,'Missing cache asset list');
  const assets=[...match[1].matchAll(/['"]([^'"]+)['"]/g)].map(m=>m[1].replace(/^\.\//,''));
  for(const file of assets) localAsset(file||'./');
  const m=JSON.parse(read('manifest.webmanifest'));
  for(const required of ['index.html','app.js','config.js','manifest.webmanifest','assets/staff-feedback.html',...m.icons.map(i=>i.src)]) assert(assets.includes(required),'Not precached: '+required);
});
test('staff feedback is linked separately from nine activities and precached', () => {
  const html=read('index.html');
  assert.match(html, /id="staff-feedback-link" href="assets\/staff-feedback\.html"/);
  assert(html.indexOf('id="staff-feedback-link"') < html.indexOf('id="grid"'));
  const form=read('assets/staff-feedback.html');
  assert.match(form, /href="\.\.\/index\.html"/);
  for (const [,url] of form.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (url.startsWith('https://')) {
      assert(['https://tigh-na-drochaid-staff-register.gleamingtamarind3.chatgpt.site/submit/qxLz9LslfC0zA8cc-e3NWmweRrxIl8iy','https://tigh-na-drochaid-staff-register.gleamingtamarind3.chatgpt.site/'].includes(url),'Only approved staff register links are allowed');
    } else localAsset(path.posix.normalize(path.posix.join('assets',url)));
  }
});
test('offline worksheet offers manual export, not automatic network submission', () => {
  const html=read('assets/staff-feedback.html');
  assert(!/<form[^>]+action\s*=/i.test(html));
  assert(!/(?:fetch\(|XMLHttpRequest|sendBeacon|<script[^>]+src=|localStorage|sessionStorage|document\.cookie)/.test(html));
  assert(html.includes("connect-src 'none'") && html.includes("form-action 'none'"));
  assert(html.includes('autocomplete="off"'));
  for(const label of ['Review feedback','Download feedback','Copy feedback','Print feedback','Clear form']) assert(html.includes(label));
  assert(html.includes('Keep feedback anonymous'));
});
test('staff feedback rejects blank input and builds an anonymous plain-text summary', () => {
  const html=read('assets/staff-feedback.html');
  const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements=new Map();
  for(const id of ['feedback','summary','message','current','change','review','clear','home-link','online-feedback-link','reviewer-backlog-link','online-status','download','copy','print']) {
    elements.set('#'+id,{value:'',error:'',textContent:'',handlers:{},addEventListener(type,fn){const previous=this.handlers[type];this.handlers[type]=previous?e=>{previous(e);fn(e)}:fn},setCustomValidity(v){this.error=v},focus(){}});
  }
  const get=id=>elements.get('#'+id);
  get('feedback').reportValidity=()=>!get('current').error&&!get('change').error;
  get('feedback').reset=()=>{get('current').value='';get('change').value='';};
  let copied, printed=0;
  const ctx=vm.createContext({document:{querySelector:s=>elements.get(s)},FormData:class{*[Symbol.iterator](){yield ['Activity','Puzzles'];yield ['Current situation',get('current').value];yield ['Suggested change or what to keep',get('change').value];}},navigator:{onLine:true,clipboard:{async writeText(t){copied=t;}}},window:{confirm:()=>true,print:()=>printed++}});
  vm.runInContext(script,ctx,{timeout:1000});
  assert.match(html, /id="online-feedback-link" href="https:\/\/tigh-na-drochaid-staff-register\.gleamingtamarind3\.chatgpt\.site\/submit\/[A-Za-z0-9_-]+" referrerpolicy="no-referrer" rel="noreferrer"/);
  assert.match(html, /Offline feedback worksheet/);
  let prevented=false;
  ctx.navigator.onLine=false;
  get('online-feedback-link').handlers.click({preventDefault(){prevented=true;}});
  assert(prevented); assert.match(get('online-status').textContent,/You are offline/);
  prevented=false;
  get('reviewer-backlog-link').handlers.click({preventDefault(){prevented=true;}});
  assert(prevented,'Reviewer backlog should not navigate offline');
  ctx.navigator.onLine=true; prevented=false;
  get('online-feedback-link').handlers.click({preventDefault(){prevented=true;}});
  assert(!prevented);
  get('reviewer-backlog-link').handlers.click({preventDefault(){prevented=true;}});
  assert(!prevented);
  assert.match(html, /id="reviewer-backlog-link" href="https:\/\/tigh-na-drochaid-staff-register\.gleamingtamarind3\.chatgpt\.site\/" referrerpolicy="no-referrer" rel="noreferrer">Private product backlog \(sign-in required\)/);
  get('feedback').handlers.input({target:get('current')});
  ctx.window.confirm=()=>false;
  get('online-feedback-link').handlers.click({preventDefault(){prevented=true;}});
  assert(prevented,'Warn before leaving an edited offline worksheet');
  ctx.window.confirm=()=>true;
  get('current').value='  ';get('change').value='Larger choices';
  assert.equal(vm.runInContext('note()',ctx),null);
  get('current').value='Small answer buttons';
  const note=vm.runInContext('note()',ctx);
  assert.match(note,/anonymous staff feedback/);
  assert.match(note,/Small answer buttons/);
  assert.match(note,/Larger choices/);
  assert.equal(get('summary').textContent,note);
  get('print').handlers.click();
  assert.equal(printed,1);
  get('clear').handlers.click();
  assert.equal(get('current').value,'');
  assert.equal(get('summary').textContent,'Complete the form to prepare a feedback summary.');
});

test('home reviewer link stays available online and guards offline navigation', () => {
  const source=read('app.js');
  const handler=source.match(/\$\('product-backlog-link'\)\.addEventListener\('click',([\s\S]*?)\);window\.addEventListener\('online'/);
  assert(handler,'Missing online navigation guard');
  const status={textContent:''};let prevented=false;
  const ctx=vm.createContext({navigator:{onLine:false},$:id=>{assert.equal(id,'status');return status}});
  const fn=vm.runInContext('('+handler[1]+')',ctx);
  fn({preventDefault(){prevented=true}});
  assert(prevented);assert.match(status.textContent,/requires internet/);
  prevented=false;ctx.navigator.onLine=true;fn({preventDefault(){prevented=true}});assert(!prevented);
});
