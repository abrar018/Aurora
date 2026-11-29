import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { catalogue, categories, quantityLabel } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { GroceryRow } from '../../components/GroceryRow'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'

export function Inventory() {
  const inventory = useDemoStore((state) => state.inventory)
  const [params] = useSearchParams()
  const focused = catalogue.find((item) => item.id === params.get('focus'))?.id
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [stock, setStock] = useState('at-home')
  const items = catalogue.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase())
    && (category === 'All' || item.category === category) && (stock === 'all' || inventory[item.id] > 0))
  return <>
    <PageHeading eyebrow="Shared inventory" title="What’s at home?">Counts are whole items or containers. A half-empty carton still counts as one.</PageHeading>
    <details open={!focused}><summary className="cursor-pointer text-sm font-bold">Search and filter groceries</summary>
    <label>Search groceries<input type="search" placeholder="Try milk or spinach" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
    <div className="my-4 grid grid-cols-2 gap-3"><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{categories.map((entry) => <option key={entry}>{entry}</option>)}</select></label><label>Show<select value={stock} onChange={(event) => setStock(event.target.value)}><option value="at-home">At home</option><option value="all">All groceries</option></select></label></div>
    </details>
    <p role="status" className="text-xs opacity-85">{items.length} {items.length === 1 ? 'result' : 'results'}{pending ? ` · ${pending} pending review, not counted` : ''}</p>
    {items.length ? <ul>{items.map((item) => <li key={item.id} data-demo-focus={focused === item.id || undefined} className={focused === item.id ? 'my-3 rounded-xl bg-background px-3 ring-2 ring-accent' : undefined}><GroceryRow item={item.id} detail={item.category}><span className="shrink-0 rounded-xl bg-background px-3 py-2 text-xs font-bold">{quantityLabel(item.id, inventory[item.id])}</span></GroceryRow></li>)}</ul> : <EmptyState title="Nothing here yet.">Try another search or show all groceries. Completed demo passes update this inventory.</EmptyState>}
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/shopping">Check before shopping</ActionLink>{pending > 0 && <ActionLink to="/review">Review {pending} {pending === 1 ? 'scan' : 'scans'}</ActionLink>}</div>
  </>
}
