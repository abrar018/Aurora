import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSeedData } from '../src/data/seed.ts'
import { createPremiumData } from '../src/data/premium.ts'
import { scriptScans } from '../src/data/simulator.ts'
import { createPreferences, canScan, usePreferences } from '../src/store/preferences.ts'
import { useDemoStore, simulateScan } from '../src/store/demo.ts'
import { usePremium } from '../src/store/premium.ts'
import { resetAllStores } from '../src/store/reset.ts'
import { createAnimatedPass } from '../src/simulator/pass.ts'
import { initialScript, scriptDestination, scriptReducer, scriptScanId } from '../src/simulator/script.ts'

function makeMessy() {
  resetAllStores('demo-ready')
  usePreferences.getState().addToShopping('milk')
  usePreferences.getState().selectMember('sam')
  usePreferences.getState().renameHousehold('Messy House')
  usePremium.getState().activateDemo()
  usePremium.getState().setAlertsEnabled(false)
  usePremium.getState().setAlertDate('milk', '2030-01-01')
  simulateScan({ ...scriptScans.milk, confidence: 'low' })
}

test('first-run reset restores every store, blocks scanning, and returns setup', () => {
  makeMessy()
  assert.equal(resetAllStores('first-run'), '/setup')
  assert.deepEqual(useDemoStore.getState().inventory, createSeedData().inventory)
  assert.deepEqual(useDemoStore.getState().events, createSeedData().events)
  const prefs = usePreferences.getState()
  assert.deepEqual(prefs.setup, createPreferences().setup)
  assert.deepEqual(prefs.shoppingList, [])
  assert.equal(prefs.activeMember, 'alex')
  assert.equal(prefs.householdName, createPreferences().householdName)
  assert.equal(canScan(prefs.setup), false)
  assert.equal(usePremium.getState().tier, 'free')
  assert.equal(usePremium.getState().alertsEnabled, true)
  assert.deepEqual(usePremium.getState().dates, createPremiumData().dates)
  assert.deepEqual(usePremium.getState().purchases, createPremiumData().purchases)
})

test('demo-ready reset calls setup actions in order, restoring free Premium and empty shopping', () => {
  makeMessy()
  const original = usePreferences.getState()
  const calls: string[] = []
  usePreferences.setState({
    grantConsent: () => { calls.push('consent'); original.grantConsent() },
    pairScanner: () => { calls.push('pair'); original.pairScanner() },
    acknowledgeFit: (width) => { calls.push(`fit:${width}`); original.acknowledgeFit(width) },
    finishAlignment: () => { calls.push('align'); original.finishAlignment() },
  })
  try {
    assert.equal(resetAllStores('demo-ready'), '/')
    assert.deepEqual(calls, ['consent', 'pair', 'fit:800', 'align'])
    assert.equal(canScan(usePreferences.getState().setup), true)
    assert.deepEqual(usePreferences.getState().shoppingList, [])
    assert.equal(usePreferences.getState().activeMember, 'alex')
    assert.equal(usePremium.getState().tier, 'free')
    assert.deepEqual(usePremium.getState().dates, createPremiumData().dates)
    assert.deepEqual(useDemoStore.getState().events, createSeedData().events)
  } finally {
    usePreferences.setState({ grantConsent: original.grantConsent, pairScanner: original.pairScanner, acknowledgeFit: original.acknowledgeFit, finishAlignment: original.finishAlignment })
    resetAllStores('first-run')
  }
})

test('one animated pass records once even if completion fires twice; stale cancelled passes cannot record', () => {
  resetAllStores('demo-ready')
  const count = useDemoStore.getState().events.length
  let calls = 0
  const pass = createAnimatedPass(scriptScans.milk, 'animated-milk', (input) => { calls++; return simulateScan(input) })
  assert.equal(useDemoStore.getState().inventory.milk, 1)
  assert.equal(pass.complete(), 'animated-milk')
  assert.equal(pass.complete(), 'animated-milk')
  assert.equal(calls, 1)
  assert.equal(useDemoStore.getState().inventory.milk, 2)
  assert.equal(useDemoStore.getState().events.length, count + 1)
  const cancelled = createAnimatedPass(scriptScans.yogurt, 'cancelled-yogurt')
  cancelled.cancel()
  assert.throws(() => cancelled.complete(), /cancelled/)
  assert.equal(useDemoStore.getState().events.length, count + 1)
  resetAllStores('first-run')
})

