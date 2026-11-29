import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { catalogue, findItem, quantityLabel, type ItemId } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { GroceryRow } from '../../components/GroceryRow'
import { ActionLink, Badge, EmptyState, Group, Note, PageHeading, Section } from '../../components/ui'
import { Icon } from '../../components/Icon'

export function Shopping() {
  const inventory = useDemoStore((state) => state.inventory)
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  const list = usePreferences((state) => state.shoppingList)
  const add = usePreferences((state) => state.addToShopping)
  const remove = usePreferences((state) => state.removeFromShopping)
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('search') ?? '')
  const [duplicate, setDuplicate] = useState<ItemId | null>(() => catalogue.find((item) => item.id === params.get('duplicate') && inventory[item.id] > 0)?.id ?? null)
  const [message, setMessage] = useState('')
  const results = catalogue.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()))
  function addItem(item: ItemId) {
    if (inventory[item] > 0) { setDuplicate(item); setMessage(''); return }
    add(item); setMessage(`${findItem(item).name} added to your shopping list.`)
  }
  return <>
    <PageHeading title="Shopping">Check what’s already at home before you buy another.</PageHeading>
    <label className="field-label"><span className="sr-only">Check a grocery</span><input className="field" type="search" placeholder="Check a grocery, like milk" value={query} onChange={(event) => { setQuery(event.target.value); setDuplicate(null) }} /></label>
    <p role="status" className={message ? 'subhead mt-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'}>{message && <><Icon name="check" size={18} />{message}</>}</p>
    {duplicate && <section data-demo-focus={params.get('duplicate') === duplicate || undefined} role="alert" className="demo-focus mt-4 p-4">
      <div className="flex items-center gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-on-tint"><Icon name="check" size={26} /></span><div className="min-w-0"><h2 className="title-2">{inventory[duplicate] > 0 ? 'Already at home.' : 'Stock has changed.'}</h2><p className="subhead mt-0.5 text-label-2">{findItem(duplicate).name}: {quantityLabel(duplicate, inventory[duplicate])} in your inventory.</p></div></div>
      <div className="mt-4 grid gap-2"><button className="btn btn-primary btn-block" onClick={() => { setMessage(`Skipped another ${findItem(duplicate).name.toLowerCase()}. Shopping list unchanged.`); setDuplicate(null) }}>Skip duplicate</button><button className="btn btn-block" onClick={() => { add(duplicate); setMessage(`${findItem(duplicate).name} added anyway.`); setDuplicate(null) }}>Add to list anyway</button></div>
    </section>}
    {pending > 0 && <div className="mt-4 flex items-center justify-between gap-3 rounded-[12px] bg-[color-mix(in_srgb,var(--review)_14%,var(--surface))] px-4 py-3"><p className="subhead flex items-center gap-2"><span className="text-review"><Icon name="review" size={20} /></span>{pending} {pending === 1 ? 'scan is' : 'scans are'} still unconfirmed.</p><ActionLink to="/review" variant="review" small>Review</ActionLink></div>}
    <Section title="Groceries">
      {results.length ? <Group icons>{results.map((item) => <li key={item.id}><GroceryRow item={item.id} detail={inventory[item.id] > 0 ? <span className="text-tint-text">{quantityLabel(item.id, inventory[item.id])} at home · already stocked</span> : 'None recorded at home'}>
        {list.includes(item.id) ? <Badge tone="tint" icon="check">Listed</Badge> : <button className="btn btn-sm btn-tinted shrink-0" aria-label={`Add ${item.name} to shopping list`} onClick={() => addItem(item.id)}><Icon name="plus" size={18} />Add</button>}
      </GroceryRow></li>)}</Group> : <EmptyState title="No catalogue match." icon="search">Try another grocery name. This demo searches its sample catalogue only.</EmptyState>}
    </Section>
    <Section title={`Shopping list (${list.length})`}>
      {list.length ? <Group icons>{list.map((id) => <li key={id}><GroceryRow item={id} detail={inventory[id] > 0 ? `Already at home: ${quantityLabel(id, inventory[id])}. You may not need another.` : 'None recorded at home'}><button className="btn btn-sm btn-destructive shrink-0" aria-label={`Remove ${findItem(id).name} from shopping list`} onClick={() => { remove(id); setMessage(`${findItem(id).name} removed from the shopping list.`) }}>Remove</button></GroceryRow></li>)}</Group> : <EmptyState title="A clean shopping list." icon="cart">Add what you need after checking your inventory.</EmptyState>}
    </Section>
    <Note>The list is stored in this browser. Adding to the list does not change fridge counts; completed simulator passes do.</Note>
  </>
}
