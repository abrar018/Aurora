import type { ReactNode } from 'react'

export function DemoFocus({ children }: { children: ReactNode }) {
  return <div data-demo-focus="true" className="my-3 rounded-xl bg-background px-3 py-1 ring-2 ring-accent">{children}</div>
}
