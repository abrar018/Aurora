import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { canScan, usePreferences } from '../store/preferences'
import { useDemoStore } from '../store/demo'
import { resetAllStores } from '../store/reset'
import { manualPassDefaults, passTiming, scriptScans, type resetConfirmations } from '../data/simulator'
import type { ScanInput } from '../store/engine'
import { createAnimatedPass, type AnimatedPass } from './pass'
import { initialScript, scriptDestination, scriptReducer, scriptScanId } from './script'

type RunningPass = { pass: AnimatedPass; duration: number; scripted: 'milk' | 'yogurt' | null }
export function useSimulatorController() {
  const navigate = useNavigate()
  const [script, dispatch] = useReducer(scriptReducer, initialScript)
  const [running, setRunning] = useState<RunningPass | null>(null)
  const active = useRef<RunningPass | null>(null)
  const [lastInput, setLastInput] = useState<ScanInput>(manualPassDefaults)
  const [message, setMessage] = useState('Ready for a simulated pass.')
  const [confirmation, setConfirmation] = useState<keyof typeof resetConfirmations | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const ready = usePreferences((state) => canScan(state.setup))
  const yogurtId = script.runId ? scriptScanId(script, 'yogurt') : ''
  const yogurtStatus = useDemoStore((state) => state.events.find((event) => event.id === yogurtId)?.status)
  useEffect(() => { if (yogurtStatus === 'applied') dispatch({ type: 'confirmed' }) }, [yogurtStatus])
  const cancelPass = useCallback(() => {
    active.current?.pass.cancel()
    active.current = null
    setRunning(null)
  }, [])
  useEffect(() => usePreferences.subscribe((state, previous) => {
    if (canScan(previous.setup) && !canScan(state.setup)) {
      cancelPass()
      dispatch({ type: 'stop' })
    }
  }), [cancelPass])
  useEffect(() => () => { active.current?.pass.cancel() }, [])
  const finishPass = useCallback((id: string) => {
    const current = active.current
    if (!current || current.pass.id !== id) return
    active.current = null
    setRunning(null)
    try {
      current.pass.complete()
      const event = useDemoStore.getState().events.find((entry) => entry.id === id)
      setMessage(event?.status === 'pending' ? 'Pass complete. Scan queued for review; counts unchanged.' : 'Pass complete. Activity and inventory updated once.')
      if (current.scripted) {
        dispatch({ type: 'recorded', item: current.scripted })
        navigate(scriptDestination({ ...initialScript, runId: id.slice(0, -current.scripted.length - 1), step: current.scripted === 'milk' ? 1 : 3 }))
      }
    } catch (problem) {
      setMessage(problem instanceof Error ? problem.message : 'Unable to complete the pass.')
      dispatch({ type: 'stop' })
    }
  }, [navigate])
  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => finishPass(running.pass.id), running.duration + 100)
    return () => window.clearTimeout(timer)
  }, [running, finishPass])
  function startPass(input: ScanInput, id?: string, scripted: RunningPass['scripted'] = null) {
    if (active.current || !canScan(usePreferences.getState().setup)) return
    const pass = createAnimatedPass(input, id)
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? passTiming.reduced : passTiming.normal
    const next = { pass, duration, scripted }
    active.current = next
    setRunning(next)
    setLastInput(input)
    setMessage('Grocery crossing the doorway…')
  }
  function confirmReset() {
    const mode = confirmation
    if (!mode) return
    cancelPass()
    dispatch({ type: 'stop' })
    setConfirmation(null)
    setResetKey((key) => key + 1)
    const destination = resetAllStores(mode === 'play' ? 'demo-ready' : mode)
    setLastInput(manualPassDefaults)
    setMessage(mode === 'first-run' ? 'First-run seeds restored.' : 'Demo-ready seeds restored.')
    if (mode === 'play') {
      const runId = crypto.randomUUID()
      const state = scriptReducer(initialScript, { type: 'start', runId })
      dispatch({ type: 'start', runId })
      navigate('/')
      startPass(scriptScans.milk, scriptScanId(state, 'milk'), 'milk')
    } else navigate(destination)
  }
  function move(type: 'next' | 'back') {
    const next = scriptReducer(script, { type })
    if (next === script) return
    dispatch({ type })
    if (next.step === 3 && !next.yogurtRecorded) startPass(scriptScans.yogurt, scriptScanId(next, 'yogurt'), 'yogurt')
    else navigate(scriptDestination(next))
  }
  return {
    script, running, lastInput, message, ready, confirmation, setConfirmation, confirmReset, finishPass, resetKey,
    manualPass: (input: ScanInput) => { if (!script.runId) startPass(input) },
    next: () => move('next'), back: () => move('back'),
    stop: () => { cancelPass(); dispatch({ type: 'stop' }); setMessage('Script stopped. Completed passes are kept.') },
    confirmYogurt: () => { if (script.yogurtRecorded) useDemoStore.getState().resolveReview(yogurtId, 'yogurt') },
    yogurtId,
  }
}
export type SimulatorController = ReturnType<typeof useSimulatorController>
