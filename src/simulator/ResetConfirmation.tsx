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
  return <dialog ref={ref} className="m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-md overflow-y-auto rounded-[20px] bg-surface p-6 shadow-[var(--shadow)]" aria-labelledby="reset-title" aria-describedby="reset-detail" onCancel={() => setConfirmation(null)} onClose={() => setConfirmation(null)}>
    <h2 id="reset-title" className="title-2">{copy?.title}</h2>
    <p id="reset-detail" className="subhead mt-2 text-label-2">{copy?.detail}</p>
    <div className="mt-6 grid grid-cols-2 gap-3"><button className="btn" onClick={() => setConfirmation(null)}>Cancel</button><button className="btn btn-primary" onClick={confirmReset}>{copy?.confirm}</button></div>
  </dialog>
}
