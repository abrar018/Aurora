import { useEffect, useRef } from 'react'
import { resetConfirmations } from '../data/simulator'
import { useSimulation } from './SimulationContext'

export function ResetConfirmation() {
  const { confirmation, setConfirmation, confirmReset } = useSimulation()
  const ref = useRef<HTMLDialogElement>(null)
  const copy = confirmation ? resetConfirmations[confirmation] : null
  useEffect(() => {
    if (confirmation) ref.current?.showModal()
    else ref.current?.close()
  }, [confirmation])
  return <dialog ref={ref} className="m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-lg overflow-y-auto rounded-2xl border border-border bg-surface p-6 text-foreground backdrop:bg-black/60" aria-labelledby="reset-title" aria-describedby="reset-detail" onCancel={() => setConfirmation(null)} onClose={() => setConfirmation(null)}>
    <h2 id="reset-title">{copy?.title}</h2><p id="reset-detail" className="text-sm">{copy?.detail}</p><div className="mt-6 flex gap-3"><button onClick={() => setConfirmation(null)}>Cancel</button><button className="border-accent bg-accent text-on-accent" onClick={confirmReset}>{copy?.confirm}</button></div>
  </dialog>
}
