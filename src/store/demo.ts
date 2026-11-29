import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createSeedData } from '../data/seed.ts'
import type { ItemId } from '../data/catalogue.ts'
import { isDemoData, recordScan, resolveScan, type DemoData, type ScanInput } from './engine.ts'
import { browserStorage } from './storage.ts'
import { canScan, scanningSetupMessage, usePreferences } from './preferences.ts'

type DemoStore = DemoData & {
  resolveReview: (id: string, item: ItemId | null, direction?: ScanInput['direction']) => void
  resetDemo: () => void
}

export const useDemoStore = create<DemoStore>()(persist(
  (set) => ({
    ...createSeedData(),
    resolveReview: (id, item, direction) => set((state) => resolveScan(state, id, item, direction)),
    resetDemo: () => set(createSeedData()),
  }),
  {
    name: 'shelfsense-demo',
    version: 1,
    storage: createJSONStorage(() => browserStorage),
    partialize: ({ inventory, events }) => ({ inventory, events }),
    merge: (persisted, current) => isDemoData(persisted)
      ? { ...current, inventory: persisted.inventory, events: persisted.events } : current,
  },
))

/** The only entry point for new simulator events; one call represents one completed pass. */
export function simulateScan(input: ScanInput): string {
  if (!canScan(usePreferences.getState().setup)) throw new Error(scanningSetupMessage)
  const id = input.scanId ?? crypto.randomUUID()
  useDemoStore.setState((state) => recordScan(state, input, id, new Date().toISOString()))
  return id
}
