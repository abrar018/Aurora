import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPremiumData, getPremiumFeature, isDateKey, localDateKey, shiftDate } from '../src/data/premium.ts'
import { createSeedData } from '../src/data/seed.ts'
import { useDemoStore } from '../src/store/demo.ts'
import { isPremiumData, usePremium } from '../src/store/premium.ts'
import { expiryEntries, filterPurchases, mealMatches } from '../src/features/premium/model.ts'

const today = '2026-11-27'

test('calendar dates are valid days and day shifts are independent of daylight saving', () => {
  assert.equal(isDateKey('2026-02-30'), false)
  assert.equal(isDateKey('2026-11-27T12:00:00Z'), false)
  assert.equal(isDateKey('2028-02-29'), true)
  assert.equal(shiftDate('2026-03-08', 1), '2026-03-09')
  assert.equal(shiftDate('2026-11-01', -1), '2026-10-31')
  assert.equal(localDateKey(new Date(2026, 10, 27, 23, 59)), today)
  assert.equal(getPremiumFeature('https://example.com'), undefined)
})

test('expiry views include only stock on hand, sort dates, and do not infer freshness or assign dates', () => {
  const data = createPremiumData(today)
  const seed = createSeedData()
  const entries = expiryEntries(seed.inventory, data.dates, today)
  assert.equal(entries[0].item.id, 'spinach')
  assert.equal(entries[0].days, 0)
  assert.equal(entries.at(-1)?.item.id, 'apples')
  assert.equal(entries.find((entry) => entry.item.id === 'milk')?.days, 2)
  assert.equal(entries.some((entry) => entry.item.id === 'yogurt'), false)
  const updated = expiryEntries({ ...seed.inventory, yogurt: 1, carrots: 1, spinach: 0 }, data.dates, today)
  assert.equal(updated[0].label, 'Past sample date')
  assert.equal(updated.find((entry) => entry.item.id === 'carrots')?.date, null)
  assert.equal(updated.some((entry) => entry.item.id === 'spinach'), false)
  assert.deepEqual(data, createPremiumData(today))
})

test('meal suggestions react to live stock and expose missing grocery types without changing counts', () => {
  const seed = createSeedData()
  const before = structuredClone(seed.inventory)
  const initial = mealMatches(seed.inventory)
  assert.equal(initial[0].id, 'scramble')
  assert.deepEqual(initial[0].missing, [])
  assert.deepEqual(initial.find((meal) => meal.id === 'bowl')?.missing, ['yogurt'])
  const updated = mealMatches({ ...seed.inventory, eggs: 0, yogurt: 1 })
  assert.equal(updated[0].id, 'bowl')
  assert.deepEqual(updated.find((meal) => meal.id === 'scramble')?.missing, ['eggs'])
  assert.deepEqual(seed.inventory, before)
})

test('fictional purchase history filters records by grocery, member and inclusive date boundary', () => {
  const purchases = createPremiumData(today).purchases
  const copy = structuredClone(purchases)
  assert.equal(filterPurchases(purchases, ' MILK ', 'alex', '').length, 1)
  assert.equal(filterPurchases(purchases, 'milk', 'sam', '').length, 0)
  assert.equal(filterPurchases(purchases, '', 'all', shiftDate(today, -6)).length, 4)
  assert.equal(filterPurchases(purchases, 'carrots', 'sam', '').length, 1)
  assert.deepEqual(purchases, copy)
})

test('Premium actions enforce the plan and returning to free preserves inventory and saved demo data', () => {
  usePremium.setState(createPremiumData(today))
  const actions = usePremium.getState()
  const inventory = useDemoStore.getState()
  assert.throws(() => actions.setAlertDate('milk', today), /Unlock/)
  assert.throws(() => actions.setAlertsEnabled(false), /Unlock/)
  actions.activateDemo()
  actions.setAlertDate('milk', '2026-12-02')
  actions.setAlertsEnabled(false)
  assert.throws(() => actions.setAlertDate('milk', '2026-02-30'), /valid/)
  actions.returnToFree()
  assert.equal(usePremium.getState().tier, 'free')
  assert.equal(usePremium.getState().dates.milk, '2026-12-02')
  assert.equal(usePremium.getState().alertsEnabled, false)
  assert.equal(useDemoStore.getState(), inventory)
  assert.deepEqual(usePremium.getState().purchases, createPremiumData(today).purchases)
  assert.throws(() => actions.setAlertDate('milk', null), /Unlock/)
  actions.activateDemo()
  actions.setAlertDate('milk', null)
  assert.equal(usePremium.getState().dates.milk, null)
  usePremium.setState(createPremiumData(today))
})

test('Premium snapshots validate entitlement, dates and purchases', () => {
  const seed = createPremiumData(today)
  assert.equal(isPremiumData(seed), true)
  assert.equal(isPremiumData({ ...seed, tier: 'paid' }), false)
  assert.equal(isPremiumData({ ...seed, dates: { ...seed.dates, milk: '2026-02-30' } }), false)
  assert.equal(isPremiumData({ ...seed, purchases: [seed.purchases[0], seed.purchases[0]] }), false)
  assert.equal(isPremiumData({ ...seed, purchases: [{ ...seed.purchases[0], quantity: -1 }] }), false)
})

test('Premium persists without overwriting actions and works with blocked or corrupt storage', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const values = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  } })
  try {
    usePremium.setState(createPremiumData(today))
    usePremium.getState().activateDemo()
    usePremium.getState().setAlertDate('milk', '2026-12-01')
    const saved = values.get('shelfsense-premium')!
    usePremium.setState(createPremiumData(today))
    values.set('shelfsense-premium', saved)
    await usePremium.persist.rehydrate()
    assert.equal(usePremium.getState().tier, 'premium')
    assert.equal(usePremium.getState().dates.milk, '2026-12-01')
    usePremium.setState(createPremiumData(today))
    values.set('shelfsense-premium', JSON.stringify({ state: { ...createPremiumData(today), tier: 'paid' }, version: 1 }))
    await usePremium.persist.rehydrate()
    assert.equal(usePremium.getState().tier, 'free')
    values.set('shelfsense-premium', JSON.stringify({ state: { ...createPremiumData(today), activateDemo: 'bad' }, version: 1 }))
    await usePremium.persist.rehydrate()
    assert.equal(typeof usePremium.getState().activateDemo, 'function')
    values.set('shelfsense-premium', '{broken')
    await usePremium.persist.rehydrate()
    assert.equal(usePremium.getState().tier, 'free')
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Blocked') } })
    assert.doesNotThrow(() => usePremium.getState().activateDemo())
    assert.doesNotThrow(() => usePremium.getState().setAlertDate('eggs', today))
    assert.equal(usePremium.getState().dates.eggs, today)
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else Reflect.deleteProperty(globalThis, 'localStorage')
    usePremium.setState(createPremiumData(today))
  }
})
