import { NavLink, Outlet, useLocation } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { Simulator } from '../simulator/Simulator'

export function DemoStage() {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const location = useLocation()
  const heading = useRef<HTMLDivElement>(null)
  useEffect(() => { heading.current?.focus() }, [location.pathname])
  useEffect(() => {
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
  }, [open])

  return (
    <div className="demo-stage">
      <section className="phone" aria-label="ShelfSense demo app">
        <header className="app-header">
          <span className="brand">ShelfSense<span className="brand-dot">.</span></span>
          <span className="badge">Demo</span>
        </header>
        <div className="screen" ref={heading} tabIndex={-1}><Outlet /></div>
        <nav className="tab-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/inventory">Inventory</NavLink>
          <NavLink to="/activity">Activity</NavLink>
          <NavLink to="/household">Household</NavLink>
        </nav>
        <button className="mobile-simulator" onClick={() => setOpen(true)}>Open scan simulator</button>
      </section>
      <aside className="desktop-simulator" aria-label="Scanner simulator"><Simulator /></aside>
      <dialog ref={dialog} onCancel={() => setOpen(false)} onClose={() => setOpen(false)} aria-labelledby="drawer-title">
        <div className="drawer-header"><h2 id="drawer-title">Scan simulator</h2><button onClick={() => setOpen(false)}>Close</button></div>
        <Simulator />
      </dialog>
    </div>
  )
}
