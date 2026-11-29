# ShelfSense

Frontend-only demo. Follow CLAUDE.md and consult ENGG525_Final_Report.docx
before adding product behavior or claims.

## Local setup

Use Node.js 24 LTS and npm 11. Exact dependency versions are recorded in
package.json and package-lock.json.

```sh
npm ci
npm run dev
```

On Windows PowerShell, use npm.cmd if execution policy blocks npm.ps1.
Stop the dev server with Ctrl+C before running npm ci on Windows: Vite can
lock Tailwind's lightningcss native binary, causing npm ci to fail with EPERM.
Open the local URL printed by Vite. No environment variables, credentials,
backend, database or external APIs are required.

```sh
npm run build
npm run lint
npm test
npm run preview
```

The static build is written to dist/. Relative asset paths and hash routing
support static hosts including GitHub Pages. The scaffold includes React,
strict TypeScript, Tailwind CSS, React Router, Zustand, light/dark theme tokens
and a storage adapter that tolerates unavailable localStorage.
Feature development follows the phases in CLAUDE.md.

## Phase 1 foundation

The desktop stage contains a phone shell and basic scan controls. On mobile,
the app fills the viewport and scan controls open in a modal drawer.

Use Tailwind utilities for component styling and responsive layouts. Design
tokens remain CSS variables exposed through Tailwind's theme; index.css holds
only tokens and shared element defaults. On mobile, the shell uses the dynamic
viewport height and only its main content scrolls, keeping navigation visible.

Fictional catalogue, household and seed history live in src/data/. Zustand
persists inventory and events with versioned, validated browser storage.
Blocked storage falls back to in-memory state; malformed snapshots use seeds.

New scanner events enter exclusively through simulateScan({ item, direction,
confidence, member, scanId? }). Each call is one completed pass and changes a
whole-item/container count by one. Reuse scanId for retries of the same pass.
The entry point refuses scans until camera consent and all setup steps are
complete. Revoking consent immediately blocks new scans without changing
existing inventory or activity. The simulator controls show the same restriction.
High/low confidence is an explicit simulator choice, not a measured accuracy
threshold. Low-confidence events and removals with no stock await review.
Confirming/correcting applies an event once; dismissing changes no stock.
Counts cannot go below zero. resetDemo() restores seed data for development.

Lint warnings fail the lint command. Engine, persistence and scan-entry tests
run with Node's built-in test runner; no additional test dependency is needed.

## Phase 2 core screens

First-time visitors complete a five-step demo setup: welcome, camera consent,
simulated pairing, fit guidance and concept alignment. No actual camera,
network discovery or calibration is used. Setup choices are persisted in the
separate, validated shelfsense-preferences storage entry. Revoking consent in
Household returns the app to the privacy step without deleting groceries.

The app includes:

- Home with inventory totals, pending scans and recent activity.
- Inventory with grocery search, category and stock filters.
- Activity with search, status, direction and household-member filters.
- Review with one-tap confirmation, item/direction correction and dismissal.
  Corrections retain the original suggestion in activity and apply once.
- Shopping mode with live stock checks, explicit duplicate warnings and a
  persistent shopping list. List changes never change inventory counts.
- Household with a local name editor, demo profile selection, scanner setup
  details and consent revocation. There are no real accounts or invitations.

The five bottom tabs cover Home, Inventory, Shop, Activity and Household.
The header Review link displays the pending count. All routes share the
fixed-height mobile shell with independently scrolling content.

To walk through the core story manually, complete setup, submit a high-
confidence pass in the simulator and check Inventory and Activity. Submit a
low-confidence pass, confirm it in Review, then search for that grocery in
Shop. Adding a stocked item prompts a duplicate warning; Skip duplicate keeps
the shopping list unchanged. Reload to verify local persistence.

## Phase 3 Premium demo

Open Premium from Home or Household. The optional plan is displayed as
$4.99 CAD/month with "Demo — no charge" throughout the mock upgrade flow.
Unlocking stores a local demo entitlement; no payment details, subscription
service or checkout is used. Feature links remain locked until the demo is
enabled, including direct links to /premium/expiry, /premium/meals and
/premium/history. Return to free demo on the Premium page relocks them without
changing the free inventory or deleting saved sample dates.

- Expiry alerts use clearly labelled example dates for at-home grocery types.
  Dates can be edited or cleared, filtered, and shown as in-app reminders.
  No freshness, food-safety or package-date recognition is inferred. Dates are
  independent of scans, and no system or push notifications are sent.
- Meal ideas match static example recipes against live inventory. Missing
  grocery types can be added to the existing shopping list without changing
  fridge counts. A recorded container does not establish its remaining volume.
- Purchase history contains fictional records with grocery, member and date
  filters. Scanner additions are movements, not evidence of purchases, and
  never create purchase records or spending totals.

Premium state uses the versioned, validated shelfsense-premium storage entry
and the same storage fallback as the rest of the app. Unit tests cover plan
gates, calendar dates, live inventory matching, history filters and persistence.

## Phase 4 simulator and projector mode

The desktop stage fits 1280×720 and 1920×1080 viewports without page scrolling.
The phone and simulator use the viewport height; phone content scrolls internally.
At narrower sizes, the simulator remains available in the mobile drawer.

Manual passes animate a catalogue grocery across a dual-RGB-camera doorway
diagram. Left and right food-only mock views show the label and bounding box.
High/low are explicit demo inputs, never recognition scores. The completion
coordinator calls simulateScan once with a stable pass ID, including when both
the animation event and timer fallback fire. Reset or consent revocation cancels
an unfinished pass. Reduced motion shortens animation while retaining completion.

Play demo opens a confirmation before resetting all stores to demo-ready. The
presenter then uses Next and Back for the four-step story:

1. Milk crosses inward, then Activity highlights the completed pass.
2. Inventory highlights the updated milk count.
3. Yogurt crosses inward with low demo confidence. Confirm Yogurt on the phone,
   or use Do it for me in the simulator; Next waits for confirmation.
4. Shopping searches milk and displays the Already at home duplicate warning.

Back revisits a step without replaying completed passes. Manual passes pause
during the script. End demo keeps completed passes; Play demo can start another
deterministic run. Script sequencing is a pure reducer in src/simulator/script.ts.

First run and Demo-ready both require confirmation and reset inventory/activity,
preferences (including household, shopping list and active member), and Premium.
First run returns to setup with scanning disabled. Demo-ready reaches completed
setup through grantConsent, pairScanner, acknowledgeFit(800) and finishAlignment,
leaving Premium free and the shopping list empty. A demo-ready reset grants demo
consent only; no real camera is used. Premium dates and fictional purchase
history retain their Phase 3 behavior outside these explicit resets.

On mobile the script launch is hidden; manual passes, both mock views and both
confirmed reset options remain available. No new dependencies are required.
