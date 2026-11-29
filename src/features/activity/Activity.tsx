import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { DemoFocus } from '../../components/DemoFocus'
import { findItem } from '../../data/catalogue'
import { household } from '../../data/household'
import { useDemoStore } from '../../store/demo'
import { EventRow } from '../../components/EventRow'
import { ActionLink, EmptyState, Group, PageHeading } from '../../components/ui'
import { Icon } from '../../components/Icon'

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
    <PageHeading title="Activity">Completed simulated passes, including scans waiting for your review.</PageHeading>
    {focused && <DemoFocus tone={focused.status === 'pending' ? 'review' : 'tint'}><EventRow event={focused} /><p className={`footnote px-4 pb-3 pl-[68px] font-semibold ${focused.status === 'pending' ? 'text-review' : 'text-tint-text'}`}>Just now · new completed pass</p></DemoFocus>}
    <details open={!focused} className="group">
      <summary className="cell cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden"><span className="text-link"><Icon name="search" size={20} /></span><span className="flex-1">Filter activity</span><span className="text-label-3"><Icon name="chevron" size={18} /></span></summary>
      <div className="grid gap-3 px-4 pb-4">
        <label className="field-label">Search activity<input className="field" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search grocery names" /></label>
        <div className="grid gap-2 min-[400px]:grid-cols-2"><label className="field-label">Status<select className="field" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option value="applied">Recorded</option><option value="pending">Needs review</option><option value="dismissed">Dismissed</option></select></label><label className="field-label">Direction<select className="field" value={direction} onChange={(event) => setDirection(event.target.value)}><option value="all">Both directions</option><option value="add">Into fridge</option><option value="remove">Out of fridge</option></select></label></div>
        <label className="field-label">Member<select className="field" value={member} onChange={(event) => setMember(event.target.value)}><option value="all">Everyone</option>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label>
      </div>
    </details>
    <p role="status" className="footnote mt-4 mb-2 px-1">{visible.length} {visible.length === 1 ? 'event' : 'events'}</p>
    {visible.length ? <Group icons>{visible.filter((event) => event.id !== focused?.id).map((event) => <li key={event.id}><EventRow event={event} /></li>)}</Group> : <EmptyState title="No matching activity." icon="activity">Adjust the filters or simulate a grocery pass.</EmptyState>}
    <div className="mt-6"><ActionLink to="/review" block>Open review queue</ActionLink></div>
  </>
}
