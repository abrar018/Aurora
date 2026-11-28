import type { StateStorage } from 'zustand/middleware'

// Restricted browser storage must not prevent the demo from running.
export const browserStorage: StateStorage = {
  getItem(name) {
    try { return localStorage.getItem(name) } catch { return null }
  },
  setItem(name, value) {
    try { localStorage.setItem(name, value) } catch { /* Continue in memory. */ }
  },
  removeItem(name) {
    try { localStorage.removeItem(name) } catch { /* Continue in memory. */ }
  },
}
