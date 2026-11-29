import type { ReactNode } from 'react'
import { findItem, type ItemId } from '../data/catalogue'

export function GroceryRow({ item, detail, children }: { item: ItemId; detail: ReactNode; children?: ReactNode }) {
  const grocery = findItem(item)
  return <div className="flex items-center gap-3 border-b border-border py-4">
    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background text-2xl">{grocery.symbol}</span>
    <div className="min-w-0 flex-1"><strong>{grocery.name}</strong><div className="mt-1 text-xs opacity-85">{detail}</div></div>
    {children}
  </div>
}
