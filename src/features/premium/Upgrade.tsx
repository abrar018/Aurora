import { useNavigate, useSearchParams } from 'react-router'
import { premiumFeatures, premiumPlan, getPremiumFeature } from '../../data/premium'
import { usePremium } from '../../store/premium'
import { ActionLink, Badge, IconChip, PageHeading } from '../../components/ui'
import { featureIcons } from './model'
import { PlanPrice } from './PremiumBits'

export function Upgrade() {
  const [params] = useSearchParams()
  const feature = getPremiumFeature(params.get('feature'))
  const destination = feature ? `/premium/${feature.id}` : '/premium'
  const active = usePremium((state) => state.tier === 'premium')
  const activate = usePremium((state) => state.activateDemo)
  const navigate = useNavigate()
  return <>
    <PageHeading title="Upgrade">Mock upgrade · {premiumPlan.demoLabel}</PageHeading>
    <div className="group">
      <div className="p-4"><h2 className="headline">Optional Premium</h2><PlanPrice /><p className="footnote">Base shared inventory: free.</p></div>
      <ul className="rows rows-icon border-t border-separator">{premiumFeatures.map((entry) => <li key={entry.id} className="cell"><IconChip icon={featureIcons[entry.id]} tone="tint" size={30} /><span>{entry.title}</span></li>)}</ul>
    </div>
    <div className="group mt-4 p-4 outline-2 -outline-offset-2 outline-separator">
      <Badge icon="info">{premiumPlan.demoLabel}</Badge>
      <p className="subhead mt-3 text-label-2">This button only unlocks sample features in this browser. No card details, checkout, billing or real subscription. You can return to the free demo from the Premium page.</p>
      <button className="btn btn-primary btn-block mt-4" onClick={() => { activate(); navigate(destination, { replace: true }) }}>{active ? 'Continue to Premium demo' : 'Unlock Premium demo — no charge'}</button>
    </div>
    <div className="mt-4"><ActionLink to={destination} variant="plain" block>Back to {feature ? 'feature preview' : 'plans'}</ActionLink></div>
  </>
}
