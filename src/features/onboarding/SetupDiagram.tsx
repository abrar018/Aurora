import { Icon } from '../../components/Icon'

/** Concept drawings of the band on a fridge. No people, food and hardware only. */
export function SetupDiagram({ variant }: { variant: 'welcome' | 'align' }) {
  const cones = variant === 'align'
  return <svg viewBox="0 0 320 190" className="block h-auto w-full" role={cones ? 'img' : undefined} aria-hidden={cones ? undefined : true} aria-label={cones ? 'Concept diagram: two inward-facing cameras converging on the fridge doorway' : undefined}>
    <rect x="58" y="40" width="204" height="146" rx="12" fill="var(--bg)" stroke="var(--separator)" strokeWidth="2" />
    <path d="M70 98 H250 M70 144 H250" stroke="var(--separator)" strokeWidth="2" />
    {cones && <path d="M62 34 L160 96 L118 168 Z M258 34 L160 96 L202 168 Z" fill="var(--tint)" fillOpacity="0.12" stroke="var(--tint)" strokeOpacity="0.55" strokeDasharray="4 5" />}
    {cones && <rect x="112" y="78" width="96" height="56" rx="10" fill="none" stroke="var(--tint)" strokeWidth="2" strokeDasharray="6 5" />}
    <rect x="42" y="24" width="236" height="20" rx="10" fill="var(--surface-3)" />
    <circle cx="62" cy="34" r="6" fill="var(--tint)" /><circle cx="258" cy="34" r="6" fill="var(--tint)" />
    {cones ? <>
      <text x="62" y="14" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--label-2)">Left RGB</text>
      <text x="258" y="14" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--label-2)">Right RGB</text>
      <text x="160" y="160" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--label-2)">Grocery doorway</text>
    </> : <>
      <g transform="translate(96 58)" style={{ color: 'var(--link)' }}><Icon name="milk" size={34} /></g>
      <g transform="translate(143 58)" style={{ color: 'var(--tint)' }}><Icon name="spinach" size={34} /></g>
      <g transform="translate(190 58)" style={{ color: 'var(--link)' }}><Icon name="eggs" size={34} /></g>
      <g transform="translate(118 106)" style={{ color: 'var(--tint)' }}><Icon name="apples" size={32} /></g>
      <g transform="translate(170 106)" style={{ color: 'var(--link)' }}><Icon name="yogurt" size={32} /></g>
    </>}
  </svg>
}
