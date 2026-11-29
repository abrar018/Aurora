import { useState } from 'react'
import { useDemoStore } from '../../store/demo'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'
import { ReviewCard } from './ReviewCard'

export function Review() {
  const events = useDemoStore((state) => state.events)
  const pending = events.filter((event) => event.status === 'pending')
  const [message, setMessage] = useState('')
  return <>
    <PageHeading eyebrow="Corrections queue" title="A quick second look.">Confirm the suggestion in one tap, correct the grocery or direction, or dismiss a scan.</PageHeading>
    <p className="text-sm">{pending.length} {pending.length === 1 ? 'scan awaiting' : 'scans awaiting'} review</p>
    <p className="text-sm font-semibold" role="status">{message}</p>
    {pending.length ? pending.map((event) => <ReviewCard key={event.id} event={event} onResolved={setMessage} />) : <EmptyState title="You’re all caught up.">Every scan has been reviewed. New uncertain passes will appear here.</EmptyState>}
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/inventory">See updated inventory</ActionLink><ActionLink to="/activity">View activity</ActionLink></div>
  </>
}
