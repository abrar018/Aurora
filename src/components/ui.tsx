import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function PageHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <header className="mb-6"><p className="text-[11px] font-bold tracking-widest text-accent uppercase">{eyebrow}</p><h1>{title}</h1>{children && <p className="text-sm opacity-85">{children}</p>}</header>
}
export function Card({ children }: { children: ReactNode }) {
  return <section className="my-4 rounded-2xl border border-border p-4 [&_h2]:text-lg">{children}</section>
}
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return <div className="my-6 rounded-2xl border border-dashed border-border p-5"><h2 className="text-lg">{title}</h2><p className="text-sm opacity-85">{children}</p></div>
}
export function ActionLink({ to, children, primary = false }: { to: string; children: ReactNode; primary?: boolean }) {
  return <Link className={`inline-flex min-h-11 items-center justify-center rounded-xl border px-4 py-3 text-center text-sm font-bold no-underline hover:underline ${primary ? 'border-accent bg-accent text-on-accent' : 'border-border'}`} to={to}>{children}</Link>
}
export function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full border border-border px-2 py-1 text-[11px] font-semibold">{children}</span>
}
