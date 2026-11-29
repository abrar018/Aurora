import { Link } from 'react-router'
import { useDemoStore } from '../../store/demo'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Group, IconChip, Note, PageHeading, RowLink, Section } from '../../components/ui'
import { EventRow } from '../../components/EventRow'
import { usePremium } from '../../store/premium'
import { premiumPlan } from '../../data/premium'
import type { IconName } from '../../components/Icon'

type TileProps = { to: string; icon: IconName; tone: 'tint' | 'review' | 'link' | 'neutral'; count: number; label: string; detail: string }

function Tile({ to, icon, tone, count, label, detail }: TileProps) {
  return <Link to={to} className="group flex min-w-0 flex-col gap-2 p-3 transition-colors hover:bg-surface-2" aria-label={`${label}: ${count} ${detail}`}>
    <span className="flex items-start justify-between gap-2"><IconChip icon={icon} tone={tone} size={34} /><span key={count} className={`count-tick numeral text-[30px] leading-[34px] font-bold ${tone === 'review' && count > 0 ? 'text-review' : ''}`}>{count}</span></span>
    <span className="min-w-0"><span className="headline block text-label-2">{label}</span><span className="footnote block truncate">{detail}</span></span>
  </Link>
}

export function Home() {
  const { inventory, events } = useDemoStore()
  const name = usePreferences((state) => state.householdName)
  const shoppingCount = usePreferences((state) => state.shoppingList.length)
  const premium = usePremium((state) => state.tier === 'premium')
  const pending = events.filter((event) => event.status === 'pending').length
  const total = Object.values(inventory).reduce((sum, count) => sum + count, 0)
  const types = Object.values(inventory).filter((count) => count > 0).length
  return <>
    <PageHeading title={name}>Shared fridge inventory</PageHeading>
    <div className="grid grid-cols-2 gap-3">
      <Tile to="/inventory" icon="fridge" tone="tint" count={total} label="At home" detail={`items · ${types} groceries`} />
      <Tile to="/review" icon="review" tone="review" count={pending} label="Needs review" detail={pending ? 'not counted yet' : 'all caught up'} />
      <Tile to="/shopping" icon="cart" tone="link" count={shoppingCount} label="Shopping list" detail="check before buying" />
      <Tile to="/activity" icon="activity" tone="neutral" count={events.length} label="Activity" detail="doorway passes" />
    </div>
    <Section title="Latest activity" action={<ActionLink to="/activity" variant="plain" small>See all</ActionLink>}>
      <Group><>{events.slice(0, 3).map((event) => <li key={event.id}><EventRow event={event} /></li>)}</></Group>
    </Section>
    <Section title="Premium">
      <Group><li><RowLink to="/premium" icon="star" tone="review" title={premium ? 'Demo Premium active' : 'A little more help at home'} detail={`Expiry alerts, meal ideas and purchase history · $${premiumPlan.monthlyPriceCAD.toFixed(2)} CAD/month · ${premiumPlan.demoLabel}`} /></li></Group>
    </Section>
    <Note icon="shield">Demo data only. Processing is designed to stay on the scanner; only item labels would sync. Recognition accuracy remains untested.</Note>
  </>
}
