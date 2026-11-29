import { useNavigate, useSearchParams } from 'react-router'
import { premiumFeatures, premiumPlan, getPremiumFeature } from '../../data/premium'
import { usePremium } from '../../store/premium'
import { ActionLink, Card, PageHeading } from '../../components/ui'

export function Upgrade() {
  const [params] = useSearchParams()
  const feature = getPremiumFeature(params.get('feature'))
  const destination = feature ? `/premium/${feature.id}` : '/premium'
  const active = usePremium((state) => state.tier === 'premium')
  const activate = usePremium((state) => state.activateDemo)
  const navigate = useNavigate()
  return <>
    <PageHeading eyebrow="Mock upgrade" title="Make room for Premium.">{premiumPlan.demoLabel}</PageHeading>
    <Card><h2>Optional Premium</h2><p className="text-3xl font-bold">${premiumPlan.monthlyPriceCAD.toFixed(2)} <span className="text-sm font-normal">CAD/month</span></p><ul className="list-disc space-y-2 pl-5 text-sm">{premiumFeatures.map((entry) => <li key={entry.id}>{entry.title}</li>)}</ul><p className="text-sm">Base shared inventory: free.</p></Card>
    <div className="rounded-2xl border-2 border-accent bg-background p-4"><h2 className="text-lg">{premiumPlan.demoLabel}</h2><p className="text-sm">This button only unlocks sample features in this browser. No card details, checkout, billing or real subscription. You can return to the free demo from the Premium page.</p><button className="border-accent bg-accent text-on-accent" onClick={() => { activate(); navigate(destination, { replace: true }) }}>{active ? 'Continue to Premium demo' : 'Unlock Premium demo — no charge'}</button></div>
    <div className="mt-6"><ActionLink to={feature ? `/premium/${feature.id}` : '/premium'}>Back to {feature ? 'feature preview' : 'plans'}</ActionLink></div>
  </>
}
