import { useState } from 'react'
import { useDemoStore } from '../../store/demo'
import { usePremium } from '../../store/premium'
import { quantityLabel } from '../../data/catalogue'
import { ActionLink, Card, EmptyState, PageHeading } from '../../components/ui'
import { GroceryRow } from '../../components/GroceryRow'
import { expiryEntries } from './model'
import { ExpiryDateEditor } from './ExpiryDateEditor'
import { useToday } from './useToday'

export function Expiry() {
  const inventory = useDemoStore((state) => state.inventory)
  const { dates, alertsEnabled, setAlertsEnabled } = usePremium()
  const today = useToday()
  const [filter, setFilter] = useState('all')
  const [message, setMessage] = useState('')
  const entries = expiryEntries(inventory, dates, today)
  const due = entries.filter((entry) => entry.days !== null && entry.days <= 0)
  const visible = entries.filter((entry) => filter === 'all' || (filter === 'due' ? entry.days !== null && entry.days <= 0 : entry.date === null))
  return <>
    <PageHeading eyebrow="Premium demo · expiry alerts" title="Keep dates in sight.">Example date reminders for groceries currently at home.</PageHeading>
    <Card><h2>Sample dates, not freshness detection.</h2><p className="text-sm">These fictional dates are supplied for the demo and can be edited. The scanner does not detect freshness or read package dates.</p><label className="flex items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0" checked={alertsEnabled} onChange={(event) => { setAlertsEnabled(event.target.checked); setMessage(event.target.checked ? 'In-app sample reminders enabled.' : 'In-app sample reminders paused. Dates stay saved.') }} /><span>Show in-app sample reminders</span></label><p className="mb-0 text-xs opacity-85">Reminders appear here only; no push notification is sent.</p></Card>
    <div className="my-4 rounded-xl bg-background p-4" role="status"><strong className="text-sm">{alertsEnabled ? `${due.length} ${due.length === 1 ? 'sample date to' : 'sample dates to'} check today` : 'In-app reminders paused'}</strong><p className="mb-0 text-xs">{alertsEnabled ? 'Includes dates that are today or have passed. This is not a freshness assessment.' : 'You can still view and edit the saved example dates below.'}</p></div>
    <label>Show dates<select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All at-home groceries</option><option value="due">Today or past sample date</option><option value="undated">No sample date</option></select></label>
    <p role="status" className="text-sm font-semibold">{message}</p>
    {visible.length ? <ul>{visible.map(({ item, date, label }) => <li key={item.id} className="mb-5"><GroceryRow item={item.id} detail={<>{quantityLabel(item.id, inventory[item.id])} at home<span className="mt-1 block font-semibold">{label}</span>{date && <time className="text-xs" dateTime={date}>{date}</time>}</>} /><ExpiryDateEditor item={item.id} date={date} onSaved={setMessage} /></li>)}</ul> : <EmptyState title="No dates in this view.">Change the filter or add a grocery using the scan simulator.</EmptyState>}
    <p className="text-xs opacity-85">Example dates belong to grocery types, not individual containers. New scans update counts and do not assign or refresh dates.</p>
    <ActionLink to="/premium">Back to Premium</ActionLink>
  </>
}
