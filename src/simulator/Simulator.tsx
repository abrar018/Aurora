import { useState } from 'react'
import { Link } from 'react-router'
import { canScan, scanningSetupMessage, usePreferences } from '../store/preferences'
import { catalogue, type ItemId } from '../data/catalogue'
import { household, type MemberId } from '../data/household'
import { simulateScan, useDemoStore } from '../store/demo'
import type { ScanInput } from '../store/engine'

export function Simulator({ onNavigate }: { onNavigate?: () => void }) {
  const [item, setItem] = useState<ItemId>('milk')
  const [direction, setDirection] = useState<ScanInput['direction']>('add')
  const [confidence, setConfidence] = useState<ScanInput['confidence']>('high')
  const member = usePreferences((state) => state.activeMember)
  const setMember = usePreferences((state) => state.selectMember)
  const ready = usePreferences((state) => canScan(state.setup))
  const [message, setMessage] = useState('Ready for a simulated pass.')
  const events = useDemoStore((state) => state.events)
  const pending = events.filter((event) => event.status === 'pending')
  return (
    <section className="py-5">
      <p className="text-[11px] font-[750] tracking-[1.4px] text-accent uppercase">Scanner simulator</p><h2>Try a grocery pass.</h2>
      <p className="text-sm opacity-85">Each submission represents one completed doorway pass. No camera or recognition model is running.</p>
      {!ready && <Link className="inline-flex min-h-11 items-center text-sm font-bold underline" to="/setup" onClick={onNavigate}>Finish setup →</Link>}
      <form onSubmit={(event) => {
        event.preventDefault()
        try {
          const id = simulateScan({ item, direction, confidence, member })
          setMessage(useDemoStore.getState().events.find((entry) => entry.id === id)?.status === 'pending' ? 'Scan queued for review. Inventory unchanged.' : 'Scan recorded. Inventory updated.')
        } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to simulate scan.') }
      }}>
        <fieldset disabled={!ready} className="grid min-w-0 gap-4">
        <label>Grocery<select value={item} onChange={(event) => setItem(event.target.value as ItemId)}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3"><label>Direction<select value={direction} onChange={(event) => setDirection(event.target.value as ScanInput['direction'])}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
        <label>Mock confidence<select value={confidence} onChange={(event) => setConfidence(event.target.value as ScanInput['confidence'])}><option value="high">High</option><option value="low">Low · review</option></select></label></div>
        <label>Household member<select value={member} onChange={(event) => setMember(event.target.value as MemberId)}>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        <button className="border-accent bg-accent text-on-accent" type="submit" disabled={!ready}>Simulate completed pass</button>
        </fieldset>
      </form>
      <p role="status" className="min-h-11 border-l-[3px] border-accent pl-3 text-sm">{ready ? message : scanningSetupMessage}</p>
      <p className="text-sm">{pending.length} {pending.length === 1 ? 'scan awaits' : 'scans await'} review in the app.</p>
      <Link className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 text-sm font-bold underline" to="/review" onClick={onNavigate}>Open review queue →</Link>
      <p className="text-xs opacity-85">High/low are demo inputs, not measured accuracy or a validated confidence threshold. Dual RGB cameras and a Raspberry Pi 5 + AI HAT+ are the proposed hardware.</p>
    </section>
  )
}
