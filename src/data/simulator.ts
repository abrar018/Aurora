import type { ScanInput } from '../store/engine.ts'

export const manualPassDefaults: ScanInput = { item: 'milk', direction: 'add', confidence: 'high', member: 'alex' }
export const scriptScans = {
  milk: { item: 'milk', direction: 'add', confidence: 'high', member: 'alex' },
  yogurt: { item: 'yogurt', direction: 'add', confidence: 'low', member: 'sam' },
} as const satisfies Record<string, ScanInput>
export const scriptSteps = [
  { title: 'A grocery goes in.', detail: 'Milk crosses the doorway. One completed pass appears in Activity.' },
  { title: 'The count updates.', detail: 'See milk in the shared inventory. One carton in, one added.' },
  { title: 'A quick second look.', detail: 'Yogurt needs review. Tap Confirm Yogurt on the phone, or use “Do it for me”.' },
  { title: 'Skip a duplicate.', detail: 'Shopping mode finds milk already at home. No need to buy another.' },
] as const
export const cameraFrames = [
  { id: 'left', label: 'Left RGB', box: { x: 20, y: 30, width: 40, height: 48 }, skew: -12 },
  { id: 'right', label: 'Right RGB', box: { x: 38, y: 28, width: 40, height: 48 }, skew: 12 },
] as const
export const passTiming = { normal: 1300, reduced: 80 }
export const resetConfirmations = {
  'first-run': { title: 'Reset to first run?', detail: 'Restore inventory, activity, setup, household, shopping list and Premium to their seeds. Scanning will be disabled until setup is complete.', confirm: 'Reset to first run' },
  'demo-ready': { title: 'Reset to demo-ready?', detail: 'Restore every store, empty the shopping list and use free Premium previews. Demo camera consent, pairing, 800 mm fit and alignment will be completed through the setup flow.', confirm: 'Reset to demo-ready' },
  play: { title: 'Start a clean four-step demo?', detail: 'Reset every store to demo-ready, including demo camera consent and setup. Premium returns to free and the shopping list is emptied. Then a milk pass starts.', confirm: 'Reset and play demo' },
} as const
