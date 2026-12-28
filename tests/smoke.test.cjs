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
  assert(Array.isArray(activities) && activities.length >= 1);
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
  for(const attr of html.matchAll(/(?:src|href)="([^"]+)"/g)) localAsset(attr[1]);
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
  for(const required of ['index.html','app.js','config.js','manifest.webmanifest',...m.icons.map(i=>i.src)]) assert(assets.includes(required),'Not precached: '+required);
});
test('staff feedback form is standalone and offers manual export, not network submission', () => {
  const html=read('docs/staff-feedback.html');
  assert(!/<form[^>]+action\s*=/i.test(html));
  assert(!/(?:fetch\(|XMLHttpRequest|<script[^>]+src=|localStorage|sessionStorage)/.test(html));
  assert(html.includes('Download feedback') && html.includes('Print feedback'));
});
