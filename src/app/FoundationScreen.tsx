import { Link } from 'react-router'
import { catalogue, findItem } from '../data/catalogue'
import { household } from '../data/household'
import { useDemoStore } from '../store/demo'

export function FoundationScreen({ screen }: { screen: 'Home' | 'Inventory' | 'Activity' | 'Household' }) {
  const inventory = useDemoStore((state) => state.inventory)
  const events = useDemoStore((state) => state.events)
  const pending = events.filter((event) => event.status === 'pending').length
  return (
    <>
      <p className="text-[11px] font-[750] tracking-[1.4px] text-accent uppercase">{household.name} / {household.city}</p>
      <h1>{screen === 'Home' ? 'A little less fridge guesswork.' : screen}</h1>
      <p className="text-sm opacity-85">Foundation preview · fictional household data</p>
      {screen === 'Home' && <>
        <section className="mt-7 mb-4 rounded-[22px] bg-accent p-6 text-on-accent [&>strong]:block [&>strong]:text-[64px] [&>strong]:leading-[1.2] [&_p]:mt-0"><span>At home</span><strong>{Object.values(inventory).reduce((sum, count) => sum + count, 0)}</strong><p>whole items or containers</p><Link to="/inventory">See your inventory →</Link></section>
        <section className="my-4 rounded-[18px] border border-border p-[18px] [&_h2]:text-[19px]"><h2>{pending} {pending === 1 ? 'scan' : 'scans'} awaiting review</h2><p>Uncertain scans stay out of the inventory until confirmed. Review controls are available in the simulator.</p><Link to="/activity">View activity →</Link></section>
        <p className="mt-6 text-sm opacity-85">Designed for on-device processing. Only item labels would sync; images never leave the scanner. This demo uses no cameras or uploads.</p>
      </>}
      {screen === 'Inventory' && <ul className="my-6 list-none p-0 [&_li]:flex [&_li]:items-center [&_li]:justify-between [&_li]:gap-3 [&_li]:border-b [&_li]:border-border [&_li]:py-4 [&_div>span]:mt-1 [&_div>span]:block [&_div>span]:text-[13px]">{catalogue.map((item) => <li key={item.id}><div><strong>{item.name}</strong><span>{item.category} · {item.unit}</span></div><span className="rounded-xl border border-border px-3.5 py-2 font-bold" aria-label={`${inventory[item.id]} ${item.unit}${inventory[item.id] === 1 ? '' : 's'}`}>{inventory[item.id]}</span></li>)}</ul>}
      {screen === 'Activity' && <ul className="my-6 list-none p-0 [&_li]:flex [&_li]:items-center [&_li]:justify-between [&_li]:gap-3 [&_li]:border-b [&_li]:border-border [&_li]:py-4 [&_div>span]:mt-1 [&_div>span]:block [&_div>span]:text-[13px]">{events.map((event) => <li key={event.id}><div><strong>{event.direction === 'add' ? 'In' : 'Out'} · {findItem(event.item).name}</strong><span>{household.members.find((member) => member.id === event.member)?.name} · {event.status === 'pending' ? 'Needs review' : event.status === 'dismissed' ? 'Dismissed' : 'Recorded'}</span><time dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></div></li>)}</ul>}
      {screen === 'Household' && <><section className="my-4 rounded-[18px] border border-border p-[18px] [&_h2]:text-[19px]"><h2>{household.name}</h2><p>Shared base inventory · free</p><ul className="my-6 list-none p-0 [&_li]:flex [&_li]:items-center [&_li]:justify-between [&_li]:gap-3 [&_li]:border-b [&_li]:border-border [&_li]:py-4 [&_div>span]:mt-1 [&_div>span]:block [&_div>span]:text-[13px]">{household.members.map((member) => <li key={member.id}><div><strong>{member.name}</strong><span>{member.role}</span></div></li>)}</ul></section><p className="text-sm opacity-85">Household management and setup arrive in Phase 2.</p></>}
    </>
  )
}
