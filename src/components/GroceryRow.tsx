import type { ReactNode } from 'react'
import { findItem, type ItemId } from '../data/catalogue'
import { GroceryIcon } from './ui'

export function GroceryRow({ item, detail, children }: { item: ItemId; detail: ReactNode; children?: ReactNode }) {
  const grocery = findItem(item)
  return <div className="cell">
    <GroceryIcon item={item} />
    <div className="min-w-0 flex-1"><span className="headline block">{grocery.name}</span><div className="footnote mt-0.5">{detail}</div></div>
    {children}
  </div>
}
