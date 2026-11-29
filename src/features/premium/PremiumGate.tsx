import { Outlet, useLocation } from 'react-router'
import { usePremium } from '../../store/premium'
import { getPremiumFeature, premiumPlan } from '../../data/premium'
import { ActionLink, Card, PageHeading, Pill } from '../../components/ui'

export function PremiumGate() {
  const tier = usePremium((state) => state.tier)
  const location = useLocation()
  const feature = getPremiumFeature(location.pathname.split('/').at(-1))
  if (tier === 'premium') return <Outlet />
  return <>
    <PageHeading eyebrow="Premium preview · locked" title={feature?.title ?? 'Premium features'}>{feature?.description}</PageHeading>
    <Card><Pill>Locked preview</Pill><h2 className="mt-4">{feature?.preview}</h2><p className="text-sm">Unlock the optional Premium demo to explore this feature. Your base shared inventory stays free.</p><p className="font-bold">${premiumPlan.monthlyPriceCAD.toFixed(2)} CAD/month</p><p className="text-sm font-bold">{premiumPlan.demoLabel}</p><p className="text-xs opacity-85">No real subscription, payment details or charges.</p><ActionLink primary to={`/premium/upgrade${feature ? `?feature=${feature.id}` : ''}`}>Preview Premium upgrade</ActionLink></Card>
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/premium">See all Premium features</ActionLink><ActionLink to="/inventory">Keep using free inventory</ActionLink></div>
  </>
}
