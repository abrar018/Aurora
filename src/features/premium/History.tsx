import { useState } from 'react'
import { usePremium } from '../../store/premium'
import { household } from '../../data/household'
import { quantityLabel } from '../../data/catalogue'
import { shiftDate } from '../../data/premium'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'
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
    <PageHeading eyebrow="Premium demo · purchase history" title="A look back at the grocery shop.">Fictional purchase records, separate from scanner activity.</PageHeading>
    <p className="text-sm opacity-85">A grocery entering the fridge is not proof of a purchase. Scans do not create purchase records, receipts or spending totals in this demo.</p>
    <label>Search purchase history<input type="search" placeholder="Try milk" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    <div className="my-4 grid grid-cols-2 gap-3"><label>Member<select value={member} onChange={(event) => setMember(event.target.value)}><option value="all">Everyone</option>{household.members.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}</select></label><label>Date range<select value={range} onChange={(event) => setRange(event.target.value)}><option value="all">All sample records</option><option value="week">Last 7 days</option></select></label></div>
    <p role="status" className="text-xs opacity-85">{visible.length} sample {visible.length === 1 ? 'record' : 'records'} · {total} whole items or containers</p>
    {visible.length ? <ul>{visible.map((entry) => <li key={entry.id}><GroceryRow item={entry.item} detail={<>{quantityLabel(entry.item, entry.quantity)} · {household.members.find((member) => member.id === entry.member)?.name}<time className="text-xs" dateTime={entry.date}>{entry.date}</time></>} /></li>)}</ul> : <EmptyState title="No matching purchase records.">Try another grocery, member or date range. Only fictional sample records are shown.</EmptyState>}
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/activity">See scanner activity</ActionLink><ActionLink to="/premium">Back to Premium</ActionLink></div>
  </>
}
