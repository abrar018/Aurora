export type ScriptState = {
  runId: string | null
  step: number
  busy: boolean
  milkRecorded: boolean
  yogurtRecorded: boolean
  yogurtConfirmed: boolean
}
export const initialScript: ScriptState = { runId: null, step: 0, busy: false, milkRecorded: false, yogurtRecorded: false, yogurtConfirmed: false }
export type ScriptAction = { type: 'start'; runId: string } | { type: 'next' | 'back' | 'stop' | 'confirmed' } | { type: 'recorded'; item: 'milk' | 'yogurt' }
export function scriptReducer(state: ScriptState, action: ScriptAction): ScriptState {
  if (action.type === 'start') return { ...initialScript, runId: action.runId, step: 1, busy: true }
  if (action.type === 'stop') return initialScript
  if (!state.runId) return state
  if (action.type === 'recorded') {
    if (action.item === 'milk' && state.step === 1) return { ...state, milkRecorded: true, busy: false }
    if (action.item === 'yogurt' && state.step === 3) return { ...state, yogurtRecorded: true, busy: false }
    return state
  }
  if (action.type === 'confirmed') return state.yogurtRecorded ? { ...state, yogurtConfirmed: true } : state
  if (state.busy) return state
  if (action.type === 'back') return { ...state, step: Math.max(1, state.step - 1) }
  if (state.step === 1 && !state.milkRecorded) return state
  if (state.step === 3 && !state.yogurtConfirmed) return state
  const step = Math.min(4, state.step + 1)
  return { ...state, step, busy: step === 3 && !state.yogurtRecorded }
}
export function scriptScanId(state: ScriptState, item: 'milk' | 'yogurt') {
  return `${state.runId}-${item}`
}
export function scriptDestination(state: ScriptState): string {
  const run = encodeURIComponent(state.runId ?? '')
  if (state.step === 1) return `/activity?focus=${encodeURIComponent(scriptScanId(state, 'milk'))}&run=${run}`
  if (state.step === 2) return `/inventory?focus=milk&run=${run}`
  if (state.step === 3) return `/review?focus=${encodeURIComponent(scriptScanId(state, 'yogurt'))}&run=${run}`
  if (state.step === 4) return `/shopping?search=milk&duplicate=milk&run=${run}`
  return '/'
}
