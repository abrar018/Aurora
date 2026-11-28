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
the app fills the viewport and scan controls open in a modal drawer. Home,
Inventory, Activity and Household routes are previews for Phase 2.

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
High/low confidence is an explicit simulator choice, not a measured accuracy
threshold. Low-confidence events and removals with no stock await review.
Confirming/correcting applies an event once; dismissing changes no stock.
Counts cannot go below zero. resetDemo() restores seed data for development.

Lint warnings fail the lint command. Engine, persistence and scan-entry tests
run with Node's built-in test runner; no additional test dependency is needed.
