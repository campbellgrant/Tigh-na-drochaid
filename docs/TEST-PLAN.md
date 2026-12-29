# Test plan — development baseline

## Automated checks
Run npm run check and npm test. The initial suite verifies JavaScript syntax, configuration structure, local asset references and offline cache contents, app icons, and feedback form privacy controls. It is static/smoke-test coverage, not a claim of complete browser or hardware testing. CI should run these on development and PRs; add browser automation (including actual service worker tests and Playwright touch/keyboard viewport checks) in issue #3.

## Acceptance matrix (physical / browser testing)
| Test | Expected outcome | Initial status |
|---|---|---|
| Hub power-on, kiosk launch | App opens automatically, no desktop/taskbar in kiosk; account selector reachable by staff | Startup reported working; repeat exit test |
| 3 × 3 home | All nine tiles visible, legible, large touch targets; logo visible | Confirmed visually |
| Touch activities | Open every activity, correct prompts/buttons, feedback; Home returns to grid | Untested systematically |
| Drawing | Fingers draw without side panel; colour/clear controls work; no drawing stored | Untested |
| Gestures/widgets | No accidental OS overlays during activity; admin escape still works | Known issue #4 |
| iPad/iPhone | Responsive layout, touch and orientation changes | Baseline working; retest releases |
| Keyboard/accessibility | Visible focus, accessible names, navigation and no trapped keyboard focus | Untested |
| PWA offline (normal account) | First load online; disconnect and reload built-ins; online links say internet required | Untested |
| Kiosk offline | Test disconnect and restart separately; record Edge InPrivate storage behavior; do not promise persistence if it fails | Untested |
| Updates | New release identified, no partial updates, staff can reload safely; app works offline after update when supported | Remote logo/grid updates worked; formal regression test pending |
| External services | Appropriate content, sign-in/privacy, close or return, kiosk restrictions and camera/mic permission | Untested |
| Audio | Staff control volume; no unintended autoplay or unexpectedly loud output | Untested |
| Recovery | Approved rollback, power short-press/admin account, reboot, network restoration | Untested |
| Staff feedback | No network transmission or storage by default; export/print returns anonymous summary | Integrated form: test validation, review, clear, return to Home, offline navigation, and copy/download/print on iPad and staff account. |
| Privacy | No confidential information in repo, printed exports, content or analytics; no unauthorised assets | Review each release |

For each execution record date, device/account/browser, release commit, result (pass/fail/blocked/not run), non-identifying notes, and responsible reviewer. Report failures as GitHub issues without confidential details.
