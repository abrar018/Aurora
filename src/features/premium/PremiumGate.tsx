import { Outlet, useLocation } from 'react-router'
import { usePremium } from '../../store/premium'
import { getPremiumFeature, premiumPlan } from '../../data/premium'
import { ActionLink, Badge, IconChip, PageHeading } from '../../components/ui'
import { featureIcons } from './model'
import { PlanPrice } from './PremiumBits'

export function PremiumGate() {
  const tier = usePremium((state) => state.tier)
  const location = useLocation()
  const feature = getPremiumFeature(location.pathname.split('/').at(-1))
  if (tier === 'premium') return <Outlet />
  return <>
    <PageHeading title={feature?.title ?? 'Premium features'}>{feature?.description}</PageHeading>
    <div className="group flex flex-col items-center p-6 text-center">
      <IconChip icon={feature ? featureIcons[feature.id] : 'star'} tone="neutral" size={56} />
      <h2 className="title-2 mt-3">Included with Premium</h2>
      <div className="mt-3"><Badge icon="lock">Locked preview</Badge></div>
      <p className="subhead mt-2 text-label-2">Unlock the optional Premium demo to explore this feature. Your base shared inventory stays free.</p>
      <div className="mt-4"><PlanPrice /></div>
      <p className="footnote font-semibold">{premiumPlan.demoLabel} · no real subscription, payment details or charges</p>
      <div className="mt-5 w-full"><ActionLink variant="primary" block to={`/premium/upgrade${feature ? `?feature=${feature.id}` : ''}`}>Preview Premium upgrade</ActionLink></div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-2"><ActionLink to="/premium">All features</ActionLink><ActionLink to="/inventory">Free inventory</ActionLink></div>
  </>
}
