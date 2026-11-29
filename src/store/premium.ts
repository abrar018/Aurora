import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { catalogue, type ItemId } from '../data/catalogue.ts'
import { household } from '../data/household.ts'
import { createPremiumData, isDateKey, type PremiumData } from '../data/premium.ts'
import { browserStorage } from './storage.ts'

export function isPremiumData(value: unknown): value is PremiumData {
  if (!value || typeof value !== 'object') return false
  const data = value as Partial<PremiumData>
  if (!['free', 'premium'].includes(data.tier ?? '') || typeof data.alertsEnabled !== 'boolean'
    || !data.dates || typeof data.dates !== 'object' || Array.isArray(data.dates)
    || Object.keys(data.dates).length !== catalogue.length || !Array.isArray(data.purchases)) return false
  const dates = data.dates
  if (!catalogue.every(({ id }) => dates[id] === null || isDateKey(dates[id]))) return false
  const seen = new Set<string>()
  return data.purchases.every((record: unknown) => {
    if (!record || typeof record !== 'object') return false
    const entry = record as PremiumData['purchases'][number]
    if (typeof entry.id !== 'string' || !entry.id || seen.has(entry.id) || !isDateKey(entry.date)
      || !catalogue.some(({ id }) => id === entry.item) || !household.members.some(({ id }) => id === entry.member)
      || !Number.isSafeInteger(entry.quantity) || entry.quantity <= 0) return false
    seen.add(entry.id)
    return true
  })
}

type PremiumStore = PremiumData & {
  resetPremium: () => void
  activateDemo: () => void
  returnToFree: () => void
  setAlertDate: (item: ItemId, date: string | null) => void
  setAlertsEnabled: (enabled: boolean) => void
}
export const usePremium = create<PremiumStore>()(persist(
  (set, get) => ({
    ...createPremiumData(),
    resetPremium: () => set(createPremiumData()),
    activateDemo: () => set({ tier: 'premium' }),
    returnToFree: () => set({ tier: 'free' }),
    setAlertDate: (item, date) => {
      if (get().tier !== 'premium') throw new Error('Unlock the Premium demo to edit reminders.')
      if (!catalogue.some((entry) => entry.id === item) || (date !== null && !isDateKey(date))) throw new Error('Choose a valid grocery and calendar date.')
      set((state) => ({ dates: { ...state.dates, [item]: date } }))
    },
    setAlertsEnabled: (enabled) => {
      if (get().tier !== 'premium') throw new Error('Unlock the Premium demo to change reminders.')
      set({ alertsEnabled: enabled })
    },
  }),
  {
    name: 'shelfsense-premium', version: 1,
    storage: createJSONStorage(() => browserStorage),
    partialize: ({ tier, alertsEnabled, dates, purchases }) => ({ tier, alertsEnabled, dates, purchases }),
    merge: (saved, current) => isPremiumData(saved)
      ? { ...current, tier: saved.tier, alertsEnabled: saved.alertsEnabled, dates: saved.dates, purchases: saved.purchases }
      : current,
  },
))
