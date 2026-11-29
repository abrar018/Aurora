import { Link } from 'react-router'
import { findItem } from '../data/catalogue'
import { household } from '../data/household'
import type { ScanEvent } from '../store/engine'
import { GroceryRow } from './GroceryRow'

export function EventRow({ event }: { event: ScanEvent }) {
  return <GroceryRow item={event.item} detail={<>
    {event.direction === 'add' ? 'Into fridge' : 'Out of fridge'} · {household.members.find((member) => member.id === event.member)?.name}
    <time className="text-xs" dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time>
    <span>{event.status === 'pending' ? 'Needs review · not counted' : event.status === 'dismissed' ? 'Dismissed · not counted' : 'Recorded'}</span>
    {event.recognizedItem && <span className="mt-1 block">Corrected from {findItem(event.recognizedItem).name} · {event.recognizedDirection === 'add' ? 'into fridge' : 'out of fridge'}</span>}
  </>}>
    {event.status === 'pending' && <Link className="shrink-0 rounded-lg p-2 text-xs font-bold text-accent underline" aria-label={`Review ${findItem(event.item).name} scan`} to="/review">Review</Link>}
  </GroceryRow>
}
