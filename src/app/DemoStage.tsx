import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { Simulator } from '../simulator/Simulator'
import { usePreferences } from '../store/preferences'
import { useDemoStore } from '../store/demo'
import { useSimulatorController } from '../simulator/useSimulatorController'
import { SimulationContext } from '../simulator/SimulationContext'
import { ResetConfirmation } from '../simulator/ResetConfirmation'

export function DemoStage() {
  const [openFor, setOpenFor] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const simulation = useSimulatorController()
  const open = openFor === simulation.resetKey
  const heading = useRef<HTMLElement>(null)
  const complete = usePreferences((state) => state.setup.complete)
  const pending = useDemoStore((state) => state.events.filter((event) => event.status === 'pending').length)
  // First-run routing redirects to setup; that redirect must not steal focus.
  const focusPath = complete ? `${location.pathname}${location.search}` : '/setup'
  const previousPath = useRef(focusPath)
  useEffect(() => {
    if (previousPath.current === focusPath) return
    previousPath.current = focusPath
    heading.current?.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [focusPath])
  useEffect(() => {
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open])

  return (
    <SimulationContext.Provider value={simulation}>
    <div className="mx-auto h-dvh max-w-[1600px] md:grid md:grid-cols-[minmax(300px,400px)_minmax(0,1fr)] md:gap-6 md:p-4 xl:gap-8 xl:p-6 2xl:grid-cols-[minmax(320px,460px)_minmax(0,1fr)] 2xl:p-8">
      <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-surface md:rounded-[36px] md:border-8 md:border-foreground md:shadow-[0_12px_32px_#0002]" aria-label="ShelfSense demo app">
        <header className="flex shrink-0 items-center justify-between border-b border-border px-4 py-2 md:px-5">
          <span className="text-[22px] font-extrabold tracking-[-1px]">ShelfSense<span className="text-accent">.</span></span>
          <div className="flex items-center gap-2">{complete && <Link className="inline-flex min-h-11 items-center rounded-full border border-border px-2.5 py-3 text-xs font-bold md:py-2 text-accent" to="/review" aria-label={`Review queue, ${pending} pending`}>Review {pending}</Link>}<span className="rounded-full border border-border px-2.5 py-1 text-xs">Demo</span></div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 [overflow-wrap:anywhere] md:px-5 focus:outline-none" ref={heading} tabIndex={-1}><Outlet key={location.key} /></main>
        {complete && <nav className="grid shrink-0 grid-cols-5 gap-0.5 border-t border-border px-1 py-1 [&_a]:min-h-11 [&_a]:rounded-lg [&_a]:px-0.5 [&_a]:py-3 [&_a]:text-center [&_a]:text-xs [&_a]:no-underline [&_.active]:bg-background [&_.active]:font-extrabold [&_.active]:text-accent [&_.active]:shadow-[inset_0_-3px_var(--accent)]" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/inventory">Inventory</NavLink>
          <NavLink to="/shopping">Shop</NavLink>
          <NavLink to="/activity">Activity</NavLink>
          <NavLink to="/household">Household</NavLink>
        </nav>}
        <button className="shrink-0 rounded-none border-x-0 border-t border-b-0 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden" onClick={() => setOpenFor(simulation.resetKey)}>Open scan simulator</button>
      </section>
      <aside className="hidden min-h-0 overflow-y-auto overscroll-contain p-1 md:block" aria-label="Scanner simulator"><Simulator key={simulation.resetKey} /></aside>
      <dialog className="m-auto mb-0 max-h-[90dvh] w-full max-w-[560px] overflow-y-auto rounded-t-3xl border border-border bg-background p-6 text-foreground backdrop:bg-black/60" ref={dialog} onCancel={() => setOpenFor(null)} onClose={() => setOpenFor(null)} aria-labelledby="drawer-title">
        <div className="flex items-center justify-between gap-4 [&_button]:w-auto"><h2 id="drawer-title">Scan simulator</h2><button onClick={() => setOpenFor(null)}>Close</button></div>
        <Simulator key={simulation.resetKey} onNavigate={() => setOpenFor(null)} />
      </dialog>
    </div>
    <ResetConfirmation />
    </SimulationContext.Provider>
  )
}
