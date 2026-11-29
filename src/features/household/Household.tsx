import { useState } from 'react'
import { useNavigate } from 'react-router'
import { household } from '../../data/household'
import { usePreferences } from '../../store/preferences'
import { Badge, Group, MemberAvatar, Note, PageHeading, RowLink, Section } from '../../components/ui'
import { usePremium } from '../../store/premium'
import { premiumPlan } from '../../data/premium'
import { Icon } from '../../components/Icon'

export function Household() {
  const { householdName, activeMember, setup, renameHousehold, selectMember, revokeConsent } = usePreferences()
  const [name, setName] = useState(householdName)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const premium = usePremium((state) => state.tier === 'premium')
  return <>
    <PageHeading title={householdName}>{household.city} · fictional demo household</PageHeading>
    <Section title="One fridge, a shared view">
      <Group icons>{household.members.map((member) => <li className="cell" key={member.id}>
        <MemberAvatar member={member.id} size={40} />
        <div className="min-w-0 flex-1"><span className="headline block">{member.name}</span><span className="footnote block">{member.role}</span></div>
        {activeMember === member.id ? <Badge tone="tint" icon="check">Using profile</Badge> : <button className="btn btn-sm btn-tinted shrink-0" onClick={() => { selectMember(member.id); setMessage(`Now using ${member.name} in the demo simulator.`) }}>Use {member.name}</button>}
      </li>)}</Group>
      <p className="group-note">The base shared inventory is free. These profiles demonstrate household coordination locally; no accounts or invitations are sent.</p>
    </Section>
    <Section title="Household name">
      <form className="group grid gap-3 p-4" onSubmit={(event) => { event.preventDefault(); try { renameHousehold(name); setMessage('Household name saved in this browser.') } catch (problem) { setMessage(problem instanceof Error ? problem.message : 'Unable to save name.') } }}>
        <label className="field-label">Household name<input className="field" value={name} maxLength={40} required pattern={'.*\\S.*'} title="Enter a household name with at least one non-space character." aria-describedby="household-name-hint" onChange={(event) => setName(event.target.value)} /></label>
        <p id="household-name-hint" className="footnote">Use 1–40 characters, including at least one non-space character.</p>
        <button className="btn btn-tinted" type="submit">Save household name</button>
      </form>
    </Section>
    <p role="status" className={message ? 'subhead mt-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'}>{message && <><Icon name="check" size={18} />{message}</>}</p>
    <Section title="Plan">
      <Group><li><RowLink to="/premium" icon="star" tone="review" title={premium ? 'Demo Premium active' : 'Free shared inventory'} detail={`Optional Premium: $${premiumPlan.monthlyPriceCAD.toFixed(2)} CAD/month · ${premiumPlan.demoLabel}`} trailing={premium ? 'Manage' : 'Explore'} /></li></Group>
    </Section>
    <Section title="Scanner setup">
      <Group>
        <li className="cell"><span className="flex-1">Status</span><Badge tone={setup.complete ? 'tint' : 'review'}>{setup.complete ? 'Demo setup complete' : 'Setup incomplete'}</Badge></li>
        <li className="cell"><span className="flex-1">Pairing</span><span className="text-label-2">Simulated</span></li>
        <li className="cell"><span className="flex-1">Band width</span><span className="numeral text-label-2">{setup.bandWidth} mm (demo)</span></li>
        <li className="cell"><span className="flex-1">Alignment</span><span className="text-label-2">Concept reviewed</span></li>
        <li><RowLink to="/setup" title={<span className="text-link">Revisit setup guide</span>} /></li>
      </Group>
    </Section>
    <Section title="Privacy and consent">
      <div className="group p-4">
        <p className="subhead flex gap-3"><span className="text-tint-text"><Icon name="shield" size={24} /></span><span>Camera processing is designed to stay on the device. Only item labels would sync, and images never leave it. This demo uses no cameras and uploads nothing.</span></p>
        <p className="footnote mt-3">Revoking demo consent returns you to setup. Your fictional inventory and shopping list stay in this browser.</p>
        <button className="btn btn-destructive btn-block mt-4" onClick={() => { revokeConsent(); navigate('/setup') }}>Revoke demo camera consent</button>
      </div>
    </Section>
    <Note>Household changes here are stored only in this browser, with no cross-device sync.</Note>
  </>
}
