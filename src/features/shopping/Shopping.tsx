import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { catalogue, findItem, quantityLabel, type ItemId } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { GroceryRow } from '../../components/GroceryRow'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'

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
    <PageHeading eyebrow="Shopping mode" title="Do we have…?">A quick check before you buy another.</PageHeading>
    <label>Check a grocery<input type="search" placeholder="Try milk" value={query} onChange={(event) => { setQuery(event.target.value); setDuplicate(null) }} /></label>
    <p role="status" className="text-sm font-semibold">{message}</p>
    {duplicate && <section data-demo-focus={params.get('duplicate') === duplicate || undefined} role="alert" className="my-4 rounded-2xl border-2 border-accent bg-background p-4"><h2 className="text-lg">{inventory[duplicate] > 0 ? 'Already at home.' : 'Stock has changed.'}</h2><p className="text-sm">{findItem(duplicate).name}: {quantityLabel(duplicate, inventory[duplicate])} in your inventory.</p><div className="grid gap-2"><button className="border-accent bg-accent text-on-accent" onClick={() => { setMessage(`Skipped another ${findItem(duplicate).name.toLowerCase()}. Shopping list unchanged.`); setDuplicate(null) }}>Skip duplicate</button><button onClick={() => { add(duplicate); setMessage(`${findItem(duplicate).name} added anyway.`); setDuplicate(null) }}>Add to list anyway</button></div></section>}
    {pending > 0 && <p className="text-xs">{pending} {pending === 1 ? 'scan is' : 'scans are'} still unconfirmed. <ActionLink to="/review">Review before shopping</ActionLink></p>}
    {results.length ? <ul>{results.map((item) => <li key={item.id}><GroceryRow item={item.id} detail={inventory[item.id] > 0 ? `${quantityLabel(item.id, inventory[item.id])} at home · already stocked` : 'None recorded at home'}><button className="w-auto shrink-0 px-3 text-xs" disabled={list.includes(item.id)} aria-label={`Add ${item.name} to shopping list`} onClick={() => addItem(item.id)}>{list.includes(item.id) ? 'Listed' : 'Add'}</button></GroceryRow></li>)}</ul> : <EmptyState title="No catalogue match.">Try another grocery name. This demo searches its sample catalogue only.</EmptyState>}
    <h2 className="mt-8 text-xl">Your shopping list ({list.length})</h2>
    {list.length ? <ul>{list.map((id) => <li key={id}><GroceryRow item={id} detail={inventory[id] > 0 ? `Already at home: ${quantityLabel(id, inventory[id])}. You may not need another.` : 'None recorded at home'}><button className="w-auto shrink-0 px-3 text-xs" aria-label={`Remove ${findItem(id).name} from shopping list`} onClick={() => { remove(id); setMessage(`${findItem(id).name} removed from the shopping list.`) }}>Remove</button></GroceryRow></li>)}</ul> : <EmptyState title="A clean shopping list.">Add what you need after checking your inventory.</EmptyState>}
    <p className="text-xs opacity-85">The list is stored in this browser. Adding to the list does not change fridge counts; completed simulator passes do.</p>
  </>
}
