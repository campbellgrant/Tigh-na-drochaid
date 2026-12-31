# Tigh na Drochaid — engineering instructions

## Purpose and release protection
Build an adult-friendly, accessible activity application for the community resource centre in Portree; the Surface Hub 2S running Windows 11 in Edge kiosk/PWA mode is the primary target. The iPad and iPhone are secondary review devices. The live site is https://campbellgrant.github.io/Tigh-na-drochaid/ and deploys from main. **Do not push directly to main, merge a PR, change hosting settings, publish a release, or alter the physical Hub without explicit Product Owner approval.** Use development and short-lived feature branches. Read docs/PRODUCT-REQUIREMENTS.md, docs/DEVELOPMENT.md and docs/TEST-PLAN.md; link work to a GitHub issue and report limitations.

- Preserve the approved brand, existing nine activities, simple 3 × 3 Hub home grid and accessible Home navigation unless an approved story changes them.
- Keep the static PWA architecture until a documented decision authorises a backend. Separate reusable activity code gradually; use small commits and minimal dependencies. Use relative asset URLs under the GitHub Pages subpath.
- Accessible touch and keyboard controls; no hidden time limits, forced motion, autoplay, or startling feedback. Respect reduced motion and contrast. Staff-supervised optional activities must not be presented as medical treatment.
- Do not collect personal or health details, add tracking, publish service-user photos, secrets, staff contact details or raw staff feedback in this public repository. Curate authorised or public-domain visual/audio materials; record permissions and attribution. Do not store protected music without authorisation.
- Run npm test and npm run check. For runtime changes update offline precache and advance the service-worker cache version; do not claim offline persistence in Edge InPrivate kiosk without testing. Test installed PWA, online/offline, mobile and actual Hub where possible. Record what was and wasn't tested.
- Staff feedback is evidence for the product backlog, not a release approval. Use the consultation process in docs/STAFF-FEEDBACK.md. Final priorities and acceptance belong to Product Owner.
