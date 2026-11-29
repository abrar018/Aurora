---
version: 1
slug: "src-app-demostage-tsx"
primary_target: "src/app/DemoStage.tsx"
related_targets: ["src/features","src/simulator","src/components"]
---

# Demo stage + phone app (whole frontend)

Scope: every screen in the phone app (onboarding, home, inventory, activity, review, shopping, household, Premium), the desktop demo stage and simulator panel, the 360 px drawer. Mode: Operate.

Audience/job: a projected room (judges, classmates) watches a presenter run the four-step story; the in-app persona is the household grocery shopper. Constraint: dark theme is what is projected; light must still pass AA. Must not feel playful or cartoony. Craft bar named by the user: Apple Home / Reminders.

## Direction contract

THESIS: ShelfSense looks like an app that already ships. It is the category standard, a calm native-grade household app, executed at Apple Home / Reminders craft, and it refuses gimmicks, emoji and novelty chrome. Credibility comes from precision.

OWN-WORLD: A true-black ground with elevated grouped surfaces (#1c1c1e, #2c2c2e) and hairline separators. One green tint for primary actions and "at home". Orange is reserved for anything awaiting review, red for removals and destructive actions, and each household member gets one fixed colour circle. System font stack on an iOS-like scale (large title, headline, body, footnote). Continuous 12–22 px radii and grouped inset lists. Groceries use monochrome line glyphs in tinted rounded squares, never emoji. The light theme mirrors grouped light (#f2f2f7).

STORY: In one pass the room sees an item cross the doorway and become one counted label in a shared list. An uncertain pass waits in orange until one tap fixes it, and shopping mode stops a duplicate. The presenter only presses Play demo and Next.

FIRST VIEWPORT: At 1280×720 the phone sits on the left at full height on a near-black stage (#111113 dark, #e3e3e8 light), which separates the bezel. It opens on Home: a large-title household name, then a 2×2 grid of status tiles in the Reminders smart-list style (At home, Needs review in orange, Shopping list, Activity), then a grouped list of latest activity, then a tab bar with line icons. Screen titles are the tab's noun. On the right is the simulator as an inspector: a large title, then the four-step story with its filled green Play demo, the primary action. It sits first because the presenter drives from it. Below it, one dark group holds the doorway drawing and two camera tiles. The manual pass sits under that as a row of standard select controls (Operate mode keeps controls standard). At 1920×1080 or larger the stage scales by 1.25.

FORM: The category standard (canon, chosen by the user on the decision page), held to the Apple Home / Reminders craft bar. seed:053c37742306c77b (the SEED REFERENCE the direction roll printed; the user then chose the canon card, and `--check-seed` reports it unknown on this machine). Signature move: a completed pass slides its row into the grouped list while the count tile ticks over, and a review item glows orange until resolved. Motion is 280 ms on cubic-bezier(.32,.72,0,1), and reduced motion makes it instant.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- None for the look. Product name is still a working name.
