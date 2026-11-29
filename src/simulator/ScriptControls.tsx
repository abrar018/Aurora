import { scriptSteps } from '../data/simulator'
import { useSimulation } from './SimulationContext'

export function ScriptControls() {
  const { script, setConfirmation, next, back, stop, confirmYogurt } = useSimulation()
  const current = scriptSteps[script.step - 1]
  if (!script.runId) return <div className="hidden items-center justify-between gap-5 rounded-2xl border border-border bg-surface p-3 md:flex"><div><h3 className="m-0 text-lg xl:text-xl">The four-step story</h3><p className="my-1 text-sm">Scan → inventory → review → shop</p></div><button className="w-auto shrink-0 border-accent bg-accent text-on-accent" onClick={() => setConfirmation('play')}>Play demo</button></div>
  return <section className="rounded-2xl border-2 border-accent bg-surface p-3" aria-label="Scripted demo controls">
    <div className="flex items-start justify-between gap-3"><div><p className="m-0 text-xs font-bold tracking-widest text-accent uppercase" role="status">Step {script.step} of 4{script.busy ? ' · pass in motion' : ''}</p><h3 className="my-1 text-lg xl:text-xl">{current.title}</h3></div><button className="w-auto shrink-0 px-3 text-xs" onClick={stop}>End demo</button></div>
    <p className="my-1 text-sm xl:text-base">{current.detail}</p>
    <div className="mt-2 flex gap-2"><button className="w-auto" disabled={script.busy || script.step === 1} onClick={back}>Back</button>
      {script.step === 3 && <button disabled={script.busy || script.yogurtConfirmed} onClick={confirmYogurt}>{script.yogurtConfirmed ? 'Yogurt confirmed' : 'Do it for me'}</button>}
      <button className="border-accent bg-accent text-on-accent" disabled={script.busy || (script.step === 3 && !script.yogurtConfirmed)} onClick={script.step === 4 ? stop : next}>{script.step === 4 ? 'Finish demo' : 'Next'}</button>
    </div>
  </section>
}
