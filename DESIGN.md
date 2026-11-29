---
name: ShelfSense
description: A calm, native-grade household fridge inventory, demoed beside its scanner simulator on a projector.
colors:
  stage: "#111113"
  true-black: "#000000"
  surface: "#1c1c1e"
  surface-2: "#2c2c2e"
  surface-3: "#3a3a3c"
  fill: "rgb(118 118 128 / 0.26)"
  label: "#ffffff"
  label-2: "rgb(235 235 245 / 0.7)"
  label-3: "rgb(235 235 245 / 0.42)"
  separator: "rgb(84 84 88 / 0.62)"
  at-home-green: "#30d158"
  on-tint: "#000000"
  review-orange: "#ff9f0a"
  remove-red: "#ff6961"
  link-blue: "#5eb1ff"
  member-1: "#5eb1ff"
  member-2: "#d38cff"
  bezel: "#2c2c2e"
  camera-feed: "#0c0d0e"
  feed-review-text: "#ffb340"
  feed-confirmed-text: "#5fe08a"
  feed-pill: "rgb(0 0 0 / 0.75)"
  feed-label: "#ffffff"
  stage-light: "#e3e3e8"
  grouped-light: "#f2f2f7"
  surface-light: "#ffffff"
  surface-2-light: "#e9e9ee"
  label-light: "#000000"
  label-2-light: "rgb(60 60 67 / 0.8)"
  separator-light: "rgb(60 60 67 / 0.24)"
  at-home-green-light: "#248a3d"
  tint-text-light: "#145a24"
  review-orange-light: "#c24e00"
  remove-red-light: "#d70015"
  link-blue-light: "#0050d8"
  member-2-light: "#8944ab"
typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: "40px"
    letterSpacing: "-0.025em"
  title-2:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: "28px"
    letterSpacing: "-0.02em"
  title-3:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "20px"
    fontWeight: 650
    lineHeight: "25px"
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: "22px"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.32
    letterSpacing: "-0.01em"
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "-0.01em"
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "0em"
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
  count-numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: "34px"
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  stage:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "22px"
  stage-sm:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
rounded:
  hairline-label: "4px"
  bbox: "6px"
  segment-thumb: "8px"
  field: "10px"
  button: "12px"
  group: "14px"
  dialog: "20px"
  sheet: "22px"
  bezel: "44px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  cell-y: "10px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  section: "28px"
  row-min: "52px"
  icon-row-inset: "64px"
components:
  button-primary:
    backgroundColor: "{colors.at-home-green}"
    textColor: "{colors.on-tint}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
    height: "44px"
    typography: "{typography.headline}"
  button-tinted:
    textColor: "{colors.at-home-green}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
    height: "44px"
  button-gray:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
    height: "44px"
  button-review:
    backgroundColor: "{colors.review-orange}"
    textColor: "{colors.on-tint}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
    height: "44px"
  button-plain:
    textColor: "{colors.link-blue}"
    padding: "10px 4px"
  button-sm:
    rounded: "{rounded.field}"
    padding: "6px 12px"
    height: "36px"
    typography: "{typography.subhead}"
  field:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    rounded: "{rounded.field}"
    padding: "10px 12px"
    height: "44px"
  group:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.group}"
  cell:
    padding: "10px 16px"
    height: "52px"
  badge:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label-2}"
    rounded: "{rounded.pill}"
    padding: "2px 9px"
    height: "24px"
  switch:
    backgroundColor: "{colors.surface-3}"
    rounded: "{rounded.pill}"
    width: "51px"
    height: "31px"
  switch-on:
    backgroundColor: "{colors.at-home-green}"
---

# Design System: ShelfSense

## Overview

**Creative North Star: "The App That Already Ships"**

ShelfSense is dressed as the category standard: a calm, native-grade household app held to Apple Home / Reminders craft. A true-black ground carries elevated grouped surfaces, hairline separators, a system font on an iOS-like scale, and one green tint. Credibility comes from precision, not novelty: nothing on screen is chrome for its own sake, and every colour other than neutral carries a state.

The system has two faces that share one token set. The phone app (left) is dense, grouped and native. The simulator (right) is an inspector: a large title, the four-step story card with its filled green Play demo, one group holding the doorway drawing and two dark camera tiles, and a row of standard select controls. Dark is the default and the projected theme; light is a grouped-light mirror tuned to the same AA targets, switched by `data-theme`.

Motion is a single signature, not decoration: a completed pass slides its row into the grouped list while the count tile ticks over, and a review item holds an orange outline until resolved. All of it rides one easing curve and collapses under reduced motion.

