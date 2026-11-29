import { premiumPlan } from '../../data/premium'

export function PlanPrice() {
  return <p className="flex items-baseline gap-1.5"><span className="numeral text-[40px] leading-[46px] font-bold">${premiumPlan.monthlyPriceCAD.toFixed(2)}</span><span className="subhead text-label-2">CAD/month</span></p>
}
