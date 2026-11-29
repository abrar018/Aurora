import { catalogue, findItem } from '../../data/catalogue.ts'
import { mealIdeas, type PremiumData, type PremiumFeatureId, type PurchaseRecord } from '../../data/premium.ts'
import type { DemoData } from '../../store/engine.ts'

export function expiryEntries(inventory: DemoData['inventory'], dates: PremiumData['dates'], today: string) {
  return catalogue.filter((item) => inventory[item.id] > 0).map((item) => {
    const date = dates[item.id]
    const days = date === null ? null : Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000)
    const label = days === null ? 'No sample date' : days < 0 ? 'Past sample date' : days === 0 ? 'Sample date is today' : `Sample date in ${days} ${days === 1 ? 'day' : 'days'}`
    return { item, date, days, label }
  }).sort((a, b) => (a.days ?? Infinity) - (b.days ?? Infinity) || a.item.name.localeCompare(b.item.name))
}
export function mealMatches(inventory: DemoData['inventory']) {
  return mealIdeas.map((meal) => ({
    ...meal,
    available: meal.ingredients.filter((item) => inventory[item] > 0),
    missing: meal.ingredients.filter((item) => inventory[item] === 0),
  })).sort((a, b) => b.available.length / b.ingredients.length - a.available.length / a.ingredients.length || a.title.localeCompare(b.title))
}
export function filterPurchases(purchases: PurchaseRecord[], query: string, member: string, since: string) {
  const search = query.trim().toLowerCase()
  return purchases.filter((entry) => findItem(entry.item).name.toLowerCase().includes(search)
    && (member === 'all' || entry.member === member) && (!since || entry.date >= since))
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id))
}

export const featureIcons = { expiry: 'calendar', meals: 'meal', history: 'receipt' } as const satisfies Record<PremiumFeatureId, string>