**Key Characteristics:**
- True-black app ground, near-black stage, grouped inset surfaces with hairline separators.
- One green tint for primary actions and "at home"; orange only for review; red only for removals.
- System font stack on an iOS-like ramp, tuned up for a projected room (17px body).
- Monochrome authored line glyphs (24px grid, 1.8 stroke) in tinted squares or circles. No emoji.
- Continuous radii from 10px (fields) through 14px (groups) to 44px (phone bezel).
- One easing curve, `cubic-bezier(0.32, 0.72, 0, 1)`, for every state and entrance.

## Colors

A neutral iOS-grade grayscale with four semantic hues, each owning exactly one meaning.

### Primary
- **At-Home Green** (`at-home-green`; light `at-home-green-light`, text `tint-text-light`): filled Play demo and primary buttons, the active tab, the "At home" tile chip, "Into fridge" direction text, Recorded badges, the switch when on, the high-confidence bounding box, the demo-focus outline for a completed pass. Tinted buttons and badges mix it into the surface (17% dark, 11% light) with tinted text.

### Secondary
- **Review Orange** (`review-orange`; light `review-orange-light`): everything awaiting a person's check. Needs-review tile count and chip, the header queue pill when pending, Needs-review badges, the Review button, the low-confidence bounding box, the review demo-focus outline, pending-review callouts.
- **Remove Red** (`remove-red`; light `remove-red-light`): "Out of fridge" direction text, remove badges, destructive buttons. Never a fill behind body text.

### Tertiary
- **Link Blue** (`link-blue`; light `link-blue-light`): plain text buttons ("See all", "End demo"), the focus ring, the shopping-list chip, the Premium star rows, the expiry calendar glyph, and the tint of non-produce grocery glyphs.
- **Member Circles** (`member-1` blue, `member-2` violet; light `member-2-light`): one fixed colour per household member, used only as a 20% wash behind the member's initial.

### Neutral
- **Stage** (`stage` / `stage-light`): the room behind the phone. Separates the bezel from the screen.
- **True Black** (`true-black`) / **Grouped Light** (`grouped-light`): the app's ground inside the phone.
- **Surface, Surface-2, Surface-3** (`surface`, `surface-2`, `surface-3`; light `surface-light`, `surface-2-light`): grouped lists and cards, nested wells and tile hover, segmented thumb and the off switch.
- **Fill** (`fill`): gray buttons, fields, badges, segmented track. Translucent so it sits correctly on any surface.
- **Label, Label-2, Label-3** (`label`, `label-2`, `label-3`; light `label-light`, `label-2-light`): primary text, secondary text and footnotes, chevrons and empty-state glyphs.
- **Separator** (`separator` / `separator-light`): one-pixel hairlines between rows and above the tab bar.
- **Camera Feed** (`camera-feed`; `#141517` in light): the near-black mock camera tiles, kept dark in both themes.

### Feed Palette (fixed, not themed)
The camera tiles are always dark, so their text uses fixed literal colours that are not CSS variables and do not switch with `data-theme`:
- **Feed Review Amber** (`feed-review-text`): low-confidence and review status text on the feed.
- **Feed Confirmed Green** (`feed-confirmed-text`): high-confidence and confirmed status text on the feed.
- **Feed Pill** (`feed-pill`): the 75% black pill behind that status text.
- **Feed Label** (`feed-label`): camera captions (at 85%) and food glyphs (at 90%).

These colours belong to the feed and are used only there. On app surfaces, keep using the themed review and tint tokens.

### Named Rules
**The One Meaning Per Hue Rule.** Green means done or at home, orange means waiting for review, red means leaving or destructive. Blue is the one non-state hue: links, focus, the shopping list, non-produce glyphs and member one. A state hue never appears in a role that is not its own.

**The Orange Is Earned Rule.** Orange appears only where something is uncounted and waiting on a person. With an empty queue, the screen carries no orange at all.

**The Tint-Mix Rule.** Soft coloured fills are always `color-mix` of the hue into the surface (10–20%), never a separate pastel token, so both themes stay in key.

## Typography

**Display Font:** System stack (-apple-system / SF Pro Text, Segoe UI Variable, Segoe UI, Roboto, Helvetica Neue)
**Body Font:** Same stack
**Label/Mono Font:** None distinct; counts and times use tabular numerals

**Character:** One native family doing every job, so the app reads as a platform citizen rather than a brand exercise. Weight and size carry hierarchy; negative tracking tightens as size rises.

