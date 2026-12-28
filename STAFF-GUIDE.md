# Bridge House — staff guide

## Publish
Upload all files in this folder (not the ZIP) to the root of the main branch. In repository Settings > Pages choose Deploy from a branch, main, / (root), Save. Wait for deployment and open https://campbellgrant.github.io/Tigh-na-drochaid/ in Edge. First visit must be online. Test offline by disconnecting internet after the service worker has installed and reloading the same URL.

## Surface Hub
Open in Edge, use F11 for full screen or Apps > Install this site as an app if offered. For automatic launch on Windows sign-in, open Win+R, enter shell:startup and create a shortcut with target:

    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --start-fullscreen https://campbellgrant.github.io/Tigh-na-drochaid/

Adjust the executable path if necessary. This is not a locked-down kiosk. Ask IT about Assigned Access if needed. External links open separately; close the external tab/window to return. Calls require staff-managed accounts and camera/microphone permissions.

## Remote updates
Edit config.js for categories and links. Edit app.js for activities. For every release increment CACHE in sw.js (v1 to v2 etc.) in the same release. The application checks every five minutes while open and when returning to the foreground. Staff accept updates using the update button. Test changes online and offline before use.

## Privacy and safety
No application account, analytics or personal data collection. External sites have their own terms, cookies, possible charges and sign-in requirements. Staff should supervise browsing and calls; never put personal information or meeting links in this public repository. External resource links are suggested, not live-verified; check suitability, accessibility, costs and availability before deployment. Exercise is optional and staff supervised. No drawing is saved. Online resources are not cached. This is an initial prototype; test with staff and intended users before routine use.

## Identity and printing
Use the approved logo and app icons from the [branding folder](branding/README.md). Installed app and shortcut icons may be cached by Windows or Edge and may need reinstallation or shortcut recreation to show newly supplied icons. The home-screen logo updates with normal application releases.
