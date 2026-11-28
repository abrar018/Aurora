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
      <p className="eyebrow">{household.name} / {household.city}</p>
      <h1>{screen === 'Home' ? 'A little less fridge guesswork.' : screen}</h1>
      <p className="muted">Foundation preview · fictional household data</p>
      {screen === 'Home' && <>
        <section className="summary-card"><span>At home</span><strong>{Object.values(inventory).reduce((sum, count) => sum + count, 0)}</strong><p>whole items or containers</p><Link to="/inventory">See your inventory →</Link></section>
        <section className="card"><h2>{pending} scans awaiting review</h2><p>Uncertain scans stay out of the inventory until confirmed. Review controls are available in the simulator.</p><Link to="/activity">View activity →</Link></section>
        <p className="privacy-note">Designed for on-device processing. Only item labels would sync; images never leave the scanner. This demo uses no cameras or uploads.</p>
      </>}
      {screen === 'Inventory' && <ul className="item-list">{catalogue.map((item) => <li key={item.id}><div><strong>{item.name}</strong><span>{item.category} · {item.unit}</span></div><span className="quantity" aria-label={`${inventory[item.id]} ${item.unit}${inventory[item.id] === 1 ? '' : 's'}`}>{inventory[item.id]}</span></li>)}</ul>}
      {screen === 'Activity' && <ul className="item-list">{events.map((event) => <li key={event.id}><div><strong>{event.direction === 'add' ? 'In' : 'Out'} · {findItem(event.item).name}</strong><span>{household.members.find((member) => member.id === event.member)?.name} · {event.status === 'pending' ? 'Needs review' : event.status === 'dismissed' ? 'Dismissed' : 'Recorded'}</span><time dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</time></div></li>)}</ul>}
      {screen === 'Household' && <><section className="card"><h2>{household.name}</h2><p>Shared base inventory · free</p><ul className="item-list">{household.members.map((member) => <li key={member.id}><div><strong>{member.name}</strong><span>{member.role}</span></div></li>)}</ul></section><p className="muted">Household management and setup arrive in Phase 2.</p></>}
    </>
  )
}
