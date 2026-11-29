import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const key = 'shelfsense-theme'
const listeners = new Set<() => void>()

function read(): Theme {
  try { return localStorage.getItem(key) === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}

let current: Theme = typeof window === 'undefined' ? 'dark' : read()

/** Dark is the projected default; the choice is a per-browser presenter convenience. */
export function applyTheme(theme: Theme = current) {
  current = theme
  document.documentElement.dataset.theme = theme
  try { localStorage.setItem(key, theme) } catch { /* Continue without saving. */ }
  listeners.forEach((listener) => listener())
}

export function useTheme() {
  const theme = useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener) }, () => current, () => current)
  return { theme, toggle: () => applyTheme(theme === 'dark' ? 'light' : 'dark') }
}
