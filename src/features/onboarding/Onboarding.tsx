import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { setupSteps, fitRange } from '../../data/setup'
import { usePreferences } from '../../store/preferences'
import { ActionLink, Card, PageHeading } from '../../components/ui'
import { findItem } from '../../data/catalogue'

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
    <PageHeading eyebrow="Scanner setup · simulation" title={setup.step === 0 ? 'Meet your fridge’s new memory.' : setupSteps[setup.step]}>
      {setup.step === 0 ? 'A shared view of what’s at home, without another fridge check.' : `Step ${setup.step + 1} of ${setupSteps.length}. No hardware connection is made.`}
    </PageHeading>
    <ol aria-label="Setup progress" className="mb-6 grid grid-cols-5 gap-1 text-center text-[10px]">
      {setupSteps.map((step, index) => <li key={step} aria-current={setup.step === index ? 'step' : undefined} className={`border-t-4 pt-2 ${index <= setup.step ? 'border-accent font-bold' : 'border-border'}`}>{step}</li>)}
    </ol>
    {setup.step === 0 && <>
      <div aria-hidden="true" className="my-6 rounded-3xl bg-background p-6 text-center"><div className="mx-auto flex max-w-56 justify-between rounded-full border-4 border-accent px-3 py-1"><span>◉</span><span>◉</span></div><div className="mx-auto h-28 max-w-52 rounded-b-2xl border-x-2 border-b-2 border-border pt-8 text-4xl">{findItem('milk').symbol} {findItem('spinach').symbol}</div></div>
      <Card><h2>A band, two views, one inventory.</h2><p className="text-sm">A retrofit band mounts at the top front of an existing fridge. Two wide-angle RGB cameras face inward toward the doorway, with processing on a Raspberry Pi 5 + AI HAT+.</p></Card>
      <p className="text-sm">This frontend demo uses fictional groceries and household members. Recognition accuracy and coverage remain untested.</p>
    </>}
    {setup.step === 1 && <>
      <Card><h2>Your food labels, not your photos.</h2><ul className="list-disc space-y-3 pl-5 text-sm"><li>Camera images are processed on the device and never leave it.</li><li>Only item labels would sync to the shared household inventory.</li><li>This demo has no camera access, uploads or real account.</li></ul></Card>
      <label className="my-5 flex items-start gap-3 rounded-xl border border-border p-4"><input className="mt-1 size-5 shrink-0" type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>I consent to camera use for grocery tracking under the on-device, labels-only model described above.</span></label>
      <p className="text-xs opacity-85">This records a demo consent choice in this browser. You can revoke it in Household.</p>
    </>}
    {setup.step === 2 && <>
      <Card><h2>Pair a demo scanner</h2><p className="text-sm">Continue to simulate pairing the scanner to this household. No Bluetooth, Wi-Fi discovery, passwords or real device connection are used.</p><div className="rounded-xl bg-background p-4 text-sm font-semibold">ShelfSense demo scanner · ready to simulate</div></Card>
      <p className="text-sm">The base shared inventory is free. This setup does not start a paid plan.</p>
    </>}
    {setup.step === 3 && <>
      <Card><h2>Find space at the top front.</h2><p className="text-sm">The concept band adjusts from 650–950 mm. Check overhead cupboards, ventilation, door movement and hinge clearance.</p><p className="text-xs opacity-85">These are design assumptions, not a validated compatibility check or installation approval.</p></Card>
      <label>Demo band width (mm)<input type="number" min={fitRange.min} max={fitRange.max} step="1" value={width} onChange={(event) => setWidth(event.target.value)} /></label>
      <label className="my-5 flex items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0" checked={clearance} onChange={(event) => setClearance(event.target.checked)} /><span>I have reviewed the fit and clearance guidance for this demo.</span></label>
    </>}
    {setup.step === 4 && <>
      <Card><h2>Look inward at the doorway.</h2><p className="text-sm">Both cameras should observe groceries passing through the same transfer area. The locating edge and adhesive pads are part of the mounting concept.</p></Card>
      <div role="img" aria-label="Concept diagram: two inward-facing cameras converging on the fridge doorway" className="rounded-2xl border border-border bg-background p-5 text-center"><div className="flex justify-between text-sm font-bold"><span>Left RGB</span><span>Right RGB</span></div><div className="my-2 flex justify-between text-3xl text-accent" aria-hidden="true"><span>↘</span><span>↙</span></div><div className="mx-auto max-w-36 rounded-xl border-2 border-dashed border-accent p-4 text-sm">Grocery doorway</div></div>
      <label className="my-5 flex items-start gap-3"><input type="checkbox" className="mt-1 size-5 shrink-0" checked={aligned} onChange={(event) => setAligned(event.target.checked)} /><span>Mark the concept alignment as reviewed in this demo.</span></label>
      <p className="text-xs opacity-85">No camera feeds or calibration measurements are taken. Completing this flow does not validate recognition or fit.</p>
    </>}
    <p role="alert" className="text-sm font-semibold">{error}</p>
    <div className="mt-6 flex gap-3">
      {setup.step > 0 && <button className="w-auto" onClick={() => { setError(''); actions.goBack() }}>Back</button>}
      <button className="border-accent bg-accent text-on-accent" disabled={blocked} onClick={next}>{setup.step === 0 ? 'Start demo setup' : setup.step === 2 ? 'Simulate pairing' : setup.step === 4 ? 'Finish demo setup' : 'Continue'}</button>
    </div>
    {setup.complete && <div className="mt-4"><ActionLink to="/">Return home</ActionLink></div>}
  </>
}
