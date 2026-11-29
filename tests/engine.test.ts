import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSeedData } from '../src/data/seed.ts'
import { isDemoData, recordScan, resolveScan, type ScanInput } from '../src/store/engine.ts'
import { simulateScan, useDemoStore } from '../src/store/demo.ts'
import { browserStorage } from '../src/store/storage.ts'
import { createPreferences, usePreferences } from '../src/store/preferences.ts'

const scan: ScanInput = { item: 'milk', direction: 'add', confidence: 'high', member: 'alex' }
const timestamp = '2026-11-27T18:00:00Z'

function completeSetup() {
  const actions = usePreferences.getState()
  actions.grantConsent()
  actions.pairScanner()
  actions.acknowledgeFit(800)
  actions.finishAlignment()
}

test('scan entry refuses before consent, during setup, and after revocation without changing data', () => {
  usePreferences.setState(createPreferences())
  useDemoStore.getState().resetDemo()
  const before = useDemoStore.getState()
  assert.throws(() => simulateScan(scan), /Finish setup to start scanning/)
  assert.equal(useDemoStore.getState(), before)
  usePreferences.setState({ setup: { ...createPreferences().setup, complete: true } })
  assert.throws(() => simulateScan(scan), /Finish setup to start scanning/)
  assert.equal(useDemoStore.getState(), before)
  usePreferences.setState(createPreferences())
  usePreferences.getState().grantConsent()
  assert.throws(() => simulateScan(scan), /Finish setup to start scanning/)
  assert.equal(useDemoStore.getState(), before)
  completeSetup()
  simulateScan(scan)
  assert.equal(useDemoStore.getState().inventory.milk, 2)
  usePreferences.getState().revokeConsent()
  const revoked = useDemoStore.getState()
  assert.throws(() => simulateScan(scan), /Finish setup to start scanning/)
  assert.equal(useDemoStore.getState(), revoked)
  useDemoStore.getState().resetDemo()
  usePreferences.setState(createPreferences())
})

test('completed passes change whole counts once; delivery retries are idempotent', () => {
  const seed = createSeedData()
  const next = recordScan(seed, scan, 'pass-1', timestamp)
  assert.equal(next.inventory.milk, 2)
  assert.equal(seed.inventory.milk, 1)
  assert.equal(next.events.length, seed.events.length + 1)
  assert.equal(recordScan(next, scan, 'pass-1', timestamp), next)
  const removed = recordScan(next, { ...scan, direction: 'remove' }, 'pass-2', timestamp)
  assert.equal(removed.inventory.milk, 1)
})

test('uncertain events wait; correction applies once and dismiss changes no stock', () => {
  const next = recordScan(createSeedData(), { ...scan, confidence: 'low' }, 'review', timestamp)
  assert.equal(next.inventory.milk, 1)
  assert.equal(next.events[0].status, 'pending')
  const corrected = resolveScan(next, 'review', 'yogurt')
  assert.equal(corrected.inventory.yogurt, 1)
  assert.equal(corrected.inventory.milk, 1)
  assert.equal(resolveScan(corrected, 'review', 'yogurt'), corrected)
  const dismissed = resolveScan(next, 'review', null)
  assert.deepEqual(dismissed.inventory, next.inventory)
  assert.equal(dismissed.events[0].status, 'dismissed')
})

test('out-of-stock removals await review and cannot make counts negative', () => {
  const next = recordScan(createSeedData(), { ...scan, item: 'yogurt', direction: 'remove' }, 'empty', timestamp)
  assert.equal(next.events[0].status, 'pending')
  assert.throws(() => resolveScan(next, 'empty', 'yogurt'))
  assert.equal(next.inventory.yogurt, 0)
})

test('direction corrections use the corrected stock movement and retain the suggestion', () => {
  const next = recordScan(createSeedData(), { ...scan, item: 'yogurt', direction: 'remove' }, 'direction', timestamp)
  const corrected = resolveScan(next, 'direction', 'carrots', 'add')
  assert.equal(corrected.inventory.carrots, 1)
  assert.equal(corrected.inventory.yogurt, 0)
  assert.equal(corrected.events[0].direction, 'add')
  assert.equal(corrected.events[0].recognizedItem, 'yogurt')
  assert.equal(corrected.events[0].recognizedDirection, 'remove')
  assert.equal(resolveScan(corrected, 'direction', 'milk', 'add'), corrected)
  assert.equal(isDemoData(JSON.parse(JSON.stringify(corrected))), true)
})

test('storage validation rejects corrupt data and accepts a serializable snapshot', () => {
  assert.equal(isDemoData(JSON.parse(JSON.stringify(createSeedData()))), true)
  assert.equal(isDemoData({ inventory: {}, events: [] }), false)
  const bad = createSeedData()
  bad.inventory.milk = -1
  assert.equal(isDemoData(bad), false)
  assert.equal(isDemoData({ ...createSeedData(), events: [null] }), false)
})

test('scan entry point integrates inventory, review, persistence and unavailable storage', async () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const values = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  } })
  try {
    completeSetup()
    useDemoStore.getState().resetDemo()
    simulateScan({ ...scan, scanId: 'integration' })
    simulateScan({ ...scan, scanId: 'integration' })
    assert.equal(useDemoStore.getState().inventory.milk, 2)
    const id = simulateScan({ ...scan, confidence: 'low' })
    useDemoStore.getState().resolveReview(id, 'yogurt')
    const snapshot = values.get('shelfsense-demo')!
    useDemoStore.getState().resetDemo()
    values.set('shelfsense-demo', snapshot)
    await useDemoStore.persist.rehydrate()
    assert.equal(useDemoStore.getState().inventory.yogurt, 1)
    values.set('shelfsense-demo', JSON.stringify({ state: { inventory: {} }, version: 1 }))
    useDemoStore.getState().resetDemo()
    values.set('shelfsense-demo', JSON.stringify({ state: { inventory: {} }, version: 1 }))
    await useDemoStore.persist.rehydrate()
    assert.equal(useDemoStore.getState().inventory.milk, 1)
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Blocked') } })
    assert.equal(browserStorage.getItem('test'), null)
    assert.doesNotThrow(() => browserStorage.setItem('test', 'value'))
    assert.doesNotThrow(() => browserStorage.removeItem('test'))
    assert.doesNotThrow(() => simulateScan(scan))
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else Reflect.deleteProperty(globalThis, 'localStorage')
    useDemoStore.getState().resetDemo()
    usePreferences.setState(createPreferences())
  }
})
