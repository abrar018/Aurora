import { Link } from 'react-router'
import { findItem } from '../data/catalogue'
import { household } from '../data/household'
import type { ScanEvent } from '../store/engine'
import { Icon } from './Icon'
import { GroceryIcon, MemberAvatar } from './ui'

const when = (timestamp: string) => new Date(timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

export function EventRow({ event }: { event: ScanEvent }) {
  const item = findItem(event.item)
  const member = household.members.find((entry) => entry.id === event.member)
  const into = event.direction === 'add'
  const pending = event.status === 'pending'
  return <div className="cell items-start">
    <GroceryIcon item={event.item} />
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between gap-3">
        <span className="headline">{item.name}</span>
        <time className="footnote shrink-0" dateTime={event.timestamp}>{when(event.timestamp)}</time>
      </div>
      <div className="subhead mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-label-2">
        <span className={`inline-flex items-center gap-1 font-semibold ${into ? 'text-tint-text' : 'text-remove'}`}><Icon name={into ? 'into' : 'out'} size={16} />{into ? 'Into fridge' : 'Out of fridge'}</span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1.5"><MemberAvatar member={event.member} size={20} />{member?.name}</span>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        {pending ? <span className="badge badge-review"><Icon name="review" size={14} />Needs review · not counted</span>
          : event.status === 'dismissed' ? <span className="badge">Dismissed · not counted</span>
          : <span className="badge badge-tint"><Icon name="check" size={14} />Recorded</span>}
        {pending && <Link className="btn btn-review btn-sm" aria-label={`Review ${item.name} scan`} to="/review">Review</Link>}
      </div>
      {event.recognizedItem && <p className="footnote mt-1.5">Corrected from {findItem(event.recognizedItem).name} · {event.recognizedDirection === 'add' ? 'into fridge' : 'out of fridge'}</p>}
    </div>
  </div>
}
