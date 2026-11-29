# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience for this demo:** ENGG 525 (Fall 2026, Group 7) instructors, judges and classmates. They watch a live presentation shown split-screen on a projector, and they decide whether the venture is credible and well thought through. They see the demo from across a room and don't touch it.
- **Product persona the app is designed for:** the household grocery shopper in a Calgary home with two or more people who regularly buy perishables. Their job is to know what's already in the fridge while shopping or planning meals, so they don't buy duplicates or forget perishables, even when other people in the household add or remove food. Other household members affect how accurate the inventory is, but they aren't the buyer.

## Product Purpose

ShelfSense is a frontend-only demo of a retrofit fridge scanner. A band mounts on the top front of an existing fridge. Two wide-angle RGB cameras at its ends face inward toward the doorway, and an on-device processor (Raspberry Pi 5 + AI HAT+) records each completed **add** or **remove** once. Only item labels sync to a shared household inventory in a mobile app.

For this artifact, success means the scripted four-step story runs end to end in front of an audience:

1. An item passes the doorway.
2. It appears live in activity and inventory.
3. A low-confidence item lands in the review queue and is fixed in one tap.
4. In shopping mode, the user sees the item is already at home and avoids buying a duplicate.

The problem behind it, uncertainty about fridge contents leading to duplicate purchases and forgotten perishables, is still a hypothesis that primary research has to test.

## Positioning

The proposed distinction, from report §5: an adjustable retrofit band with two inward-facing views of the doorway that captures items going in and coming out, processes images on the device and uploads only labels, and gives the household a clear way to correct uncertain events. The report says plainly that it is untested whether a second camera view improves direction decisions or reduces corrections. Treat the distinction as a design proposal, not a proven advantage.

## Operating Context

- Presented on a projector in split-screen. The desktop demo stage, with a phone-frame app on the left and the scanner simulator on the right, must fit 1280×720 and 1920×1080 with no page scrolling and be readable from the back of the room.
- A 360 px mobile layout must keep working. There the app goes full-screen and the simulator moves into a drawer that opens and closes; this layout can be simpler.
- All scanner events come from the in-app simulator through `simulateScan({ item, direction, confidence, member })`. Confidence is a high/low demo input, never a measurement.
- Inside the app: onboarding (welcome, camera consent, pairing, fit guide, camera alignment), home, inventory, activity, review/corrections queue, shopping mode with duplicate warnings, household, and Premium previews behind a mock paywall.

## Capabilities and Constraints

- Frontend only: no backend, auth, payments, real camera or ML. State is mocked and saved in browser storage, and the app works when storage is unavailable.
- Quantities count whole items or containers. A half-empty carton still counts as 1, and counts never go below zero.
- Pricing: $549 CAD scanner. An optional $4.99/mo Premium plan adds expiry alerts, meal ideas and purchase history. The base shared inventory is free.
- Hardware shown in the UI is dual RGB cameras on a Pi 5 only. Never show a depth sensor or Pi Zero 2 W.
- Band width is 650–950 mm.
- Out of scope: item freshness, remaining volume, universal recognition.
- Mock commerce (Premium upgrade, any pre-order) must be labelled "Demo — no charge" and never collect card details.
- Stack (already in the codebase): Vite + React + strict TypeScript, Tailwind with CSS-variable tokens (light and dark), Zustand, React Router, static build. Dependencies are kept minimal with exact pinned versions.
- Open: the final product name ("ShelfSense" is the working name), and whether a pitch landing page with a mock $25 refundable pre-order (Phase 5) is in scope.

## Brand Commitments

- Working name: ShelfSense (not final).
- Voice: warm and friendly, like a helpful housemate, but always honest about uncertainty. Low-confidence events are presented as something to check, never hidden or overstated.
- No real brands: no competitor names or logos (Smarter FoodCam, Samsung) and no retailer or brand logos in the product UI. Grocery items use generic names.

## Evidence on Hand

- Source of truth: `ENGG525_Final_Report.docx`.
- Figures that may be cited: $549 CAD, $4.99/mo, 650–950 mm band width, C$1,300/yr average avoidable household food waste (CFIA citing the National Zero Waste Council; 63% of discarded household food is avoidable), Calgary beachhead (about 369,610 households of two or more people in the 2021 Census, a historical ceiling, not a market size).
- **Absent and must not be fabricated:** customer interviews, quotes, testimonials, survey results, recognition accuracy, test results and performance comparisons. Customer discovery is planned only. Recognition accuracy and camera coverage are untested, so the UI must never claim they are proven, and confidence is never shown as a percentage or score.

## Product Principles

1. **Honest about what's unproven.** Show the mechanism clearly and never imply validation that doesn't exist. Uncertainty is something the product handles openly, not a weakness to hide.
2. **Privacy is a feature.** Consent comes first. Images stay on the device and only labels leave. Mock camera views show food and bounding boxes, never people.
3. **Every event, once, correctable.** Each pass changes a count by exactly one, and any doubtful event can be fixed in one tap.
4. **The demo story never breaks.** The four-step script and a full reset must work every time in front of a room.
5. **Built for the shared household.** The inventory is a shared record that coordinates people, not one person's checklist.

## Accessibility & Inclusion

WCAG AA contrast in both light and dark themes, semantic elements, labelled buttons, visible focus, no horizontal scroll at 360 px, and type readable from the back of a projected room.
