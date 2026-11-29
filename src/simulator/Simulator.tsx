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
import { Icon } from '../components/Icon'
import { useTheme } from '../app/theme'
import { useLastPassResolution } from './useLastPass'

export function Simulator({ onNavigate }: { onNavigate?: () => void }) {
  const [item, setItem] = useState<ItemId>(manualPassDefaults.item)
  const [direction, setDirection] = useState<ScanInput['direction']>(manualPassDefaults.direction)
  const [confidence, setConfidence] = useState<ScanInput['confidence']>(manualPassDefaults.confidence)
  const member = usePreferences((state) => state.activeMember)
  const setMember = usePreferences((state) => state.selectMember)
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  const { ready, running, manualPass, message, script, setConfirmation } = useSimulation()
  const { theme, toggle } = useTheme()
  const resolution = useLastPassResolution()
  const status = resolution && message.startsWith('Pass complete. Scan queued') ? (resolution === 'applied' ? 'Scan reviewed and confirmed. Inventory updated once.' : 'Scan reviewed and dismissed. Counts unchanged.') : message
  const disabled = !ready || !!running || !!script.runId
  return <section className="grid min-w-0 gap-3 2xl:gap-4" aria-label="Simulator controls">
    <header className="hidden md:block">
      <h2 className="large-title">One pass. One update.</h2>
      <p className="subhead mt-1 text-label-2">Scanner simulator · Raspberry Pi 5 + AI HAT+ · two RGB cameras · mock data</p>
    </header>
    <ScriptControls />
    <ScanVisuals />
    <div className="flex items-start gap-2 px-1"><span className={`mt-0.5 shrink-0 ${ready ? 'text-tint-text' : 'text-review'}`}><Icon name={ready ? 'info' : 'review'} size={18} /></span><p role="status" className="subhead flex-1 xl:text-[17px]">{ready ? status : scanningSetupMessage}</p>{!ready && <Link className="btn btn-sm btn-tinted" to="/setup" onClick={onNavigate}>Finish setup</Link>}</div>
    {script.runId ? <p className="subhead px-1 text-label-2">Manual passes are paused while the presenter’s script is active.</p> : <form className="group p-3 2xl:p-4" onSubmit={(event) => { event.preventDefault(); manualPass({ item, direction, confidence, member }) }}>
      <fieldset disabled={disabled} className="min-w-0">
        <legend className="headline mb-2">Manual pass</legend>
        <div className="grid grid-cols-2 items-end gap-2 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
          <label className="field-label">Grocery<select className="field" value={item} onChange={(event) => setItem(event.target.value as ItemId)}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
          <label className="field-label">Direction<select className="field" value={direction} onChange={(event) => setDirection(event.target.value as ScanInput['direction'])}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
          <label className="field-label">Demo input<select className="field" aria-label="Mock confidence" value={confidence} onChange={(event) => setConfidence(event.target.value as ScanInput['confidence'])}><option value="high">High</option><option value="low">Low · review</option></select></label>
          <label className="field-label">Member<select className="field" aria-label="Household member" value={member} onChange={(event) => setMember(event.target.value as MemberId)}>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
          <button className="btn btn-tinted col-span-2 xl:col-span-1" type="submit" disabled={disabled}><Icon name="camera" size={20} />{running ? 'Pass in motion…' : 'Simulate pass'}</button>
        </div>
      </fieldset>
    </form>}
    <footer className="flex flex-wrap items-center gap-2 border-t border-separator pt-3">
      {ready && <Link className={`btn btn-sm ${pending ? 'btn-tinted' : ''}`} to="/review" onClick={onNavigate}><Icon name="review" size={18} />Review queue ({pending})</Link>}
      <button className="btn btn-sm" onClick={() => setConfirmation('first-run')}><Icon name="reset" size={18} />First run</button>
      <button className="btn btn-sm" onClick={() => setConfirmation('demo-ready')}><Icon name="reset" size={18} />Demo-ready</button>
      <button className="btn btn-sm ml-auto" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />{theme === 'dark' ? 'Light' : 'Dark'}</button>
    </footer>
  </section>
}
