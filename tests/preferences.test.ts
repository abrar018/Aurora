import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPreferences, isPreferences, usePreferences } from '../src/store/preferences.ts'

test('setup cannot skip consent, pairing or fit; consent revocation clears completion', () => {
  usePreferences.setState(createPreferences())
  const actions = usePreferences.getState()
  assert.throws(() => actions.pairScanner())
  assert.throws(() => actions.acknowledgeFit(800))
  assert.throws(() => actions.finishAlignment())
  actions.advanceSetup()
  assert.equal(usePreferences.getState().setup.step, 1)
  actions.grantConsent()
  actions.pairScanner()
  assert.throws(() => actions.acknowledgeFit(649))
  assert.throws(() => actions.acknowledgeFit(951))
  actions.acknowledgeFit(800)
  actions.finishAlignment()
  assert.equal(usePreferences.getState().setup.complete, true)
  assert.equal(isPreferences(usePreferences.getState()), true)
  actions.addToShopping('milk')
  actions.renameHousehold('  Cedar House  ')
  actions.revokeConsent()
  assert.deepEqual(usePreferences.getState().setup, { ...createPreferences().setup, step: 1 })
  assert.equal(usePreferences.getState().householdName, 'Cedar House')
  assert.deepEqual(usePreferences.getState().shoppingList, ['milk'])
  usePreferences.setState(createPreferences())
})

test('shopping additions are unique and household names are validated', () => {
  usePreferences.setState(createPreferences())
  const actions = usePreferences.getState()
  actions.addToShopping('milk')
  actions.addToShopping('milk')
  assert.deepEqual(usePreferences.getState().shoppingList, ['milk'])
  actions.removeFromShopping('milk')
  assert.deepEqual(usePreferences.getState().shoppingList, [])
  assert.throws(() => actions.renameHousehold('   '))
  assert.throws(() => actions.renameHousehold('A'.repeat(41)))
  actions.selectMember('sam')
  assert.equal(usePreferences.getState().activeMember, 'sam')
  usePreferences.setState(createPreferences())
})

test('preferences reject malformed or inconsistent persisted setup and shopping data', async () => {
  assert.equal(isPreferences(createPreferences()), true)
  assert.equal(isPreferences({ ...createPreferences(), shoppingList: ['milk', 'milk'] }), false)
  assert.equal(isPreferences({ ...createPreferences(), shoppingList: ['unknown'] }), false)
  assert.equal(isPreferences({ ...createPreferences(), activeMember: 'unknown' }), false)
  const invalid = createPreferences()
  invalid.setup.complete = true
  assert.equal(isPreferences(invalid), false)
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const values = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  } })
  try {
    usePreferences.setState(createPreferences())
    usePreferences.getState().addToShopping('yogurt')
    usePreferences.getState().selectMember('sam')
    const saved = values.get('shelfsense-preferences')!
    usePreferences.setState(createPreferences())
    values.set('shelfsense-preferences', saved)
    await usePreferences.persist.rehydrate()
    assert.deepEqual(usePreferences.getState().shoppingList, ['yogurt'])
    assert.equal(usePreferences.getState().activeMember, 'sam')
    usePreferences.setState(createPreferences())
    values.set('shelfsense-preferences', JSON.stringify({ state: invalid, version: 1 }))
    await usePreferences.persist.rehydrate()
    assert.equal(usePreferences.getState().setup.complete, false)
    values.set('shelfsense-preferences', '{broken')
    await usePreferences.persist.rehydrate()
    assert.equal(usePreferences.getState().setup.complete, false)
    assert.equal(typeof usePreferences.getState().finishAlignment, 'function')
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else Reflect.deleteProperty(globalThis, 'localStorage')
    usePreferences.setState(createPreferences())
  }
})
