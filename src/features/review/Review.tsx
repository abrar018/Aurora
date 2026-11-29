import { useState } from 'react'
import { useDemoStore } from '../../store/demo'
import { ActionLink, EmptyState, PageHeading } from '../../components/ui'
import { ReviewCard } from './ReviewCard'
import { useSearchParams } from 'react-router'
import { useSimulation } from '../../simulator/SimulationContext'
import { DemoFocus } from '../../components/DemoFocus'

export function Review() {
  const events = useDemoStore((state) => state.events)
  const pending = events.filter((event) => event.status === 'pending')
  const [message, setMessage] = useState('')
  const [params] = useSearchParams()
  const { script } = useSimulation()
  return <>
    <PageHeading eyebrow="Corrections queue" title="A quick second look.">Confirm the suggestion in one tap, correct the grocery or direction, or dismiss a scan.</PageHeading>
    <p className="text-sm">{pending.length} {pending.length === 1 ? 'scan awaiting' : 'scans awaiting'} review</p>
    <p className="text-sm font-semibold" role="status">{message}</p>
    {script.step === 3 && script.yogurtConfirmed && <DemoFocus><h2 className="text-lg">Yogurt confirmed.</h2><p className="text-sm">One yogurt is now recorded. Use Next to check before shopping.</p></DemoFocus>}
    {pending.length ? pending.map((event) => event.id === params.get('focus')
      ? <DemoFocus key={event.id}><ReviewCard event={event} onResolved={setMessage} /></DemoFocus>
      : <ReviewCard key={event.id} event={event} onResolved={setMessage} />) : <EmptyState title="You’re all caught up.">Every scan has been reviewed. New uncertain passes will appear here.</EmptyState>}
    <div className="mt-6 flex flex-wrap gap-3"><ActionLink to="/inventory">See updated inventory</ActionLink><ActionLink to="/activity">View activity</ActionLink></div>
  </>
}
