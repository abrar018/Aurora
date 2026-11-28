import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createSeedData } from '../data/seed.ts'
import type { ItemId } from '../data/catalogue.ts'
import { isDemoData, recordScan, resolveScan, type DemoData, type ScanInput } from './engine.ts'
import { browserStorage } from './storage.ts'

type DemoStore = DemoData & {
  resolveReview: (id: string, item: ItemId | null) => void
  resetDemo: () => void
}

export const useDemoStore = create<DemoStore>()(persist(
  (set) => ({
    ...createSeedData(),
    resolveReview: (id, item) => set((state) => resolveScan(state, id, item)),
    resetDemo: () => set(createSeedData()),
  }),
  {
    name: 'shelfsense-demo',
    version: 1,
    storage: createJSONStorage(() => browserStorage),
    partialize: ({ inventory, events }) => ({ inventory, events }),
    merge: (persisted, current) => isDemoData(persisted) ? { ...current, ...persisted } : current,
  },
))

/** The only entry point for new simulator events; one call represents one completed pass. */
export function simulateScan(input: ScanInput): string {
  const id = input.scanId ?? crypto.randomUUID()
  useDemoStore.setState((state) => recordScan(state, input, id, new Date().toISOString()))
  return id
}
