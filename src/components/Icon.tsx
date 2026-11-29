import type { ReactNode } from 'react'

/** One authored line-icon set: 24px grid, 1.8 stroke, round joins. */
const paths = {
  home: <path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-5.8H9.2v5.8H5A1.5 1.5 0 0 1 3.5 19z" />,
  fridge: <><rect x="5.5" y="2.5" width="13" height="19" rx="2.5" /><path d="M5.5 9.5h13M9 5.5v1.5M9 12.5v3" /></>,
  cart: <><path d="M3 4h2.2l2.1 10a1.5 1.5 0 0 0 1.5 1.2h8.3a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6" /><circle cx="9.5" cy="19.3" r="1.3" /><circle cx="17" cy="19.3" r="1.3" /></>,
  activity: <path d="M7 4.5v14m0 0-3.2-3.2M7 18.5l3.2-3.2M17 19.5v-14m0 0-3.2 3.2M17 5.5l3.2 3.2" />,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c.6-3.3 3-5.4 6-5.4s5.4 2.1 6 5.4" /><circle cx="17" cy="9" r="2.4" /><path d="M16.3 14.4c2.4.2 4.1 2 4.7 4.8" /></>,
  review: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.4a2.6 2.6 0 0 1 5 .8c0 1.8-2.5 2.2-2.5 3.9" /><path d="M12 17.1v.1" strokeWidth="2.4" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M9.5 5.5 16 12l-6.5 6.5" />,
  back: <path d="M14.5 5.5 8 12l6.5 6.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  into: <path d="M12 3.5v12m0 0-4.5-4.5m4.5 4.5 4.5-4.5M5 20.5h14" />,
  out: <path d="M12 15.5v-12m0 0L7.5 8M12 3.5 16.5 8M5 20.5h14" />,
  play: <path d="M8 5.2v13.6L18.8 12z" fill="currentColor" />,
  camera: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8.5 7 10 4.5h4L15.5 7" /><circle cx="12" cy="13.5" r="3.4" /></>,
  shield: <><path d="M12 3l7.5 2.8v5.6c0 4.6-3.1 8.2-7.5 9.6-4.4-1.4-7.5-5-7.5-9.6V5.8z" /><path d="M8.8 12l2.3 2.3 4.2-4.4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
  moon: <path d="M20 14.6A8.5 8.5 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z" />,
  star: <path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" />,
  lock: <><rect x="5" y="10.5" width="14" height="10.5" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  meal: <path d="M7 3v8M4.5 3v4.8a2.5 2.5 0 0 0 5 0V3M7 11v10M17.5 3c-2 1.4-3 4-3 7.2h3V21" />,
  receipt: <><path d="M6 3h12v18l-2.4-1.5L13.2 21l-2.4-1.5L8.4 21 6 19.5z" /><path d="M9 8h6M9 11.5h6M9 15h3.5" /></>,
  reset: <><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" /><path d="M4.5 4v4.5H9" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><path d="M12 7.6v.1" strokeWidth="2.4" /></>,
  band: <><rect x="2.5" y="8.5" width="19" height="7" rx="3.5" /><circle cx="6.8" cy="12" r="1.4" fill="currentColor" stroke="none" /><circle cx="17.2" cy="12" r="1.4" fill="currentColor" stroke="none" /></>,
  ruler: <><rect x="2.5" y="8" width="19" height="8" rx="1.5" /><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  // Groceries
  milk: <><path d="M8 7.5 9.8 3.5h4.4L16 7.5V20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" /><path d="M8 7.5h8M11 12.5h2" /></>,
  eggs: <path d="M12 3c3.5 0 6.3 5.3 6.3 9.9a6.3 6.3 0 0 1-12.6 0C5.7 8.3 8.5 3 12 3z" />,
  spinach: <><path d="M5 19.5C5 11 10.5 4.5 20 4.5c0 9.6-6.3 15-15 15z" /><path d="M5 19.5 13.5 11" /></>,
  apples: <><path d="M12 7.6c-1.9-1.1-6.5-1.2-7 4.1-.4 4.5 2.5 9.3 5 9.3 1 0 1.3-.5 2-.5s1 .5 2 .5c2.5 0 5.4-4.8 5-9.3-.5-5.3-5.1-5.2-7-4.1z" /><path d="M12 7.6c0-1.9.9-3.3 2.8-4.1" /></>,
  yogurt: <><path d="M4.5 4.5h15V7h-15z" /><path d="M6 7l1.4 12.4A1.8 1.8 0 0 0 9.2 21h5.6a1.8 1.8 0 0 0 1.8-1.6L18 7" /></>,
  carrots: <><path d="M14.6 9.4c-1.6-1.6-4.2-1.3-5.4.6L4 20l10-5.2c1.9-1.2 2.2-3.8.6-5.4z" /><path d="M14.6 9.4 17 7M15.5 5.8c.5-1.5 1.7-2.6 3.2-3M18.2 8.5c1.5-.5 2.6-1.7 3-3.2M8.3 15.2l1.4 1.4M10.8 12.3l1.1 1.1" /></>,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}
