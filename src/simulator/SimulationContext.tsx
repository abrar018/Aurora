import { createContext, useContext } from 'react'
import type { SimulatorController } from './useSimulatorController'

export const SimulationContext = createContext<SimulatorController | null>(null)
export function useSimulation() {
  const context = useContext(SimulationContext)
  if (!context) throw new Error('Simulator must be rendered inside the demo stage.')
  return context
}
