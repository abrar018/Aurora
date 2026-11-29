import { scriptSteps } from '../data/simulator'
import { useSimulation } from './SimulationContext'
import { Icon } from '../components/Icon'

export function ScriptControls() {
  const { script, setConfirmation, next, back, stop, confirmYogurt } = useSimulation()
  const current = scriptSteps[script.step - 1]
  if (!script.runId) return <div className="group hidden items-center justify-between gap-5 p-3 md:flex 2xl:p-4">
    <div className="min-w-0"><h3 className="title-3 2xl:text-[24px] 2xl:leading-[30px]">The four-step story</h3><p className="subhead mt-0.5 text-label-2">Scan → inventory → review → shop</p></div>
    <button className="btn btn-primary shrink-0 px-6" onClick={() => setConfirmation('play')}><Icon name="play" size={18} />Play demo</button>
  </div>
  return <section className="group p-3 2xl:p-4" aria-label="Scripted demo controls">
    <ol className="mb-3 grid grid-cols-4 gap-1.5" aria-hidden="true">{scriptSteps.map((step, index) => <li key={step.title} className={`h-1.5 rounded-full ${index < script.step ? 'bg-tint' : 'bg-surface-3'}`} />)}</ol>
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0"><p className="sr-only" role="status">Step {script.step} of 4{script.busy ? ' · pass in motion' : ''}</p><h3 className="title-3 2xl:text-[24px] 2xl:leading-[30px]">{current.title}</h3></div>
      <button className="btn btn-sm btn-plain shrink-0" onClick={stop}>End demo</button>
    </div>
    <p className="subhead mt-1 text-label-2 xl:text-[17px] xl:leading-[23px]">{current.detail}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      <button className="btn" disabled={script.busy || script.step === 1} onClick={back}><Icon name="back" size={18} />Back</button>
      {script.step === 3 && <button className="btn btn-tinted" disabled={script.busy || script.yogurtConfirmed} onClick={confirmYogurt}>{script.yogurtConfirmed ? <><Icon name="check" size={18} />Yogurt confirmed</> : 'Do it for me'}</button>}
      <button className="btn btn-primary ml-auto px-7" disabled={script.busy || (script.step === 3 && !script.yogurtConfirmed)} onClick={script.step === 4 ? stop : next}>{script.step === 4 ? 'Finish demo' : <>Next<Icon name="chevron" size={18} /></>}</button>
    </div>
  </section>
}
