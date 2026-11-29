import { useState } from 'react'
import { usePremium } from '../../store/premium'
import { household } from '../../data/household'
import { quantityLabel } from '../../data/catalogue'
import { shiftDate } from '../../data/premium'
import { ActionLink, EmptyState, Group, MemberAvatar, Note, PageHeading } from '../../components/ui'
import { GroceryRow } from '../../components/GroceryRow'
import { filterPurchases } from './model'
import { useToday } from './useToday'

export function History() {
  const purchases = usePremium((state) => state.purchases)
  const today = useToday()
  const [query, setQuery] = useState('')
  const [member, setMember] = useState('all')
  const [range, setRange] = useState('all')
  const visible = filterPurchases(purchases, query, member, range === 'week' ? shiftDate(today, -6) : '')
  const total = visible.reduce((sum, entry) => sum + entry.quantity, 0)
  return <>
    <PageHeading title="Purchase history">Premium demo. Fictional purchase records, separate from scanner activity.</PageHeading>
    <div className="grid gap-3">
      <label className="field-label"><span className="sr-only">Search purchase history</span><input className="field" type="search" placeholder="Search purchases" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <div className="grid grid-cols-2 gap-2"><label className="field-label">Member<select className="field" value={member} onChange={(event) => setMember(event.target.value)}><option value="all">Everyone</option>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label><label className="field-label">Date range<select className="field" value={range} onChange={(event) => setRange(event.target.value)}><option value="all">All sample records</option><option value="week">Last 7 days</option></select></label></div>
    </div>
    <p role="status" className="footnote mt-4 mb-2 px-1">{visible.length} sample {visible.length === 1 ? 'record' : 'records'} · {total} whole items or containers</p>
    {visible.length ? <Group icons>{visible.map((entry) => <li key={entry.id}><GroceryRow item={entry.item} detail={<span className="flex flex-wrap items-center gap-1.5">{quantityLabel(entry.item, entry.quantity)} · <MemberAvatar member={entry.member} size={18} />{household.members.find((candidate) => candidate.id === entry.member)?.name}</span>}><time className="footnote numeral shrink-0" dateTime={entry.date}>{entry.date}</time></GroceryRow></li>)}</Group> : <EmptyState title="No matching purchase records." icon="receipt">Try another grocery, member or date range. Only fictional sample records are shown.</EmptyState>}
    <Note>A grocery entering the fridge is not proof of a purchase. Scans do not create purchase records, receipts or spending totals in this demo.</Note>
    <div className="mt-4 grid grid-cols-2 gap-2"><ActionLink to="/activity">Scanner activity</ActionLink><ActionLink to="/premium">Premium</ActionLink></div>
  </>
}
