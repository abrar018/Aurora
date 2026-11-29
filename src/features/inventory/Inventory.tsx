import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { catalogue, categories, findItem } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { GroceryRow } from '../../components/GroceryRow'
import { ActionLink, EmptyState, Group, PageHeading, Segmented } from '../../components/ui'

const stockOptions = [{ value: 'at-home', label: 'At home' }, { value: 'all', label: 'All groceries' }] as const

export function Inventory() {
  const inventory = useDemoStore((state) => state.inventory)
  const [params] = useSearchParams()
  const focused = catalogue.find((item) => item.id === params.get('focus'))?.id
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [stock, setStock] = useState<'at-home' | 'all'>('at-home')
  const items = catalogue.filter((item) => item.name.toLowerCase().includes(search.trim().toLowerCase())
    && (category === 'All' || item.category === category) && (stock === 'all' || inventory[item.id] > 0))
  return <>
    <PageHeading title="Inventory">Counts are whole items or containers. A half-empty carton still counts as one.</PageHeading>
    <div className="grid gap-3">
      <label className="field-label"><span className="sr-only">Search groceries</span><input className="field" type="search" placeholder="Search groceries" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <Segmented label="Show" options={stockOptions} value={stock} onChange={setStock} />
        <label className="field-label"><span className="sr-only">Category</span><select className="field min-h-10 py-2" value={category} onChange={(event) => setCategory(event.target.value)}><option value="All">All types</option>{categories.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
      </div>
    </div>
    <p role="status" className="footnote mt-4 mb-2 px-1">{items.length} {items.length === 1 ? 'result' : 'results'}{pending ? ` · ${pending} pending review, not counted` : ''}</p>
    {items.length ? <Group icons>{items.map((item) => <li key={item.id} data-demo-focus={focused === item.id || undefined} className={focused === item.id ? 'demo-focus' : undefined}>
      <GroceryRow item={item.id} detail={item.category}><span className="shrink-0 text-right"><span key={inventory[item.id]} className="count-tick numeral title-2 block">{inventory[item.id]}</span><span className="footnote block">{findItem(item.id).unit}{inventory[item.id] === 1 ? '' : 's'}</span></span></GroceryRow>
    </li>)}</Group> : <EmptyState title="Nothing here yet." icon="fridge">Try another search or show all groceries. Completed demo passes update this inventory.</EmptyState>}
    <div className="mt-6 grid gap-2"><ActionLink to="/shopping" variant="tinted" block>Check before shopping</ActionLink>{pending > 0 && <ActionLink to="/review" variant="review" block>Review {pending} {pending === 1 ? 'scan' : 'scans'}</ActionLink>}</div>
  </>
}
