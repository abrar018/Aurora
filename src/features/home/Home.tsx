import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Card, PageHeading, Pill } from '../../components/ui'
import { EventRow } from '../../components/EventRow'
import { usePremium } from '../../store/premium'
import { premiumPlan } from '../../data/premium'

export function Home() {
  const { inventory, events } = useDemoStore()
  const name = usePreferences((state) => state.householdName)
  const shoppingCount = usePreferences((state) => state.shoppingList.length)
  const premium = usePremium((state) => state.tier === 'premium')
  const pending = events.filter((event) => event.status === 'pending').length
  const total = Object.values(inventory).reduce((sum, count) => sum + count, 0)
  return <>
    <PageHeading eyebrow={name} title="A little less fridge guesswork.">Your shared inventory, ready when you need it.</PageHeading>
    <section className="my-6 rounded-3xl bg-accent p-6 text-on-accent"><span className="text-sm">At home</span><strong className="my-2 block text-6xl leading-tight">{total}</strong><p className="text-sm">whole items or containers · {Object.values(inventory).filter((count) => count > 0).length} grocery types</p><ActionLink to="/inventory">Open inventory →</ActionLink></section>
    <Card><div className="flex items-center justify-between gap-3"><h2>{pending === 0 ? 'All caught up.' : `${pending} ${pending === 1 ? 'scan needs' : 'scans need'} a second look.`}</h2><Pill>{pending}</Pill></div><p className="text-sm">Uncertain scans stay out of your counts until reviewed.</p><ActionLink to="/review">{pending ? 'Review scans' : 'Open review queue'}</ActionLink></Card>
    <Card><h2>Heading to the grocery store?</h2><p className="text-sm">Check what’s at home before adding another. {shoppingCount} {shoppingCount === 1 ? 'item' : 'items'} on your shopping list.</p><ActionLink to="/shopping" primary>Open shopping mode</ActionLink></Card>
    <div className="mt-7 flex items-center justify-between gap-3"><h2 className="text-lg">Latest activity</h2><ActionLink to="/activity">See all</ActionLink></div>
    <ul>{events.slice(0, 3).map((event) => <li key={event.id}><EventRow event={event} /></li>)}</ul>
    <Card><Pill>{premium ? 'Demo Premium active' : 'Optional Premium'}</Pill><h2 className="mt-4">A little more help at home.</h2><p className="text-sm">Expiry alerts, meal ideas and purchase history. ${premiumPlan.monthlyPriceCAD.toFixed(2)} CAD/month · {premiumPlan.demoLabel}.</p><ActionLink to="/premium">{premium ? 'Open Premium' : 'Explore Premium'}</ActionLink></Card>
    <p className="mt-6 text-xs opacity-85">Demo data only. Processing is designed to stay on the scanner; only item labels would sync. Recognition accuracy remains untested.</p>
  </>
}
