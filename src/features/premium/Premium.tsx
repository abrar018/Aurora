import { useState } from 'react'
import { usePremium } from '../../store/premium'
import { premiumFeatures, premiumPlan } from '../../data/premium'
import { ActionLink, Badge, Group, Note, PageHeading, RowLink, Section } from '../../components/ui'
import { Icon } from '../../components/Icon'
import { featureIcons } from './model'
import { PlanPrice } from './PremiumBits'

export function Premium() {
  const tier = usePremium((state) => state.tier)
  const returnToFree = usePremium((state) => state.returnToFree)
  const [message, setMessage] = useState('')
  const active = tier === 'premium'
  return <>
    <PageHeading title="Premium">A little help beyond the list: expiry alerts, meal ideas and purchase history, in one optional plan.</PageHeading>
    <div className="group p-4">
      <div className="flex items-center justify-between gap-3"><Badge tone={active ? 'tint' : 'neutral'} icon={active ? 'check' : undefined}>{active ? 'Demo Premium active' : 'Free inventory plan'}</Badge><Badge tone="review">{premiumPlan.demoLabel}</Badge></div>
      <div className="mt-3"><PlanPrice /></div>
      <p className="subhead mt-1 text-label-2">The base shared inventory is free. This preview collects no payment details and starts no real subscription.</p>
      <div className="mt-4">{active ? <button className="btn btn-block" onClick={() => { returnToFree(); setMessage('Returned to the free demo. Premium previews are locked; inventory and saved demo choices are unchanged.') }}>Return to free demo</button> : <ActionLink to="/premium/upgrade" variant="primary" block>Preview Premium upgrade</ActionLink>}</div>
    </div>
    <p role="status" className={message ? 'subhead mt-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'}>{message && <><Icon name="check" size={18} />{message}</>}</p>
    <Section title="Features">
      <Group icons>{premiumFeatures.map((feature) => <li key={feature.id}><RowLink to={`/premium/${feature.id}`} icon={featureIcons[feature.id]} tone={active ? 'tint' : 'neutral'} title={feature.title} detail={feature.description} trailing={active ? undefined : <Icon name="lock" size={18} />} /></li>)}</Group>
      <p className="group-note">{active ? 'Included in the demo.' : 'Locked previews. Open one to see what it would do.'}</p>
    </Section>
    <Note>Sample dates do not detect freshness. Purchase records are fictional and are separate from fridge movements.</Note>
  </>
}