### Hierarchy
- **Large Title** (700, 34px/40px, -0.025em, balanced): one per screen, the tab's noun or the household name; also the simulator's headline.
- **Title 2** (700, 22px/28px, -0.02em): sheet and dialog titles.
- **Title 3** (650, 20px/25px, -0.015em): section titles above groups, story-card and drawer titles (24px/30px at 2xl in the simulator).
- **Headline** (600, 17px/22px): row titles, button labels, tile labels, legends.
- **Body** (400, 17px/1.32, -0.01em): default text. Projected-room size; never smaller for running copy.
- **Subhead** (400, 15px/20px): secondary lines under titles, row metadata, small buttons and segmented options.
- **Footnote** (400, 13px/18px, 0em, label-2): row details, timestamps, group notes, honest-uncertainty notes, field labels (500).
- **Tab Label** (500, 12px/16px): tab bar only.
- **Count Numeral** (700, 30px/34px, -0.03em, tabular): status-tile counts; the Premium price runs the same treatment at 40px/46px.
- **Stage** (600, 16px/22px) and **Stage Small** (600, 15px/20px): the simulator steps up at xl for projector legibility. Status pills on the camera tiles use 16px. Camera captions, bounding-box labels and the doorway direction badge use 15px. The "Dual RGB camera band" label uses 16px. Below xl they fall back to 13px footnote and 15px subhead.

### Named Rules
**The Noun Title Rule.** A screen's large title is the tab's noun or the household's name. No eyebrow, kicker or label above it.

**The Tabular Count Rule.** Every count and timestamp uses tabular numerals so a ticking count never shifts its neighbours.

## Layout

Desktop is a stage: a two-column grid capped at 1720px, the phone in a `minmax(320px, 390px)` column (`minmax(340px, 400px)` at 2xl) and the simulator in the remaining fraction, gaps 24px / 32px / 40px across md / lg / 2xl. The phone fills the viewport height; its main area scrolls internally and the page never scrolls at 1280×720. At 1700×960 and above the whole stage zooms by 1.25 for the back of the room.

Below 768px the app goes full-screen with no bezel, and the simulator moves into a bottom sheet opened by a full-width tinted "Open scan simulator" button. Minimum width is 360px with no horizontal scroll.

Inside the phone the rhythm is iOS grouped: 16px side padding (20px at md), page heading then a 2×2 tile grid with 12px gaps, then section titles (28px above, 10px below) over grouped lists. Cells are at least 52px tall with 10px × 16px padding and 12px internal gaps. Separators inset 16px, or 64px when rows lead with an icon so the hairline starts at the text.

The simulator stacks at 12px (16px at 2xl): heading, status line, story card, visual group (doorway drawing plus two camera tiles), manual-pass form in a five-column row at xl, and a footer of small gray buttons above a hairline.

## Elevation & Depth

Tonal layering, not shadows. Depth inside the app is the step from true black to surface to surface-2/3, plus hairlines. Shadows appear only on objects that physically sit above the plane.

### Shadow Vocabulary
- **Device lift** (`box-shadow: 0 30px 70px rgb(0 0 0 / 0.6), 0 2px 6px rgb(0 0 0 / 0.4)`; light `0 30px 60px rgb(20 20 40 / 0.22), 0 2px 6px rgb(20 20 40 / 0.12)`): the phone bezel and modal dialogs.
- **Thumb** (`box-shadow: 0 2px 6px rgb(0 0 0 / 0.18)`): the selected segment of a segmented control.
- **Knob** (`box-shadow: 0 3px 8px rgb(0 0 0 / 0.2), 0 1px 1px rgb(0 0 0 / 0.16)`): the switch knob.
- **Scrim** (`rgb(0 0 0 / 0.62)`): dialog backdrop.

### Named Rules
**The Flat Group Rule.** Groups, cards and tiles never cast shadows. If a container needs separation, it moves one surface step.

## Shapes

Continuous rounded rectangles that scale with the object: 4px on bounding-box labels, 6px on bounding boxes, 8px segment thumb, 10px fields, small buttons and segmented track, 12px buttons and inline callouts, 14px groups, 20px dialogs, 22px bottom-sheet top corners, 44px phone bezel with a 10px bezel border. Badges, the switch, icon chips, member avatars and the sheet grabber are full pills or circles. Grocery glyph tiles use a proportional radius (26% of their size, about 10px at 40px). No borders on containers; edges come from surface steps and hairlines. The only outlines are the focus ring and the demo-focus outline.

## Components

