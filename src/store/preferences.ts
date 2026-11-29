import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { catalogue, type ItemId } from '../data/catalogue.ts'
import { household, type MemberId } from '../data/household.ts'
import { demoBandWidth, fitRange } from '../data/setup.ts'
import { browserStorage } from './storage.ts'

export type Setup = {
  step: number
  consent: boolean
  paired: boolean
  fitAcknowledged: boolean
  bandWidth: number
  aligned: boolean
  complete: boolean
}
export type Preferences = {
  setup: Setup
  householdName: string
  activeMember: MemberId
  shoppingList: ItemId[]
}
export const scanningSetupMessage = 'Finish setup to start scanning'
export function canScan(setup: Setup): boolean {
  return setup.consent && setup.complete && setup.paired && setup.fitAcknowledged && setup.aligned
}
export function createPreferences(): Preferences {
  return {
    setup: { step: 0, consent: false, paired: false, fitAcknowledged: false, bandWidth: demoBandWidth, aligned: false, complete: false },
    householdName: household.name,
    activeMember: household.members[0].id,
    shoppingList: [],
  }
}
export function isPreferences(value: unknown): value is Preferences {
  if (!value || typeof value !== 'object') return false
  const data = value as Partial<Preferences>
  const setup = data.setup
  if (!setup || typeof setup !== 'object'
    || !Number.isInteger(setup.step) || setup.step < 0 || setup.step > 4
    || !['consent', 'paired', 'fitAcknowledged', 'aligned', 'complete'].every((key) => typeof setup[key as keyof Setup] === 'boolean')
    || !Number.isInteger(setup.bandWidth) || setup.bandWidth < fitRange.min || setup.bandWidth > fitRange.max
    || (setup.step > 1 && !setup.consent) || (setup.step > 2 && !setup.paired)
    || (setup.step > 3 && !setup.fitAcknowledged)
    || (setup.paired && !setup.consent) || (setup.fitAcknowledged && !setup.paired)
    || (setup.aligned && !setup.fitAcknowledged)
    || (setup.complete && (!setup.consent || !setup.paired || !setup.fitAcknowledged || !setup.aligned))) return false
  return typeof data.householdName === 'string' && data.householdName.trim().length > 0 && data.householdName.length <= 40
    && household.members.some((member) => member.id === data.activeMember)
    && Array.isArray(data.shoppingList) && new Set(data.shoppingList).size === data.shoppingList.length
    && data.shoppingList.every((id) => catalogue.some((item) => item.id === id))
}

type PreferenceStore = Preferences & {
  resetPreferences: () => void
  goBack: () => void
  advanceSetup: () => void
  grantConsent: () => void
  pairScanner: () => void
  acknowledgeFit: (bandWidth: number) => void
  finishAlignment: () => void
  revokeConsent: () => void
  renameHousehold: (name: string) => void
  selectMember: (member: MemberId) => void
  addToShopping: (item: ItemId) => void
  removeFromShopping: (item: ItemId) => void
}

export const usePreferences = create<PreferenceStore>()(persist(
  (set) => ({
    ...createPreferences(),
    resetPreferences: () => set(createPreferences()),
    goBack: () => set((state) => ({ setup: { ...state.setup, step: Math.max(0, state.setup.step - 1) } })),
    advanceSetup: () => set((state) => ({ setup: { ...state.setup, step: Math.max(1, state.setup.step) } })),
    grantConsent: () => set((state) => ({ setup: { ...state.setup, consent: true, step: 2 } })),
    pairScanner: () => set((state) => {
      if (!state.setup.consent) throw new Error('Camera consent is required before demo pairing.')
      return { setup: { ...state.setup, paired: true, step: 3 } }
    }),
    acknowledgeFit: (bandWidth) => set((state) => {
      if (!state.setup.paired || !Number.isInteger(bandWidth) || bandWidth < fitRange.min || bandWidth > fitRange.max) {
        throw new Error('Choose a demo band width between 650 and 950 mm after pairing.')
      }
      return { setup: { ...state.setup, fitAcknowledged: true, bandWidth, step: 4 } }
    }),
    finishAlignment: () => set((state) => {
      if (!state.setup.consent || !state.setup.paired || !state.setup.fitAcknowledged) throw new Error('Complete the previous setup steps first.')
      return { setup: { ...state.setup, aligned: true, complete: true, step: 4 } }
    }),
    revokeConsent: () => set({ setup: { ...createPreferences().setup, step: 1 } }),
    renameHousehold: (name) => {
      const trimmed = name.trim()
      if (!trimmed || trimmed.length > 40) throw new Error('Use a household name with 1–40 characters.')
      set({ householdName: trimmed })
    },
    selectMember: (member) => {
      if (!household.members.some((entry) => entry.id === member)) throw new Error('Choose a demo household member.')
      set({ activeMember: member })
    },
    addToShopping: (item) => {
      if (!catalogue.some((entry) => entry.id === item)) throw new Error('Choose an item from the demo catalogue.')
      set((state) => ({ shoppingList: state.shoppingList.includes(item) ? state.shoppingList : [...state.shoppingList, item] }))
    },
    removeFromShopping: (item) => set((state) => ({ shoppingList: state.shoppingList.filter((id) => id !== item) })),
  }),
  {
    name: 'shelfsense-preferences', version: 1,
    storage: createJSONStorage(() => browserStorage),
    partialize: ({ setup, householdName, activeMember, shoppingList }) => ({ setup, householdName, activeMember, shoppingList }),
    merge: (saved, current) => isPreferences(saved)
      ? { ...current, setup: saved.setup, householdName: saved.householdName, activeMember: saved.activeMember, shoppingList: saved.shoppingList }
      : current,
  },
))
