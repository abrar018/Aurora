import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { findItem, type ItemId } from '../data/catalogue'
import { household, type MemberId } from '../data/household'
import { Icon, type IconName } from './Icon'

type Tone = 'tint' | 'review' | 'remove' | 'link' | 'neutral'
const toneText: Record<Tone, string> = { tint: 'text-tint-text', review: 'text-review', remove: 'text-remove', link: 'text-link', neutral: 'text-label-2' }
const toneFill: Record<Tone, string> = {
  tint: 'bg-tint text-on-tint', review: 'bg-review text-on-review', remove: 'bg-remove text-[var(--on-color)]',
  link: 'bg-link text-[var(--on-color)]', neutral: 'bg-surface-3 text-label',
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return <header className="mb-6 pt-1"><h1 className="large-title">{title}</h1>{children && <p className="subhead mt-2 text-label-2">{children}</p>}</header>
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section>
    <div className="flex items-baseline justify-between gap-3"><h2 className="section-title">{title}</h2>{action && <div className="shrink-0">{action}</div>}</div>
    {children}
  </section>
}

/** A grouped inset list. Children should be <li> elements. */
export function Group({ children, icons = false, className = '' }: { children: ReactNode; icons?: boolean; className?: string }) {
  return <ul className={`group rows ${icons ? 'rows-icon' : ''} ${className}`}>{children}</ul>
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`group p-4 ${className}`}>{children}</div>
}

export function EmptyState({ title, children, icon = 'info' }: { title: string; children: ReactNode; icon?: IconName }) {
  return <div className="group flex flex-col items-center px-6 py-8 text-center">
    <span className="mb-3 text-label-3"><Icon name={icon} size={34} /></span>
    <h2 className="headline">{title}</h2>
    <p className="subhead mt-1 max-w-72 text-label-2">{children}</p>
  </div>
}

type Variant = 'primary' | 'tinted' | 'gray' | 'plain' | 'review'
const variantClass: Record<Variant, string> = { primary: 'btn-primary', tinted: 'btn-tinted', gray: '', plain: 'btn-plain', review: 'btn-review' }

export function ActionLink({ to, children, variant = 'gray', block = false, small = false }: { to: string; children: ReactNode; variant?: Variant; block?: boolean; small?: boolean }) {
  return <Link className={`btn ${variantClass[variant]} ${block ? 'btn-block' : ''} ${small ? 'btn-sm' : ''}`} to={to}>{children}</Link>
}

export function IconChip({ icon, tone = 'neutral', size = 30 }: { icon: IconName; tone?: Tone; size?: number }) {
  return <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full ${toneFill[tone]}`} style={{ width: size, height: size }}><Icon name={icon} size={Math.round(size * 0.6)} /></span>
}

/** A row that navigates: leading icon, title, detail and a chevron. */
export function RowLink({ to, icon, tone = 'neutral', title, detail, trailing }: { to: string; icon?: IconName; tone?: Tone; title: ReactNode; detail?: ReactNode; trailing?: ReactNode }) {
  return <Link to={to} className="cell">
    {icon && <IconChip icon={icon} tone={tone} />}
    <span className="min-w-0 flex-1"><span className="block">{title}</span>{detail && <span className="footnote mt-0.5 block">{detail}</span>}</span>
    {trailing && <span className="shrink-0 text-label-2">{trailing}</span>}
    <span className="shrink-0 text-label-3"><Icon name="chevron" size={18} /></span>
  </Link>
}

export function Badge({ tone = 'neutral', icon, children }: { tone?: Tone; icon?: IconName; children: ReactNode }) {
  const toneClass = tone === 'tint' ? 'badge-tint' : tone === 'review' ? 'badge-review' : tone === 'remove' ? 'badge-remove' : ''
  return <span className={`badge ${toneClass}`}>{icon && <Icon name={icon} size={14} />}{children}</span>
}

/** Honest-uncertainty and demo notes: quiet, always findable. */
export function Note({ children, icon = 'info', tone = 'neutral' }: { children: ReactNode; icon?: IconName; tone?: Tone }) {
  return <p className="footnote mt-5 flex gap-2 px-1"><span className={`mt-px shrink-0 ${toneText[tone]}`}><Icon name={icon} size={16} /></span><span>{children}</span></p>
}

function memberTone(member: MemberId) {
  return household.members.findIndex((entry) => entry.id === member) === 0 ? 'var(--member-1)' : 'var(--member-2)'
}

export function MemberAvatar({ member, size = 28 }: { member: MemberId; size?: number }) {
  const entry = household.members.find((candidate) => candidate.id === member)
  const color = memberTone(member)
  return <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold" style={{ width: size, height: size, fontSize: size * 0.46, color, background: `color-mix(in srgb, ${color} 20%, transparent)` }}>{entry?.name.charAt(0)}</span>
}

export function GroceryIcon({ item, size = 40 }: { item: ItemId; size?: number }) {
  const produce = findItem(item).category === 'Produce'
  return <span aria-hidden="true" className={`flex shrink-0 items-center justify-center ${produce ? 'text-tint-text' : 'text-link'}`} style={{ width: size, height: size, borderRadius: size * 0.26, background: `color-mix(in srgb, ${produce ? 'var(--tint)' : 'var(--link)'} 15%, var(--surface-2))` }}><Icon name={item} size={Math.round(size * 0.58)} /></span>
}

export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return <div role="group" aria-label={label} className="grid auto-cols-fr grid-flow-col gap-0.5 rounded-[10px] bg-fill p-0.5">
    {options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)} className={`min-h-9 min-w-0 rounded-[8px] px-2 text-[15px] leading-5 font-semibold transition-colors ${value === option.value ? 'bg-surface-3 text-label shadow-[0_2px_6px_rgb(0_0_0/0.18)]' : 'text-label-2 hover:text-label'}`}>{option.label}</button>)}
  </div>
}

export function SwitchRow({ checked, onChange, children, detail }: { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode; detail?: ReactNode }) {
  return <label className="cell cursor-pointer">
    <span className="min-w-0 flex-1"><span className="block">{children}</span>{detail && <span className="footnote mt-0.5 block">{detail}</span>}</span>
    <input type="checkbox" role="switch" className="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} />
  </label>
}
