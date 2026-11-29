import { useState } from 'react'
import { Link } from 'react-router'
import { scanningSetupMessage, usePreferences } from '../store/preferences'
import { catalogue, type ItemId } from '../data/catalogue'
import { household, type MemberId } from '../data/household'
import { manualPassDefaults } from '../data/simulator'
import { useDemoStore } from '../store/demo'
import type { ScanInput } from '../store/engine'
import { useSimulation } from './SimulationContext'
import { ScanVisuals } from './ScanVisuals'
import { ScriptControls } from './ScriptControls'

export function Simulator({ onNavigate }: { onNavigate?: () => void }) {
  const [item, setItem] = useState<ItemId>(manualPassDefaults.item)
  const [direction, setDirection] = useState<ScanInput['direction']>(manualPassDefaults.direction)
  const [confidence, setConfidence] = useState<ScanInput['confidence']>(manualPassDefaults.confidence)
  const member = usePreferences((state) => state.activeMember)
  const setMember = usePreferences((state) => state.selectMember)
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  const { ready, running, manualPass, message, script, setConfirmation } = useSimulation()
  const disabled = !ready || !!running || !!script.runId
  return <section className="grid min-w-0 gap-3" aria-label="Simulator controls">
    <header><p className="m-0 text-[11px] font-bold tracking-widest text-accent uppercase">Scanner simulator · Pi 5 + AI HAT+</p><h2 className="my-1 text-2xl xl:text-3xl">One pass. One update.</h2></header>
    <ScriptControls />
    <ScanVisuals />
    {script.runId ? <p className="m-0 text-xs opacity-85">Manual passes are paused while the presenter’s script is active.</p> : <form className="m-0" onSubmit={(event) => { event.preventDefault(); manualPass({ item, direction, confidence, member }) }}>
      <fieldset disabled={disabled} className="grid min-w-0 gap-2">
        <legend className="mb-2 text-sm font-bold">Manual pass{script.runId ? ' · paused during script' : ''}</legend>
        <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
          <label>Grocery<select value={item} onChange={(event) => setItem(event.target.value as ItemId)}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
          <label>Direction<select value={direction} onChange={(event) => setDirection(event.target.value as ScanInput['direction'])}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
          <label>Demo input<select aria-label="Mock confidence" value={confidence} onChange={(event) => setConfidence(event.target.value as ScanInput['confidence'])}><option value="high">High</option><option value="low">Low · review</option></select></label>
          <label>Member<select aria-label="Household member" value={member} onChange={(event) => setMember(event.target.value as MemberId)}>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        </div>
        <button className="border-accent bg-accent text-on-accent" type="submit" disabled={disabled}>{running ? 'Pass in motion…' : 'Simulate completed pass'}</button>
      </fieldset>
    </form>}
    <div className="flex items-center gap-3 border-l-[3px] border-accent pl-3"><p role="status" className="my-0 flex-1 text-sm xl:text-base">{ready ? message : scanningSetupMessage}</p>{!ready && <Link className="inline-flex min-h-11 items-center text-sm font-bold underline" to="/setup" onClick={onNavigate}>Finish setup →</Link>}</div>
    <footer className="flex flex-wrap items-center gap-2 border-t border-border pt-2">
      {ready && <Link className="inline-flex min-h-11 items-center rounded-xl border border-border px-3 text-xs font-bold underline" to="/review" onClick={onNavigate}>Review queue ({pending})</Link>}
      <button className="w-auto px-3 text-xs" onClick={() => setConfirmation('first-run')}>First run</button><button className="w-auto px-3 text-xs" onClick={() => setConfirmation('demo-ready')}>Demo-ready</button>
    </footer>
  </section>
}
