import { useState } from 'react'
import { catalogue, findItem, quantityLabel, type ItemId } from '../../data/catalogue'
import { household } from '../../data/household'
import type { ScanEvent, ScanInput } from '../../store/engine'
import { useDemoStore } from '../../store/demo'
import { useSimulation } from '../../simulator/SimulationContext'
import { Icon } from '../../components/Icon'
import { GroceryIcon, MemberAvatar } from '../../components/ui'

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
  const name = findItem(event.item).name
  function apply(corrected: ItemId | null, correctedDirection = direction) {
    try {
      resolve(event.id, corrected, correctedDirection)
      onResolved(corrected === null ? `${name} scan dismissed. Counts unchanged.` : `${findItem(corrected).name} ${correctedDirection === 'add' ? 'added' : 'removed'}. Inventory updated once.`)
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Unable to review this scan.') }
  }
  return <article className="group p-4">
    <div className="flex items-center gap-3">
      <GroceryIcon item={event.item} size={52} />
      <div className="min-w-0"><h2 className="title-2">{event.direction === 'add' ? 'Add' : 'Remove'} {name}?</h2>
        <p className="footnote mt-0.5 flex flex-wrap items-center gap-1.5"><MemberAvatar member={event.member} size={18} />{household.members.find((member) => member.id === event.member)?.name} · <time dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></p></div>
    </div>
    <p className="mt-3"><span className="badge badge-review"><Icon name="review" size={14} />{event.confidence === 'low' ? 'Uncertain item or direction' : 'Stock needs checking'}</span></p>
    <p className="subhead mt-2 text-label-2">This scan has not changed the inventory.</p>
    {confirmNeedsStock && <p className="subhead mt-2 text-remove">There’s none of this item at home to remove. Dismiss the scan, or correct its item or direction.</p>}
    <div className="mt-4 grid gap-2">
      <button className="btn btn-primary btn-block" disabled={confirmNeedsStock} onClick={() => apply(event.item, event.direction)}><Icon name="check" size={20} />Confirm {name}</button>
      {!scripted && <details className="rounded-[12px] bg-surface-2">
        <summary className="cell min-h-11 cursor-pointer list-none font-semibold text-link [&::-webkit-details-marker]:hidden">Correct item or direction</summary>
        <form className="grid gap-3 px-3 pb-3" onSubmit={(submit) => { submit.preventDefault(); apply(item) }}>
          <div className="grid grid-cols-2 gap-2">
            <label className="field-label">Correct grocery<select className="field" value={item} onChange={(change) => { setItem(change.target.value as ItemId); setError('') }}>{catalogue.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
            <label className="field-label">Correct direction<select className="field" value={direction} onChange={(change) => { setDirection(change.target.value as ScanInput['direction']); setError('') }}><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label>
          </div>
          <p className="footnote">Currently at home: {quantityLabel(item, inventory[item])}.</p>
          {needsStock && <p className="footnote text-remove">There’s none of this item to remove. Check the item and direction, or dismiss this scan.</p>}
          <button className="btn btn-tinted" type="submit" disabled={needsStock}>Apply correction</button>
        </form>
      </details>}
      {scripted ? <p className="footnote">Confirm this yogurt suggestion to continue the presenter’s demo.</p> : <button className="btn btn-destructive btn-block" onClick={() => apply(null)}>Dismiss scan</button>}
    </div>
    {error && <p role="alert" className="subhead mt-3 font-semibold text-remove">{error}</p>}
  </article>
}
