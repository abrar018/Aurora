import { simulateScan } from '../store/demo.ts'
import type { ScanInput } from '../store/engine.ts'

export function createAnimatedPass(input: ScanInput, id: string = crypto.randomUUID(), record = simulateScan) {
  const scan = { ...input, scanId: id }
  let status: 'waiting' | 'recorded' | 'cancelled' = 'waiting'
  return {
    id, input: scan,
    complete() {
      if (status === 'recorded') return id
      if (status === 'cancelled') throw new Error('This pass was cancelled.')
      // Latch before calling the engine: even re-entrant completion cannot replay it.
      status = 'cancelled'
      record(scan)
      status = 'recorded'
      return id
    },
    cancel() { if (status === 'waiting') status = 'cancelled' },
  }
}
export type AnimatedPass = ReturnType<typeof createAnimatedPass>
