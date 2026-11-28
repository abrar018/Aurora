import type { DemoData } from '../store/engine.ts'

// Fictional household history, not observations or recognition test results.
export function createSeedData(): DemoData {
  return {
    inventory: { milk: 1, eggs: 1, spinach: 1, apples: 2, yogurt: 0, carrots: 0 },
    events: [
      { id: 'seed-4', item: 'spinach', direction: 'add', confidence: 'low', member: 'sam', status: 'pending', timestamp: '2026-11-27T17:15:00Z' },
      { id: 'seed-3', item: 'spinach', direction: 'add', confidence: 'high', member: 'alex', status: 'applied', timestamp: '2026-11-27T17:10:00Z' },
      { id: 'seed-2', item: 'milk', direction: 'add', confidence: 'high', member: 'alex', status: 'applied', timestamp: '2026-11-27T17:09:00Z' },
      { id: 'seed-1', item: 'yogurt', direction: 'remove', confidence: 'high', member: 'sam', status: 'applied', timestamp: '2026-11-27T16:00:00Z' },
    ],
  }
}
