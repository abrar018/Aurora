import { useState } from 'react'
import { catalogue, findItem, quantityLabel, type ItemId } from '../../data/catalogue'
import { household } from '../../data/household'
import type { ScanEvent, ScanInput } from '../../store/engine'
import { useDemoStore } from '../../store/demo'
import { useSimulation } from '../../simulator/SimulationContext'

export function ReviewCard({ event, onResolved }: { event: ScanEvent; onResolved: (message: string) => void }) {
  const [item, setItem] = useState<ItemId>(event.item)
  const [direction, setDirection] = useState<ScanInput['direction']>(event.direction)
  const [error, setError] = useState('')
  const inventory = useDemoStore((state) => state.inventory)
  const resolve = useDemoStore((state) => state.resolveReview)
  const needsStock = direction === 'remove' && inventory[item] === 0
  const confirmNeedsStock = event.direction === 'remove' && inventory[event.item] === 0
  const { script, yogurtId } = useSimulation()
  const scripted = !!script.runId && event.id === yogurtId
  function apply(corrected: ItemId | null, correctedDirection = direction) {
    try {
      resolve(event.id, corrected, correctedDirection)
      onResolved(corrected === null ? `${findItem(event.item).name} scan dismissed. Counts unchanged.` : `${findItem(corrected).name} ${correctedDirection === 'add' ? 'added' : 'removed'}. Inventory updated once.`)
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Unable to review this scan.') }
  }
  return <article className="my-4 rounded-2xl border border-border p-4">
    <p className="text-xs font-bold tracking-wide text-accent uppercase">{event.confidence === 'low' ? 'Uncertain item or direction' : 'Stock needs checking'}</p>
    <h2 className="text-xl">{event.direction === 'add' ? 'Add' : 'Remove'} {findItem(event.item).name}?</h2>
    <p className="text-xs opacity-85">{household.members.find((member) => member.id === event.member)?.name} · <time className="inline text-xs" dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString()}</time></p>
    <p className="text-sm">This scan has not changed the inventory.</p>
    {confirmNeedsStock && <p className="text-sm">There’s none of this item at home to remove. Dismiss the scan, or correct its item or direction.</p>}
    <div className="grid gap-3">
      <button className="border-accent bg-accent text-on-accent" disabled={confirmNeedsStock} onClick={() => apply(event.item, event.direction)}>Confirm {findItem(event.item).name}</button>
      {!scripted && <details className="rounded-xl border border-border p-3"><summary className="cursor-pointer text-sm font-bold">Correct item or direction</summary>
        <form onSubmit={(submit) => { submit.preventDefault(); apply(item) }}>
          <label>Correct grocery<select value={item} onChange={(change) => { setItem(change.target.value as ItemId); setError('') }}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
          <label>Correct direction<select value={direction} onChange={(change) => { setDirection(change.target.value as ScanInput['direction']); setError('') }}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
          <p className="text-xs">Currently at home: {quantityLabel(item, inventory[item])}.</p>
          {needsStock && <p className="text-xs">There’s none of this item to remove. Check the item and direction, or dismiss this scan.</p>}
          <button type="submit" disabled={needsStock}>Apply correction</button>
        </form>
      </details>}
      {scripted ? <p className="text-xs">Confirm this yogurt suggestion to continue the presenter’s demo.</p> : <button onClick={() => apply(null)}>Dismiss scan</button>}
    </div>
    {error && <p role="alert" className="text-sm font-semibold">{error}</p>}
  </article>
}
