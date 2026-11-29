import { useState } from 'react'
import { usePremium } from '../../store/premium'
import { premiumFeatures, premiumPlan } from '../../data/premium'
import { ActionLink, Card, PageHeading, Pill } from '../../components/ui'

export function Premium() {
  const tier = usePremium((state) => state.tier)
  const returnToFree = usePremium((state) => state.returnToFree)
  const [message, setMessage] = useState('')
  const active = tier === 'premium'
  return <>
    <PageHeading eyebrow="Optional Premium" title="A little help beyond the list.">Expiry alerts, meal ideas and purchase history, together in one optional plan.</PageHeading>
    <Card><Pill>{active ? 'Demo Premium active' : 'Free inventory plan'}</Pill><p className="text-3xl font-bold">${premiumPlan.monthlyPriceCAD.toFixed(2)} <span className="text-sm font-normal">CAD/month</span></p><p className="text-sm font-bold">{premiumPlan.demoLabel}</p><p className="text-sm">The base shared inventory is free. This preview collects no payment details and starts no real subscription.</p>{active ? <button onClick={() => { returnToFree(); setMessage('Returned to the free demo. Premium previews are locked; inventory and saved demo choices are unchanged.') }}>Return to free demo</button> : <ActionLink to="/premium/upgrade" primary>Preview Premium upgrade</ActionLink>}</Card>
    <p role="status" className="text-sm font-semibold">{message}</p>
    {premiumFeatures.map((feature) => <Card key={feature.id}><div className="mb-3"><Pill>{active ? 'Included in demo' : 'Locked preview'}</Pill></div><h2>{feature.title}</h2><p className="text-sm">{feature.description}</p><ActionLink to={`/premium/${feature.id}`}>{active ? 'Open' : 'Preview'} {feature.title.toLowerCase()} →</ActionLink></Card>)}
    <p className="text-xs opacity-85">Sample dates do not detect freshness. Purchase records are fictional and are separate from fridge movements.</p>
  </>
}
