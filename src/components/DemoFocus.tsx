import type { ReactNode } from 'react'

export function DemoFocus({ children, tone = 'tint' }: { children: ReactNode; tone?: 'tint' | 'review' }) {
  return <div data-demo-focus="true" className={`demo-focus mb-4 ${tone === 'review' ? 'demo-focus-review' : ''}`}>{children}</div>
}
