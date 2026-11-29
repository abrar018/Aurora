import { useState } from 'react'
import { useNavigate } from 'react-router'
import { household } from '../../data/household'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Card, PageHeading, Pill } from '../../components/ui'
import { usePremium } from '../../store/premium'
import { premiumPlan } from '../../data/premium'

export function Household() {
  const { householdName, activeMember, setup, renameHousehold, selectMember, revokeConsent } = usePreferences()
  const [name, setName] = useState(householdName)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const premium = usePremium((state) => state.tier === 'premium')
  return <>
    <PageHeading eyebrow="Shared household" title={householdName}>{household.city} · fictional demo household</PageHeading>
    <Card><h2>One fridge, a shared view.</h2><p className="text-sm">The base shared inventory is free. These profiles demonstrate household coordination locally; no accounts or invitations are sent.</p><ul>{household.members.map((member) => <li className="flex items-center justify-between gap-3 border-b border-border py-4" key={member.id}><div><strong>{member.name}</strong><p className="my-1 text-xs opacity-85">{member.role}</p></div><button className="w-auto shrink-0 text-xs" aria-pressed={activeMember === member.id} onClick={() => { selectMember(member.id); setMessage(`Now using ${member.name} in the demo simulator.`) }}>{activeMember === member.id ? 'Using profile' : `Use ${member.name}`}</button></li>)}</ul></Card>
    <form onSubmit={(event) => { event.preventDefault(); try { renameHousehold(name); setMessage('Household name saved in this browser.') } catch (problem) { setMessage(problem instanceof Error ? problem.message : 'Unable to save name.') } }}><label>Household name<input value={name} maxLength={40} required pattern={'.*\\S.*'} title="Enter a household name with at least one non-space character." aria-describedby="household-name-hint" onChange={(event) => setName(event.target.value)} /></label><p id="household-name-hint" className="my-0 text-xs opacity-85">Use 1–40 characters, including at least one non-space character.</p><button type="submit">Save household name</button></form>
    <p role="status" className="text-sm font-semibold">{message}</p>
    <Card><h2>Your plan</h2><Pill>{premium ? 'Demo Premium active' : 'Free shared inventory'}</Pill><p className="text-sm">Optional Premium: ${premiumPlan.monthlyPriceCAD.toFixed(2)} CAD/month. {premiumPlan.demoLabel}.</p><ActionLink to="/premium">{premium ? 'Manage Premium demo' : 'Explore Premium'}</ActionLink></Card>
    <Card><h2>Scanner setup</h2><Pill>{setup.complete ? 'Demo setup complete' : 'Setup incomplete'}</Pill><dl className="my-4 grid grid-cols-2 gap-3 text-sm"><dt>Pairing</dt><dd>Simulated</dd><dt>Band width</dt><dd>{setup.bandWidth} mm (demo)</dd><dt>Alignment</dt><dd>Concept reviewed</dd></dl><ActionLink to="/setup">Revisit setup guide</ActionLink></Card>
    <Card><h2>Privacy and consent</h2><p className="text-sm">Camera processing is designed to stay on the device. Only item labels would sync, and images never leave it. This demo uses no cameras and uploads nothing.</p><p className="text-xs">Revoking demo consent returns you to setup. Your fictional inventory and shopping list stay in this browser.</p><button onClick={() => { revokeConsent(); navigate('/setup') }}>Revoke demo camera consent</button></Card>
    <p className="text-xs opacity-85">Household changes here are stored only in this browser, with no cross-device sync.</p>
  </>
}
