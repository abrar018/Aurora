import { useState } from 'react'
import { findItem } from '../../data/catalogue'
import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Badge, EmptyState, GroceryIcon, Note, PageHeading, SwitchRow } from '../../components/ui'
import { Icon } from '../../components/Icon'
import { mealMatches } from './model'

export function Meals() {
  const inventory = useDemoStore((state) => state.inventory)
  const addToShopping = usePreferences((state) => state.addToShopping)
  const list = usePreferences((state) => state.shoppingList)
  const [onlyStocked, setOnlyStocked] = useState(false)
  const [message, setMessage] = useState('')
  const ideas = mealMatches(inventory).filter((meal) => !onlyStocked || meal.missing.length === 0)
  return <>
    <PageHeading title="Meal ideas">Premium demo. Sample ideas matched to the grocery types in your current inventory.</PageHeading>
    <div className="group"><SwitchRow checked={onlyStocked} onChange={setOnlyStocked}>Only ideas with every grocery at home</SwitchRow></div>
    <p className="group-note">These are example ideas, not generated recipes. Recorded counts do not tell us freshness or the quantity left inside a container.</p>
    <p role="status" className={message ? 'subhead mt-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'}>{message && <><Icon name="check" size={18} />{message}</>}</p>
    <div className="mt-4 grid gap-3">{ideas.length ? ideas.map((meal) => {
      const listed = meal.missing.every((id) => list.includes(id))
      return <article key={meal.id} className="group">
        <div className="p-4 pb-2"><Badge tone={meal.missing.length ? 'neutral' : 'tint'}>{meal.available.length} of {meal.ingredients.length} grocery types at home</Badge><h2 className="title-3 mt-2">{meal.title}</h2></div>
        <ul className="rows rows-icon">{meal.ingredients.map((id) => <li key={id} className="cell min-h-12 py-2"><GroceryIcon item={id} size={32} /><span className="flex-1">{findItem(id).name}</span><span className={`footnote font-semibold ${inventory[id] > 0 ? 'text-tint-text' : list.includes(id) ? 'text-link' : 'text-review'}`}>{inventory[id] > 0 ? 'At home' : list.includes(id) ? 'On shopping list' : 'Missing'}</span></li>)}</ul>
        <details className="border-t border-separator"><summary className="cell min-h-11 cursor-pointer list-none font-semibold text-link [&::-webkit-details-marker]:hidden">View sample preparation</summary><ol className="subhead list-decimal space-y-2 pr-4 pb-4 pl-9 text-label-2">{meal.steps.map((step) => <li key={step}>{step}</li>)}</ol></details>
        {meal.missing.length > 0 && <div className="p-4 pt-1"><button className="btn btn-tinted btn-block" disabled={listed} onClick={() => { meal.missing.forEach(addToShopping); setMessage(`Missing groceries for ${meal.title} added to your shopping list. Inventory unchanged.`) }}>{listed ? 'Missing groceries are listed' : <><Icon name="plus" size={18} />Add missing groceries to list</>}</button></div>}
      </article>
    }) : <EmptyState title="No matching meal ideas yet." icon="meal">Show all ideas to see which groceries are missing.</EmptyState>}</div>
    <Note>Ideas are fictional samples for the demo.</Note>
    <div className="mt-4 grid grid-cols-2 gap-2"><ActionLink to="/shopping">Shopping list</ActionLink><ActionLink to="/premium">Premium</ActionLink></div>
  </>
}
