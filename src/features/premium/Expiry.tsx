import { useState } from 'react'
import { useDemoStore } from '../../store/demo'
import { usePremium } from '../../store/premium'
import { quantityLabel } from '../../data/catalogue'
import { ActionLink, EmptyState, Group, Note, PageHeading, Segmented, SwitchRow } from '../../components/ui'
import { GroceryRow } from '../../components/GroceryRow'
import { Icon } from '../../components/Icon'
import { expiryEntries } from './model'
import { ExpiryDateEditor } from './ExpiryDateEditor'
import { useToday } from './useToday'

const filters = [{ value: 'all', label: 'All' }, { value: 'due', label: 'Due' }, { value: 'undated', label: 'No date' }] as const

export function Expiry() {
  const inventory = useDemoStore((state) => state.inventory)
  const { dates, alertsEnabled, setAlertsEnabled } = usePremium()
  const today = useToday()
  const [filter, setFilter] = useState<'all' | 'due' | 'undated'>('all')
  const [message, setMessage] = useState('')
  const entries = expiryEntries(inventory, dates, today)
  const due = entries.filter((entry) => entry.days !== null && entry.days <= 0)
  const visible = entries.filter((entry) => filter === 'all' || (filter === 'due' ? entry.days !== null && entry.days <= 0 : entry.date === null))
  return <>
    <PageHeading title="Expiry alerts">Premium demo. Example date reminders for groceries currently at home.</PageHeading>
    <div className="group">
      <SwitchRow checked={alertsEnabled} onChange={(checked) => { setAlertsEnabled(checked); setMessage(checked ? 'In-app sample reminders enabled.' : 'In-app sample reminders paused. Dates stay saved.') }} detail="Reminders appear here only; no push notification is sent.">Show in-app sample reminders</SwitchRow>
    </div>
    <p className="group-note">These fictional dates are supplied for the demo and can be edited. The scanner does not detect freshness or read package dates.</p>
    <div className="mt-4 flex items-start gap-3 rounded-[12px] bg-[color-mix(in_srgb,var(--review)_14%,var(--surface))] p-4" role="status"><span className="text-review"><Icon name="calendar" size={22} /></span><div><strong className="headline">{alertsEnabled ? `${due.length} ${due.length === 1 ? 'sample date to' : 'sample dates to'} check today` : 'In-app reminders paused'}</strong><p className="footnote mt-0.5">{alertsEnabled ? 'Includes dates that are today or have passed. This is not a freshness assessment.' : 'You can still view and edit the saved example dates below.'}</p></div></div>
    <div className="mt-4"><Segmented label="Show dates" options={filters} value={filter} onChange={setFilter} /></div>
    <p role="status" className={message ? 'subhead mt-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'}>{message && <><Icon name="check" size={18} />{message}</>}</p>
    <div className="mt-4">{visible.length ? <Group icons>{visible.map(({ item, date, label }) => <li key={item.id}><GroceryRow item={item.id} detail={<>{quantityLabel(item.id, inventory[item.id])} at home<span className="mt-0.5 block font-semibold text-label">{label}</span>{date && <time className="block" dateTime={date}>{date}</time>}</>} /><div className="px-4 pb-3 pl-16"><ExpiryDateEditor item={item.id} date={date} onSaved={setMessage} /></div></li>)}</Group> : <EmptyState title="No dates in this view." icon="calendar">Change the filter or add a grocery using the scan simulator.</EmptyState>}</div>
    <Note>Example dates belong to grocery types, not individual containers. New scans update counts and do not assign or refresh dates.</Note>
    <div className="mt-4"><ActionLink to="/premium" variant="plain" block>Back to Premium</ActionLink></div>
  </>
}
