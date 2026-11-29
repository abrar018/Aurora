import { useEffect, useState } from 'react'
import { localDateKey } from '../../data/premium'

/** Refresh calendar labels after midnight or a suspended browser tab. */
export function useToday() {
  const [today, setToday] = useState(() => localDateKey())
  useEffect(() => {
    const refresh = () => setToday(localDateKey())
    const timer = window.setInterval(refresh, 60_000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return today
}
