import { useState } from 'react'
import { catalogue, findItem, type ItemId } from '../data/catalogue'
import { household, type MemberId } from '../data/household'
import { simulateScan, useDemoStore } from '../store/demo'
import type { ScanInput } from '../store/engine'

export function Simulator() {
  const [item, setItem] = useState<ItemId>('milk')
  const [direction, setDirection] = useState<ScanInput['direction']>('add')
  const [confidence, setConfidence] = useState<ScanInput['confidence']>('high')
  const [member, setMember] = useState<MemberId>('alex')
  const [message, setMessage] = useState('Ready for a simulated pass.')
  const events = useDemoStore((state) => state.events)
  const resolve = useDemoStore((state) => state.resolveReview)
  const pending = events.filter((event) => event.status === 'pending')
  function confirm(id: string, corrected: ItemId | null) {
    try { resolve(id, corrected); setMessage(corrected ? 'Review applied once.' : 'Scan dismissed.') }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to resolve scan.') }
  }
  return (
    <section className="py-5">
      <p className="text-[11px] font-[750] tracking-[1.4px] text-accent uppercase">Foundation tools</p><h2>Try a grocery pass.</h2>
      <p className="text-sm opacity-85">Each submission represents one completed doorway pass. No camera or recognition model is running.</p>
      <form onSubmit={(event) => {
        event.preventDefault()
        try {
          const id = simulateScan({ item, direction, confidence, member })
          setMessage(useDemoStore.getState().events.find((entry) => entry.id === id)?.status === 'pending' ? 'Scan queued for review. Inventory unchanged.' : 'Scan recorded. Inventory updated.')
        } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to simulate scan.') }
      }}>
        <label>Grocery<select value={item} onChange={(event) => setItem(event.target.value as ItemId)}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3"><label>Direction<select value={direction} onChange={(event) => setDirection(event.target.value as ScanInput['direction'])}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
        <label>Mock confidence<select value={confidence} onChange={(event) => setConfidence(event.target.value as ScanInput['confidence'])}><option value="high">High</option><option value="low">Low · review</option></select></label></div>
        <label>Household member<select value={member} onChange={(event) => setMember(event.target.value as MemberId)}>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        <button className="border-accent bg-accent text-on-accent" type="submit">Simulate completed pass</button>
      </form>
      <p role="status" className="min-h-11 border-l-[3px] border-accent pl-3 text-sm">{message}</p>
      <h3>Pending review ({pending.length})</h3>
      {pending.length === 0 && <p className="text-sm opacity-85">No scans need a second look.</p>}
      <ul className="my-6 list-none p-0 [&_label]:my-4">{pending.map((event) => <li className="my-4 rounded-[18px] border border-border p-[18px] [&_h2]:text-[19px]" key={event.id}>
        <strong>{event.direction === 'add' ? 'Add' : 'Remove'} {findItem(event.item).name}</strong>
        <label>Confirm or correct item<select aria-label={`Correct ${findItem(event.item).name} scan`} defaultValue="" onChange={(change) => { if (change.target.value) confirm(event.id, change.target.value as ItemId) }}><option value="" disabled>Choose item to apply</option>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3"><button onClick={() => confirm(event.id, event.item)}>Confirm {findItem(event.item).name}</button><button onClick={() => confirm(event.id, null)}>Dismiss</button></div>
      </li>)}</ul>
      <p className="text-sm opacity-85 text-xs">High/low are demo inputs, not measured accuracy or a validated confidence threshold. Dual RGB cameras and a Raspberry Pi 5 + AI HAT+ are the proposed hardware.</p>
    </section>
  )
}
