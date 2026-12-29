# Development and release workflow

## Branches
- main is production, currently deploying automatically through GitHub Pages.
- development is integration/review; create short-lived branches off development named feature/<issue>-short-title or fix/<issue>-short-title.
- PRs into development must include tests and acceptance criteria. A release PR from development to main must be explicitly approved by Campbell; never merge it automatically. Do not use production as a test environment.
- The separate [hosted development preview](https://campbellgrant.github.io/Tigh-na-drochaid-dev/) is configured; branch protection is tracked in issue #1. Production remains on main.

## Codex setup (owner action)
1. Open Codex on web or desktop and create a cloud environment for campbellgrant/Tigh-na-drochaid; select development and apply repo instructions in AGENTS.md.
2. Choose Node 22+; no app dependencies are needed for current baseline. Run npm test and npm run check. Verify permissions/environment before assigning the first feature.
3. Start Codex tasks against a specific issue and ask for a feature branch, tests and a PR; pause before merging. Product Owner can start/review tasks from iPad once the environment is available.
4. Keep credentials out of this repository. If GitHub automation is enabled, limit permissions and require review.

## Local preview / checks
From repository root:
- npm run check
- npm test
- python3 -m http.server 8000
- Open http://localhost:8000/ (offline service workers need localhost or HTTPS; opening the production app via file:// is not a valid PWA test).
- The feedback page is linked from the activity home screen. Choose Submit staff feedback online to open the separate, no-account intake form; its submissions enter the private product backlog. The offline worksheet can instead be used locally from assets/staff-feedback.html; it does not send anything. Download/copy/print a note and share through the agreed private channel. Do not submit raw notes to GitHub.
- To review on an iPad, open the isolated development preview. It refreshes from development twice an hour and can be dispatched manually in the preview repository. Never repoint production GitHub Pages to development. Use synthetic non-sensitive content for preview.

## Release checklist
- Confirm approved issues, PR diff and test results; review physical Hub where appropriate.
- Confirm cache asset list and a unique incremented service-worker cache version with runtime changes. Use relative URLs so GitHub Pages project path works.
- Document new features, known limitations, compatibility and smoke tests. Create a tagged release only after Product Owner approval.
- Merge approved PR into main and verify GitHub Pages deployment matches the selected commit. On Hub, accept offered update/relaunch, then confirm Home, representative activities and offline behavior on actual hardware.
- If a regression occurs, leave affected users on the last working release where possible. Prepare a revert/roll-forward PR to restore prior behavior with a fresh cache version and obtain approval; ensure old and new cache handling is tested.
