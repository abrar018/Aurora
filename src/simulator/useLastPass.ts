import { useDemoStore } from '../store/demo'
import { useSimulation } from './SimulationContext'

/** Resolution of the most recent low-confidence pass, so the stage stops showing it as pending once reviewed. */
export function useLastPassResolution(): 'applied' | 'dismissed' | null {
  const { running, lastInput } = useSimulation()
  const latest = useDemoStore((state) => state.events[0])
  if (running || lastInput.confidence !== 'low' || !latest) return null
  if ((latest.recognizedItem ?? latest.item) !== lastInput.item || latest.status === 'pending') return null
  return latest.status
}