test('completion still respects revoked consent and cannot be retried after a failed pass', () => {
  resetAllStores('demo-ready')
  const pass = createAnimatedPass(scriptScans.milk, 'revoked')
  usePreferences.getState().revokeConsent()
  assert.throws(() => pass.complete(), /Finish setup/)
  resetAllStores('demo-ready')
  assert.throws(() => pass.complete(), /cancelled/)
  assert.equal(useDemoStore.getState().inventory.milk, 1)
  resetAllStores('first-run')
})

test('pure script sequencing waits for completion and confirmation and supports Back without replaying', () => {
  const initial = structuredClone(initialScript)
  let state = scriptReducer(initialScript, { type: 'start', runId: 'sequence' })
  assert.equal(state.step, 1)
  assert.equal(scriptReducer(state, { type: 'next' }), state)
  assert.equal(scriptReducer(state, { type: 'back' }), state)
  state = scriptReducer(state, { type: 'recorded', item: 'milk' })
  state = scriptReducer(state, { type: 'next' })
  assert.equal(state.step, 2)
  state = scriptReducer(state, { type: 'back' })
  assert.equal(state.step, 1)
  assert.equal(state.milkRecorded, true)
  state = scriptReducer(scriptReducer(state, { type: 'next' }), { type: 'next' })
  assert.equal(state.step, 3)
  assert.equal(state.busy, true)
  state = scriptReducer(state, { type: 'recorded', item: 'yogurt' })
  assert.equal(scriptReducer(state, { type: 'next' }), state)
  state = scriptReducer(state, { type: 'confirmed' })
  state = scriptReducer(state, { type: 'next' })
  assert.equal(state.step, 4)
  assert.match(scriptDestination(state), /search=milk&duplicate=milk/)
  state = scriptReducer(state, { type: 'back' })
  assert.equal(state.step, 3)
  assert.equal(state.busy, false)
  assert.equal(state.yogurtConfirmed, true)
  assert.deepEqual(scriptReducer(state, { type: 'stop' }), initialScript)
  assert.deepEqual(initialScript, initial)
})

test('the complete four-step story is deterministic across consecutive messy and first-run starts', () => {
  for (const runId of ['fresh', 'messy']) {
    if (runId === 'messy') makeMessy()
    else resetAllStores('first-run')
    resetAllStores('demo-ready')
    let state = scriptReducer(initialScript, { type: 'start', runId })
    const milk = createAnimatedPass(scriptScans.milk, scriptScanId(state, 'milk'))
    milk.complete(); milk.complete()
    state = scriptReducer(state, { type: 'recorded', item: 'milk' })
    assert.match(scriptDestination(state), /^\/activity\?focus=/)
    state = scriptReducer(state, { type: 'next' })
    assert.match(scriptDestination(state), /^\/inventory\?focus=milk/)
    state = scriptReducer(state, { type: 'next' })
    const yogurt = createAnimatedPass(scriptScans.yogurt, scriptScanId(state, 'yogurt'))
    yogurt.complete()
    state = scriptReducer(state, { type: 'recorded', item: 'yogurt' })
    assert.equal(useDemoStore.getState().inventory.yogurt, 0)
    useDemoStore.getState().resolveReview(yogurt.id, 'yogurt')
    useDemoStore.getState().resolveReview(yogurt.id, 'yogurt')
    state = scriptReducer(state, { type: 'confirmed' })
    state = scriptReducer(state, { type: 'next' })
    assert.equal(useDemoStore.getState().inventory.milk, 2)
    assert.equal(useDemoStore.getState().inventory.yogurt, 1)
    assert.equal(useDemoStore.getState().events.length, createSeedData().events.length + 2)
    assert.match(scriptDestination(state), /duplicate=milk/)
    assert.equal(usePremium.getState().tier, 'free')
    assert.deepEqual(usePreferences.getState().shoppingList, [])
  }
  resetAllStores('first-run')
})
