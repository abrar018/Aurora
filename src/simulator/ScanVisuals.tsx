import { findItem } from '../data/catalogue'
import { cameraFrames } from '../data/simulator'
import { useSimulation } from './SimulationContext'

export function ScanVisuals() {
  const { running, lastInput, finishPass } = useSimulation()
  const item = findItem(lastInput.item)
  return <figure className="m-0">
    <div className="grid h-[190px] grid-cols-[1.1fr_1fr] gap-3 md:h-[clamp(130px,22dvh,240px)]">
      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-surface">
        <svg viewBox="0 0 300 210" className="size-full" role="img" aria-label={`Fridge doorway. ${item.name} ${lastInput.direction === 'add' ? 'going in' : 'going out'}.`}>
          <rect x="50" y="36" width="200" height="150" rx="12" fill="var(--background)" stroke="var(--border)" strokeWidth="2" />
          <rect x="40" y="26" width="220" height="16" rx="8" fill="var(--foreground)" />
          <circle cx="53" cy="34" r="5" fill="var(--accent)" /><circle cx="247" cy="34" r="5" fill="var(--accent)" />
          <path d="M56 40 L128 105 M244 40 L172 105" stroke="var(--accent)" strokeDasharray="5 5" fill="none" />
          <path d="M70 98 H230 M70 143 H230" stroke="var(--border)" fill="none" />
          <text x="150" y="17" textAnchor="middle" fontSize="11" fill="var(--foreground)">DUAL RGB CAMERA BAND</text>
          <text x="150" y="203" textAnchor="middle" fontSize="12" fill="var(--foreground)">{lastInput.direction === 'add' ? '↑ Into the fridge' : '↓ Out of the fridge'}</text>
          <g key={running?.pass.id ?? `idle-${item.id}`} className={running ? `doorway-pass doorway-pass-${lastInput.direction}` : undefined} style={{ animationDuration: `${running?.duration ?? 0}ms` }} onAnimationEnd={() => { if (running) finishPass(running.pass.id) }}>
            <rect x="119" y="79" width="62" height="57" rx="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
            <text x="150" y="120" textAnchor="middle" fontSize="34">{item.symbol}</text>
          </g>
        </svg>
        <span className="absolute right-2 bottom-7 rounded bg-surface px-2 text-[10px] font-bold text-accent">{running ? 'Crossing…' : 'Doorway concept'}</span>
      </div>
      <div className="grid min-h-0 grid-rows-2 gap-2">
        {cameraFrames.map((camera) => <div className="relative overflow-hidden rounded-xl border border-border bg-background" key={camera.id} role="img" aria-label={`${camera.label} mock food view: ${item.name}, ${lastInput.confidence === 'low' ? 'Low · needs review' : 'High · demo input'}`}>
          <span className="absolute top-1 left-2 text-[10px] font-bold xl:text-xs">{camera.label}</span>
          <div className="absolute flex items-center justify-center border-2 border-accent" style={{ left: `${camera.box.x}%`, top: `${camera.box.y}%`, width: `${camera.box.width}%`, height: `${camera.box.height}%` }}><span aria-hidden="true" className="text-3xl 2xl:text-4xl" style={{ transform: `skewY(${camera.skew}deg)` }}>{item.symbol}</span><span className="absolute right-0 bottom-0 bg-surface px-1 text-[10px] font-semibold">{item.name}</span></div>
          <span className="absolute right-1 bottom-0 bg-surface px-1 text-[9px] xl:text-[10px]">{lastInput.confidence === 'low' ? 'Low · needs review' : 'High · demo input'}</span>
        </div>)}
      </div>
    </div>
    <figcaption className="mt-1 text-[11px] leading-tight opacity-85 xl:text-xs">Mock view: no camera or recognition model is running.</figcaption>
  </figure>
}
