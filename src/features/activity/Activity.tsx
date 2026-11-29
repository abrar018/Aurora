import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { DemoFocus } from '../../components/DemoFocus'
import { findItem } from '../../data/catalogue'
import { household } from '../../data/household'
import { useDemoStore } from '../../store/demo'
import { EventRow } from '../../components/EventRow'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'

export function Activity() {
  const events = useDemoStore((state) => state.events)
  const [params] = useSearchParams()
  const focused = events.find((event) => event.id === params.get('focus'))
  const [status, setStatus] = useState('all')
  const [direction, setDirection] = useState('all')
  const [member, setMember] = useState('all')
  const [search, setSearch] = useState('')
  const visible = events.filter((event) => (status === 'all' || status === event.status)
    && (direction === 'all' || direction === event.direction) && (member === 'all' || member === event.member)
    && findItem(event.item).name.toLowerCase().includes(search.trim().toLowerCase()))
  return <>
    <PageHeading eyebrow="Doorway history" title="The ins and outs.">Completed simulated passes, including scans waiting for your review.</PageHeading>
    {focused && <DemoFocus><p className="mb-0 text-xs font-bold text-accent">New completed pass</p><EventRow event={focused} /></DemoFocus>}
    <details open={!focused}><summary className="cursor-pointer text-sm font-bold">Filter activity</summary>
    <label>Search activity<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search grocery names" /></label>
    <div className="my-4 grid grid-cols-2 gap-3"><label>Status<select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option value="applied">Recorded</option><option value="pending">Needs review</option><option value="dismissed">Dismissed</option></select></label><label>Direction<select value={direction} onChange={(event) => setDirection(event.target.value)}><option value="all">Both directions</option><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label></div>
    <label>Member<select value={member} onChange={(event) => setMember(event.target.value)}><option value="all">Everyone</option>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
    </details>
    <p role="status" className="text-xs opacity-85">{visible.length} {visible.length === 1 ? 'event' : 'events'}</p>
    {visible.length ? <ul>{visible.filter((event) => event.id !== focused?.id).map((event) => <li key={event.id}><EventRow event={event} /></li>)}</ul> : <EmptyState title="No matching activity.">Adjust the filters or simulate a grocery pass.</EmptyState>}
    <div className="mt-6"><ActionLink to="/review">Open review queue</ActionLink></div>
  </>
}
