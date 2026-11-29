import { useState } from 'react'
import { findItem } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Card, EmptyState, PageHeading, Pill } from '../../components/ui'
import { mealMatches } from './model'

export function Meals() {
  const inventory = useDemoStore((state) => state.inventory)
  const addToShopping = usePreferences((state) => state.addToShopping)
  const list = usePreferences((state) => state.shoppingList)
  const [onlyStocked, setOnlyStocked] = useState(false)
  const [message, setMessage] = useState('')
  const ideas = mealMatches(inventory).filter((meal) => !onlyStocked || meal.missing.length === 0)
  return <>
    <PageHeading eyebrow="Premium demo · meal ideas" title="Start with what’s at home.">Sample ideas matched to the grocery types in your current inventory.</PageHeading>
    <p className="text-sm opacity-85">These are example ideas, not generated recipes. Recorded counts do not tell us freshness or the quantity left inside a container.</p>
    <label className="my-5 flex items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0" checked={onlyStocked} onChange={(event) => setOnlyStocked(event.target.checked)} /><span>Only ideas with every listed grocery type at home</span></label>
    <p role="status" className="text-sm font-semibold">{message}</p>
    {ideas.length ? ideas.map((meal) => <Card key={meal.id}><Pill>{meal.available.length} of {meal.ingredients.length} grocery types at home</Pill><h2 className="mt-4">{meal.title}</h2><ul className="my-4 space-y-3 text-sm">{meal.ingredients.map((id) => <li key={id} className="flex items-center justify-between gap-3"><span>{findItem(id).name}</span><span className="text-xs font-semibold">{inventory[id] > 0 ? 'At home' : list.includes(id) ? 'On shopping list' : 'Missing'}</span></li>)}</ul>
      <details><summary className="cursor-pointer text-sm font-bold">View sample preparation</summary><ol className="my-3 list-decimal space-y-3 pl-5 text-sm">{meal.steps.map((step) => <li key={step}>{step}</li>)}</ol></details>
      {meal.missing.length > 0 && <button className="mt-3" disabled={meal.missing.every((id) => list.includes(id))} onClick={() => { meal.missing.forEach(addToShopping); setMessage(`Missing groceries for ${meal.title} added to your shopping list. Inventory unchanged.`) }}>{meal.missing.every((id) => list.includes(id)) ? 'Missing groceries are listed' : 'Add missing groceries to list'}</button>}
    </Card>) : <EmptyState title="No matching meal ideas yet.">Show all ideas to see which groceries are missing.</EmptyState>}
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/shopping">Open shopping list</ActionLink><ActionLink to="/premium">Back to Premium</ActionLink></div>
  </>
}
