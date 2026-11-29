import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { setupSteps, fitRange } from '../../data/setup'
import { usePreferences } from '../../store/preferences'
import { ActionLink, IconChip, Note, PageHeading } from '../../components/ui'
import { Icon, type IconName } from '../../components/Icon'
import { SetupDiagram } from './SetupDiagram'

function Point({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <li className="cell items-start"><IconChip icon={icon} tone="tint" size={30} /><span className="subhead min-w-0 flex-1 pt-1">{children}</span></li>
}

function CheckRow({ checked, onChange, children }: { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode }) {
  return <label className="group mt-4 flex cursor-pointer items-start gap-3 p-4">
    <input type="checkbox" className="mt-0.5 size-[22px] shrink-0 accent-[var(--tint)]" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    <span className="subhead">{children}</span>
  </label>
}

export function Onboarding() {
  const setup = usePreferences((state) => state.setup)
  const [consent, setConsent] = useState(setup.consent)
  const [clearance, setClearance] = useState(setup.fitAcknowledged)
  const [aligned, setAligned] = useState(setup.aligned)
  const [width, setWidth] = useState(String(setup.bandWidth))
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const previousStep = useRef(setup.step)
  useEffect(() => {
    if (previousStep.current === setup.step) return
    previousStep.current = setup.step
    const content = document.querySelector('main')
    content?.scrollTo(0, 0)
    content?.focus({ preventScroll: true })
  }, [setup.step])
  const actions = usePreferences.getState()
  function next() {
    setError('')
    try {
      if (setup.step === 0) actions.advanceSetup()
      else if (setup.step === 1 && consent) actions.grantConsent()
      else if (setup.step === 2) actions.pairScanner()
      else if (setup.step === 3 && clearance) actions.acknowledgeFit(Number(width))
      else if (setup.step === 4 && aligned) { actions.finishAlignment(); navigate('/') }
    } catch (problem) { setError(problem instanceof Error ? problem.message : 'Please check this step.') }
  }
  const blocked = (setup.step === 1 && !consent) || (setup.step === 3 && !clearance) || (setup.step === 4 && !aligned)
  return <>
    <ol aria-label="Setup progress" className="mb-5 grid grid-cols-5 gap-1.5">
      {setupSteps.map((step, index) => <li key={step} aria-current={setup.step === index ? 'step' : undefined} className={`grid gap-1.5 text-center text-[12px] leading-4 ${index === setup.step ? 'font-semibold text-label' : 'text-label-2'}`}><span aria-hidden="true" className={`h-1.5 rounded-full ${index <= setup.step ? 'bg-tint' : 'bg-surface-3'}`} />{step}</li>)}
    </ol>
    <PageHeading title={setup.step === 0 ? 'Meet your fridge’s new memory.' : setupSteps[setup.step]}>
      {setup.step === 0 ? 'A shared view of what’s at home, without another fridge check.' : `Step ${setup.step + 1} of ${setupSteps.length}. Scanner setup is simulated; no hardware connection is made.`}
    </PageHeading>
    {setup.step === 0 && <>
      <div className="group px-4 pt-4 pb-2"><SetupDiagram variant="welcome" /></div>
      <ul className="group rows rows-icon mt-4">
        <Point icon="band">A retrofit band mounts at the top front of an existing fridge.</Point>
        <Point icon="camera">Two wide-angle RGB cameras face inward toward the doorway, with processing on a Raspberry Pi 5 + AI HAT+.</Point>
        <Point icon="fridge">Each grocery going in or out updates one shared household inventory.</Point>
      </ul>
      <Note>This frontend demo uses fictional groceries and household members. Recognition accuracy and coverage remain untested.</Note>
    </>}
    {setup.step === 1 && <>
      <h2 className="title-3 mb-3">Your food labels, not your photos.</h2>
      <ul className="group rows rows-icon">
        <Point icon="shield">Camera images are processed on the device and never leave it.</Point>
        <Point icon="link">Only item labels would sync to the shared household inventory.</Point>
        <Point icon="lock">This demo has no camera access, uploads or real account.</Point>
      </ul>
      <CheckRow checked={consent} onChange={setConsent}>I consent to camera use for grocery tracking under the on-device, labels-only model described above.</CheckRow>
      <Note>This records a demo consent choice in this browser. You can revoke it in Household.</Note>
    </>}
    {setup.step === 2 && <>
      <div className="group p-4">
        <div className="flex items-center gap-3"><IconChip icon="band" tone="tint" size={44} /><div><h2 className="headline">ShelfSense demo scanner</h2><p className="footnote">Ready to simulate</p></div></div>
        <p className="subhead mt-3 text-label-2">Continue to simulate pairing the scanner to this household. No Bluetooth, Wi-Fi discovery, passwords or real device connection are used.</p>
      </div>
      <Note>The base shared inventory is free. This setup does not start a paid plan.</Note>
    </>}
    {setup.step === 3 && <>
      <div className="group p-4">
        <div className="flex items-center gap-3"><IconChip icon="ruler" tone="tint" size={36} /><h2 className="headline">Find space at the top front.</h2></div>
        <p className="subhead mt-3 text-label-2">The concept band adjusts from 650–950 mm. Check overhead cupboards, ventilation, door movement and hinge clearance.</p>
      </div>
      <label className="field-label mt-4">Demo band width (mm)<input className="field numeral" type="number" min={fitRange.min} max={fitRange.max} step="1" value={width} onChange={(event) => setWidth(event.target.value)} /></label>
      <CheckRow checked={clearance} onChange={setClearance}>I have reviewed the fit and clearance guidance for this demo.</CheckRow>
      <Note>These are design assumptions, not a validated compatibility check or installation approval.</Note>
    </>}
    {setup.step === 4 && <>
      <div className="group px-4 pt-4 pb-2"><SetupDiagram variant="align" /></div>
      <p className="subhead mt-4 px-1 text-label-2">Both cameras should observe groceries passing through the same transfer area. The locating edge and adhesive pads are part of the mounting concept.</p>
      <CheckRow checked={aligned} onChange={setAligned}>Mark the concept alignment as reviewed in this demo.</CheckRow>
      <Note>No camera feeds or calibration measurements are taken. Completing this flow does not validate recognition or fit.</Note>
    </>}
    <p role="alert" className="subhead mt-3 font-semibold text-remove empty:hidden">{error}</p>
    <div className="mt-6 flex gap-2">
      {setup.step > 0 && <button className="btn" onClick={() => { setError(''); actions.goBack() }}><Icon name="back" size={18} />Back</button>}
      <button className="btn btn-primary flex-1" disabled={blocked} onClick={next}>{setup.step === 0 ? 'Start demo setup' : setup.step === 2 ? 'Simulate pairing' : setup.step === 4 ? 'Finish demo setup' : 'Continue'}</button>
    </div>
    {setup.complete && <div className="mt-3"><ActionLink to="/" variant="plain" block>Return home</ActionLink></div>}
  </>
}
