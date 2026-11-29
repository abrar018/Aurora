import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { Simulator } from '../simulator/Simulator'
import { usePreferences } from '../store/preferences'
import { useDemoStore } from '../store/demo'
import { useSimulatorController } from '../simulator/useSimulatorController'
import { SimulationContext } from '../simulator/SimulationContext'
import { ResetConfirmation } from '../simulator/ResetConfirmation'
import { Icon, type IconName } from '../components/Icon'

const tabs: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/inventory', label: 'Inventory', icon: 'fridge' },
  { to: '/shopping', label: 'Shop', icon: 'cart' },
  { to: '/activity', label: 'Activity', icon: 'activity' },
  { to: '/household', label: 'Household', icon: 'people' },
]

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
    <div className="stage-scale mx-auto h-dvh max-w-[1720px] md:grid md:grid-cols-[minmax(320px,390px)_minmax(0,1fr)] md:gap-6 md:p-4 lg:gap-8 xl:px-8 2xl:grid-cols-[minmax(340px,400px)_minmax(0,1fr)] 2xl:gap-10 2xl:p-6">
      <section className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-bg md:rounded-[44px] md:border-[10px] md:border-[color:var(--bezel)] md:shadow-[var(--shadow)]" aria-label="ShelfSense demo app">
        <header className="flex shrink-0 items-center justify-between gap-2 px-4 pt-3 pb-1 md:px-5">
          <span className="headline flex items-center gap-2"><span className="text-tint-text"><Icon name="band" size={24} /></span>ShelfSense</span>
          <div className="flex items-center gap-2">
            {complete && <Link className="flex min-h-11 items-center md:min-h-9" to="/review" aria-label={`Review queue, ${pending} pending`}><span className={`badge ${pending ? 'bg-review text-on-review' : ''}`}><Icon name="review" size={15} />{pending}</span></Link>}
            <span className="badge">Demo</span>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-8 [overflow-wrap:anywhere] focus:outline-none md:px-5" ref={heading} tabIndex={-1}><Outlet key={location.key} /></main>
        {complete && <nav className="grid shrink-0 grid-cols-5 border-t border-separator bg-bg px-1 pt-1.5 pb-1" aria-label="Main navigation">
          {tabs.map((tab) => <NavLink key={tab.to} to={tab.to} end={tab.end} className={({ isActive }) => `flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-[12px] leading-4 font-medium transition-colors ${isActive ? 'text-tint-text' : 'text-label-2 hover:text-label'}`}><Icon name={tab.icon} size={25} />{tab.label}</NavLink>)}
        </nav>}
        <div className="shrink-0 bg-bg px-3 pt-1 pb-[max(10px,env(safe-area-inset-bottom))] md:hidden"><button className="btn btn-tinted btn-block" onClick={() => setOpenFor(simulation.resetKey)}><Icon name="camera" size={20} />Open scan simulator</button></div>
      </section>
      <aside className="hidden min-h-0 min-w-0 overflow-y-auto overscroll-contain px-1 py-1 md:block" aria-label="Scanner simulator"><Simulator key={simulation.resetKey} /></aside>
      <dialog className="m-auto mb-0 max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-t-[22px] bg-stage px-4 pt-2 pb-6" ref={dialog} onCancel={() => setOpenFor(null)} onClose={() => setOpenFor(null)} aria-labelledby="drawer-title">
        <div aria-hidden="true" className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-surface-3" />
        <div className="mb-3 flex items-center justify-between gap-4"><h2 id="drawer-title" className="title-3">Scan simulator</h2><button className="btn btn-sm" aria-label="Close scan simulator" onClick={() => setOpenFor(null)}><Icon name="close" size={18} />Close</button></div>
        <Simulator key={simulation.resetKey} onNavigate={() => setOpenFor(null)} />
      </dialog>
    </div>
    <ResetConfirmation />
    </SimulationContext.Provider>
  )
}
