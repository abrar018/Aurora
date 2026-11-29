# ShelfSense — Frontend Demo

Frontend-only demo of the ENGG 525 (Fall 2026, Group 7) fridge scanner venture. The source of truth for the product is `ENGG525_Final_Report.docx` in the repo root. Check it before inventing product behaviour, numbers or claims.

## Product in one paragraph

A retrofit band mounts on the top front of an existing fridge. Two wide-angle cameras at its ends face inward toward the doorway. An on-device processor (Raspberry Pi 5 + AI HAT+) recognises groceries passing in or out and records each completed **add** or **remove** once. Only item labels are synced to a shared household inventory in a mobile app; images never leave the device. The app covers setup/calibration, inventory, recent activity and corrections for uncertain events. Quantities count whole items or containers; a half-empty carton still counts as 1. Pricing: $549 CAD scanner and an optional $4.99/mo Premium plan (expiry alerts, meal ideas, purchase history). The base shared inventory is free. Beachhead market: Calgary households with 2+ occupants; primary persona is the household grocery shopper.

## Hard rules

1. **Frontend only.** No backend, no real auth, no real payments, no real camera or ML. All data is mocked and saved in browser storage. Never add a server, database or third-party API.
2. **Simulate the hardware.** Scanner events come from the in-app simulator through one function, `simulateScan({ item, direction, confidence, member })`. UI components never fabricate events directly.
3. **Stay faithful to the report.** Use the report's figures ($549, $4.99/mo, 650–950 mm band width, C$1,300/yr avoidable household waste, Calgary beachhead). Don't invent accuracy rates, test results or customer quotes. The report says recognition accuracy is untested, so the UI must not claim it is proven. Never show confidence as a percentage or score; use the simulator's high/low demo input only.
4. **Hardware story = dual RGB cameras on Pi 5** (report §1.3). Don't show a depth sensor or Pi Zero 2 W in the UI, even though the financial sections mention them.
5. **Privacy is part of the product.** Onboarding must include camera consent and state the on-device processing / labels-only upload model. Never show household members in mock camera views; show only food items and bounding boxes.
6. **Mock commerce is clearly labelled.** Premium upgrade and pre-order flows must say "Demo — no charge" and must never collect real card details.
7. **No real brands.** Don't use competitor names or logos (Smarter FoodCam, Samsung) in the product UI. Use generic grocery names with no retailer or brand logos.

## Tech stack

- Vite + React + TypeScript (strict mode)
- Tailwind CSS with design tokens as CSS variables; light and dark themes
- Zustand for state, saved to `localStorage` (wrap access in try/catch; the app must work without it)
- React Router for screens
- No UI kit unless agreed; keep the dependency list short and pin exact versions
- Static build that can deploy to GitHub Pages or Vercel

## App structure

- **Demo stage (desktop):** phone-frame app on the left, scanner simulator panel on the right.
- **Mobile viewport:** the app goes full-screen and the simulator moves into a toggleable drawer.
- Suggested layout:
  ```
  src/
    app/            routes, layout, phone frame
    features/
      onboarding/   welcome, consent, pairing, fit guide, camera alignment
      home/
      inventory/
      activity/
      review/       corrections queue
      shopping/     "do we have…?" + duplicate warnings
      household/
      premium/      locked previews + mock paywall
    simulator/      doorway visual, camera views, scripted demo
    data/           mock catalogue, household, seed history
    store/          zustand stores + simulateScan engine
    components/     shared UI
  ```

## Build phases (do them in order; finish each before the next)

1. **Foundation:** scaffold, tokens, phone shell, tab nav, mock data, event engine.
2. **Core screens:** onboarding/setup, home, inventory, activity, review queue, shopping mode, household.
3. **Premium:** expiry alerts, meal ideas, purchase history, all behind a mock paywall.
4. **Simulator and polish:** animated doorway pass, dual camera views, scripted 4-step demo, reset button (resets every store). Designed for the projector split-screen (see Resolved decisions).
5. **(Optional, only if asked)** Pitch landing page with a mock $25 refundable pre-order.

The scripted demo story must always work end to end:
1. An item passes the doorway.
2. It appears live in activity and inventory.
3. A low-confidence item lands in the review queue and is fixed in one tap.
4. In shopping mode, the user sees it's already at
 home and avoids a duplicate.

## Working conventions

- Run `npm run build` and `npm run lint` before calling work done; report failures honestly.
- Write small typed components with no `any`. Mock data lives in `src/data/`, never inline in components.
- Accessibility: semantic elements, labelled buttons, visible focus, AA contrast in both themes.
- Layout must work at 360 px wide with no horizontal scroll.
- Don't commit unless the user asks. Never commit the report docx changes or secrets.
- When a product question isn't answered by the report or this file, ask the user instead of guessing.

## Open decisions (update this list when resolved)

- Final product name: "ShelfSense" is the working name.
- Whether Phase 5 (landing page) is in scope.

## Resolved decisions

- **Presentation format (2026-11-28): projector split-screen.** The desktop demo stage is the primary target and must fit 1280×720 and 1920×1080 without page scrolling, readable from the back of a room. The 360 px mobile drawer must keep working but may be simpler.
