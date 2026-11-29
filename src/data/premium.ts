import type { ItemId } from './catalogue.ts'
import type { MemberId } from './household.ts'

export const premiumPlan = { monthlyPriceCAD: 4.99, demoLabel: 'Demo — no charge' } as const
export const premiumFeatures = [
  { id: 'expiry', title: 'Expiry alerts', description: 'Keep example package dates in view with in-app reminders.', preview: 'A date to check, a little less to remember.' },
  { id: 'meals', title: 'Meal ideas', description: 'Explore sample ideas using grocery types recorded at home.', preview: 'Start with what’s already in the fridge.' },
  { id: 'history', title: 'Purchase history', description: 'Browse fictional grocery purchase records by item and member.', preview: 'A shared look back at the grocery shop.' },
] as const
export type PremiumFeatureId = typeof premiumFeatures[number]['id']
export const getPremiumFeature = (id: string | null | undefined) => premiumFeatures.find((feature) => feature.id === id)

export type MealIdea = { id: string; title: string; ingredients: ItemId[]; steps: string[] }
export const mealIdeas: MealIdea[] = [
  { id: 'scramble', title: 'Spinach & egg scramble', ingredients: ['eggs', 'spinach', 'milk'], steps: ['Wash and prepare the spinach.', 'Whisk eggs with a splash of milk.', 'Wilt the spinach in a pan, then add the eggs and cook through.'] },
  { id: 'bowl', title: 'Apple yogurt bowl', ingredients: ['apples', 'yogurt'], steps: ['Wash and chop an apple.', 'Spoon yogurt into a bowl and top with apple pieces.'] },
  { id: 'skillet', title: 'Carrot & spinach skillet', ingredients: ['carrots', 'spinach'], steps: ['Wash and slice the carrots and prepare the spinach.', 'Cook carrots in a pan until tender, then stir in the spinach and cook until wilted.'] },
]
export type PurchaseRecord = { id: string; date: string; item: ItemId; quantity: number; member: MemberId }
export type PremiumData = {
  tier: 'free' | 'premium'
  alertsEnabled: boolean
  dates: Record<ItemId, string | null>
  purchases: PurchaseRecord[]
}

/** Calendar days in the viewer's local time, avoiding UTC date shifts. */
export function localDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
export function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}
export function shiftDate(date: string, days: number): string {
  const result = new Date(`${date}T12:00:00Z`)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

// Every date and purchase below is a fictional demo example, never a scan inference.
export function createPremiumData(today = localDateKey()): PremiumData {
  return {
    tier: 'free', alertsEnabled: true,
    dates: { milk: shiftDate(today, 2), eggs: shiftDate(today, 7), spinach: today, apples: null, yogurt: shiftDate(today, -1), carrots: null },
    purchases: [
      { id: 'purchase-6', date: shiftDate(today, -1), item: 'milk', quantity: 1, member: 'alex' },
      { id: 'purchase-5', date: shiftDate(today, -1), item: 'spinach', quantity: 1, member: 'alex' },
      { id: 'purchase-4', date: shiftDate(today, -3), item: 'eggs', quantity: 1, member: 'sam' },
      { id: 'purchase-3', date: shiftDate(today, -3), item: 'apples', quantity: 2, member: 'sam' },
      { id: 'purchase-2', date: shiftDate(today, -8), item: 'yogurt', quantity: 1, member: 'alex' },
      { id: 'purchase-1', date: shiftDate(today, -12), item: 'carrots', quantity: 1, member: 'sam' },
    ],
  }
}
