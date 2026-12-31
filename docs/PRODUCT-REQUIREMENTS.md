# Tigh na Drochaid — product requirements (working draft)

**Purpose:** Make the resource centre's Surface Hub an enjoyable, distinctive, low-friction activity space. Present meaningful adult-appropriate activities for varied abilities, with staff support as needed. These are initial requirements, not claims of clinical effectiveness.

**Product Owner:** Campbell Grant. **Stakeholders:** resource centre staff, service users and carers (where appropriate). **Delivery:** product planning, requirements and UX with ChatGPT; engineering and tests with Codex; code, backlog, reviews and releases in GitHub. Staff participate in discovery, prioritisation and acceptance.

## Current verified baseline (28 December 2026)
- Physical Surface Hub 2S, Windows 11, Edge; local Administrator, Staff and Kiosk accounts reported. App launches in kiosk/standalone use. Three-by-three activities and new logo confirmed working by Product Owner; user says short power-button press reached the Windows account selector. Repeat before relying on it. iPad and iPhone work.
- Production commit: 86a43ad37da054257805c14f270e81c04d1bb388; current production is main. Built-in experiences include basic tapping notes, prompts, questions, colour changes and drawing; online resource links and calls need internet and separate staff permissions.
- Outstanding: persistent offline behaviour in kiosk, external links, calling, update/recovery, gestures/widgets and broader accessibility testing. Do not confuse verified startup with verified kiosk safety.

## In scope / proposed priorities
| Area | User story / acceptance direction | Backlog |
|---|---|---|
| Foundations | Review isolated preview before production; test and approve releases | #1, #3 |
| Staff input | Staff can submit actionable feedback privately and see its disposition | #2 |
| Device management | No inadvertent Windows gesture panels; staff retain admin recovery | #4 |
| Play | Engaging adult-friendly, accessible puzzles, hints and difficulty | #5 |
| Accessibility | Consistent navigation, adjustable presentation and comfort | #6 |
| Local history | Authorised images and reminiscence prompts about Skye | #7 |
| Explore | Guided virtual journeys, offline fallback | #8 |
| Creativity | Drawing, sensory scenes and music resources with volume control | #9 |
| Staff tools | Approved content management separated from kiosk | #10 |
| Pilot | Staff/service-user feedback, reliability checks, release acceptance | #11 |

## Essential product qualities
- Start on the stable home screen and remain usable with touch. Nine large visible tiles in the primary 3 × 3 landscape layout; accessible labels and predictable Home/Back; avoid unnecessary scrolling on the Hub.
- Support keyboard navigation, visible focus, readable high contrast, no compulsory timed tasks, configurable volume and reduced motion; accommodate differing abilities respectfully.
- Separate built-in offline activities from clearly identified online resources. Preserve safe update and recovery procedures; no need for a Microsoft 365 subscription for the core static app.
- Respect privacy: no service-user identities, case notes, photos, health details or private communications in public GitHub. Ask staff to describe general needs rather than individual circumstances. No behavioural tracking by default.
- Use approved/licensed content and record attribution. Staff supervise external sites, calls and optional exercises. Assess third-party costs and suitability.
- Future content editing or storage requires a privacy/access decision and staff workflow; do not commit credentials or private content.

## Feedback-to-requirement process
1. Gather staff suggestions using docs/STAFF-FEEDBACK.md or the standalone feedback form. Consult service users via staff-supported, optional participation.
2. Identify problem, user benefit, context, frequency, accessibility constraints and example acceptance criteria without identifying anyone.
3. Product Owner and staff triage: Must / Should / Could / Not now. Combine duplicates, preserve rationale and note unresolved questions.
4. Turn approved anonymous summaries into issues; agree acceptance criteria with staff. Review preview; record accepted, needs changes or deferred.
5. Publish a non-sensitive summary of what changed and what remains outstanding at the next staff check-in.

These requirements are deliberately provisional until staff consultation. Reassess sprint priorities after feedback, rather than building features simply because they are technically possible.