### Buttons
Native and quiet; one filled green action per view.
- **Shape:** gently rounded (12px), 44px minimum height; small 36px at 10px radius.
- **Primary:** green fill with black text in dark, white in light. Reserved for the single driving action (Play demo, Next, Continue).
- **Tinted:** green mixed into the surface with green text, for secondary positive actions (Simulate pass, Finish setup, open simulator).
- **Gray:** translucent fill with label text, the default.
- **Review:** orange fill, only to open a pending review.
- **Plain:** blue text with no fill; underlines on hover.
- **Destructive:** gray fill with red text.
- **Hover / Active / Disabled:** a hover wash over the fill; press scales to 0.98 over 160ms on the iOS curve; disabled drops to 40% opacity.

### Chips (Badges)
- **Style:** pill, 24px tall, 13px semibold, fill background with label-2 text; optional 14px leading glyph.
- **State:** tint (Recorded), review (Needs review · not counted), remove, neutral (Dismissed, Demo). The header queue pill turns solid orange while anything is pending.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** surface on the true-black ground; nested wells use surface-2.
- **Shadow Strategy:** none (see Elevation).
- **Border:** none; rows split by inset hairlines.
- **Internal Padding:** 16px panels, 12px tiles, 10px × 16px cells.

### Inputs / Fields
- **Style:** translucent fill, no stroke, 10px radius, 44px tall, 17px text. Selects carry a gray chevron; search carries a leading magnifier.
- **Focus:** the global 3px link-blue ring at 2px offset.
- **Disabled:** 45% opacity, not-allowed cursor.

### Navigation
- **Tab bar:** five equal columns over a hairline on the app ground; 25px line icon over a 12px medium label. Active tab is green; inactive is label-2 and lifts to label on hover.
- **Header:** the band glyph in green plus the wordmark in headline weight, then the review-queue pill (neutral at zero, solid orange with on-review text while anything is pending) and a neutral Demo badge.
- **Screen titles:** the noun of the screen: Inventory, Activity, Review, Shopping, Expiry alerts, Meal ideas, Purchase history, Upgrade. Home uses the household's name.

### Status Tile
The Reminders smart-list tile: a 34px circular icon chip in its hue, a 30px tabular count top-right, headline label in label-2 and a truncated footnote. Hover steps to surface-2. The Needs-review count turns orange only when non-zero.

### Grocery Glyph
Monochrome line glyph in a tinted rounded square: green for produce, blue for everything else, 15% hue mixed into surface-2. Every grocery, everywhere, uses this tile.

### Demo Focus
The signature. The newest or scripted item is wrapped in a 14px block with a 2px inset outline and a 10% hue wash (green, or orange while awaiting review). It slides in with `row-in` (420ms) while the related count ticks over (`count-tick`, 380ms), both on the iOS curve and both off under reduced motion.

### Camera Tile
A near-black feed tile in both themes with a 10px radius. Its parts are a camera glyph with a "Left RGB · on device" caption in white at 85%, food glyphs only (white at 90%), and a 2px bounding box (green when high, orange when low) with a solid labelled tab. A status pill in the bottom corner uses the fixed feed palette: amber text for low or review, green for high or confirmed, on a 75% black pill. Text steps up to the stage sizes at xl. Never a person.

### Paywall
A locked Premium feature keeps its noun title. Below it comes "Included with Premium" in Title 2, then a lock badge. Every price and upgrade line carries a neutral "Demo — no charge" badge with an info glyph, and the upgrade card's outline uses the separator colour.

## Do's and Don'ts

### Do:
- **Do** keep one filled green button per screen or panel and let gray carry everything else.
- **Do** use orange only for uncounted, waiting-on-a-person states, and let it disappear when the queue is empty.
- **Do** build soft fills as `color-mix` of the hue into the surface (10–20%).
- **Do** draw every icon from the authored 24px, 1.8-stroke line set, and set groceries in tinted rounded squares.
- **Do** run every transition on `cubic-bezier(0.32, 0.72, 0, 1)` and make it instant under `prefers-reduced-motion`.
- **Do** keep body copy at 17px and footnotes at 13px minimum; the room reads from the back.
- **Do** check every new pairing for AA in both the dark and the grouped-light theme.

### Don't:
- **Don't** use emoji, illustrated mascots or novelty chrome anywhere.
- **Don't** put an eyebrow, kicker or label above a screen title.
- **Don't** add shadows to groups, tiles or cards; step the surface instead.
- **Don't** show confidence as a number, percentage or meter; the only confidence vocabulary is high/low with green/orange.
- **Don't** give a household member more than one colour; each member keeps one fixed circle wash everywhere.
- **Don't** stroke groups, tiles or cards; between rows, use the inset hairline.
