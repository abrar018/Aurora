import { useDemoStore } from './demo.ts'
import { usePreferences } from './preferences.ts'
import { usePremium } from './premium.ts'

export type ResetMode = 'first-run' | 'demo-ready'

/** UI confirms first, then this orchestrates the existing store actions. */
export function resetAllStores(mode: ResetMode): string {
  useDemoStore.getState().resetDemo()
  usePremium.getState().resetPremium()
  const preferences = usePreferences.getState()
  preferences.resetPreferences()
  if (mode === 'demo-ready') {
    preferences.grantConsent()
    preferences.pairScanner()
    preferences.acknowledgeFit(800)
    preferences.finishAlignment()
    return '/'
  }
  return '/setup'
}
