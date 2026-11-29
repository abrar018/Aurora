import { useState } from 'react'
import { useDemoStore } from '../../store/demo'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'
import { ReviewCard } from './ReviewCard'
import { useSearchParams } from 'react-router'
import { useSimulation } from '../../simulator/SimulationContext'
import { DemoFocus } from '../../components/DemoFocus'
import { Icon } from '../../components/Icon'

export function Review() {
  const events = useDemoStore((state) => state.events)
  const pending = events.filter((event) => event.status === 'pending')
  const [message, setMessage] = useState('')
  const [params] = useSearchParams()
  const { script } = useSimulation()
  return <>
    <PageHeading title="Review">Confirm the suggestion in one tap, correct the grocery or direction, or dismiss a scan.</PageHeading>
    <p className="footnote mb-2 px-1">{pending.length} {pending.length === 1 ? 'scan awaiting' : 'scans awaiting'} review</p>
    <p className={message ? 'subhead mb-3 flex items-center gap-2 px-1 font-semibold text-tint-text' : 'sr-only'} role="status">{message && <><Icon name="check" size={18} />{message}</>}</p>
    {script.step === 3 && script.yogurtConfirmed && <DemoFocus><div className="flex items-start gap-3 p-4"><span className="text-tint-text"><Icon name="check" size={24} /></span><div><h2 className="headline">Yogurt confirmed.</h2><p className="subhead mt-0.5 text-label-2">One yogurt is now recorded. Use Next to check before shopping.</p></div></div></DemoFocus>}
    <div className="grid gap-3">{pending.length ? pending.map((event) => event.id === params.get('focus')
      ? <DemoFocus key={event.id} tone="review"><ReviewCard event={event} onResolved={setMessage} /></DemoFocus>
      : <ReviewCard key={event.id} event={event} onResolved={setMessage} />) : <EmptyState title="You’re all caught up." icon="check">Every scan has been reviewed. New uncertain passes will appear here.</EmptyState>}</div>
    <div className="mt-6 grid grid-cols-2 gap-2"><ActionLink to="/inventory">Inventory</ActionLink><ActionLink to="/activity">Activity</ActionLink></div>
  </>
}
