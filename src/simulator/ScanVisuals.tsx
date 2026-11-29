import { findItem } from '../data/catalogue'
import { cameraFrames } from '../data/simulator'
import { useSimulation } from './SimulationContext'
import { Icon } from '../components/Icon'
import { useLastPassResolution } from './useLastPass'

export function ScanVisuals() {
  const { running, lastInput, finishPass } = useSimulation()
  const item = findItem(lastInput.item)
  const into = lastInput.direction === 'add'
  const resolution = useLastPassResolution()
  const low = lastInput.confidence === 'low' && !resolution
  const mark = low ? 'var(--review)' : 'var(--tint)'
  const reading = resolution === 'applied' ? 'Reviewed · confirmed' : resolution === 'dismissed' ? 'Reviewed · dismissed' : low ? 'Low · needs review' : 'High · demo input'
  return <figure className="group p-3 2xl:p-4">
    <div className="grid gap-3 md:h-[clamp(170px,33dvh,400px)] md:grid-cols-[1.15fr_1fr]">
      <div className="flex h-[200px] min-h-0 min-w-0 flex-col overflow-hidden rounded-[10px] bg-surface-2 md:h-auto">
        <p className="subhead shrink-0 pt-2 text-center font-semibold text-label-2 xl:text-[16px]">Dual RGB camera band</p>
        <svg viewBox="30 20 240 174" className="min-h-0 w-full flex-1" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Fridge doorway. ${item.name} ${into ? 'going in' : 'going out'}.`}>
          <rect x="48" y="38" width="204" height="152" rx="10" fill="var(--bg)" stroke="var(--separator)" strokeWidth="2" />
          <path d="M60 96 H240 M60 142 H240" stroke="var(--separator)" strokeWidth="2" />
          <path d="M54 34 L150 84 L104 160 Z M246 34 L150 84 L196 160 Z" fill="var(--tint)" fillOpacity="0.1" stroke="var(--tint)" strokeOpacity="0.45" strokeDasharray="4 5" />
          <rect x="34" y="24" width="232" height="20" rx="10" fill="var(--surface-3)" />
          <circle cx="54" cy="34" r="6" fill="var(--tint)" /><circle cx="246" cy="34" r="6" fill="var(--tint)" />
          <g key={running?.pass.id ?? `idle-${item.id}`} className={running ? `doorway-pass doorway-pass-${lastInput.direction}` : undefined} style={{ animationDuration: `${running?.duration ?? 0}ms` }} onAnimationEnd={() => { if (running) finishPass(running.pass.id) }}>
            <rect x="118" y="80" width="64" height="64" rx="16" fill="var(--surface)" stroke={mark} strokeWidth="2.5" />
            <g transform="translate(130 92)" style={{ color: mark }}><Icon name={item.id} size={40} /></g>
          </g>
        </svg>
        <div className="flex shrink-0 items-center justify-between gap-2 px-2 pb-2"><span className={`badge xl:text-[15px] ${into ? 'badge-tint' : 'badge-remove'}`}><Icon name={into ? 'into' : 'out'} size={15} />{into ? 'Into fridge' : 'Out of fridge'}</span><span className="badge xl:text-[15px]">{running ? 'Crossing…' : 'Doorway concept'}</span></div>
      </div>
      <div className="grid h-[150px] min-h-0 grid-cols-2 gap-3 md:h-auto md:grid-cols-1 md:grid-rows-2">
        {cameraFrames.map((camera) => <div className="relative flex min-h-0 flex-col overflow-hidden rounded-[10px] bg-feed text-white" key={camera.id} role="img" aria-label={`${camera.label} mock food view: ${item.name}, ${reading}`}>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.07),transparent_70%)]" />
          {running && <div aria-hidden="true" className="scan-sweep absolute inset-x-0 top-0 h-full bg-[linear-gradient(transparent_48%,rgb(255_255_255/0.16)_50%,transparent_52%)]" />}
          <span className="relative flex shrink-0 items-center gap-1 px-2 pt-1.5 text-[13px] leading-4 font-semibold whitespace-nowrap text-white/85 xl:text-[15px] xl:leading-5"><Icon name="camera" size={15} />{camera.label}<span className="hidden sm:inline">&nbsp;· on device</span></span>
          <div className="relative min-h-0 flex-1">
            <div className="absolute top-[22px] bottom-1 rounded-[6px] border-2 xl:top-[24px]" style={{ borderColor: mark, left: `${camera.box.x}%`, width: `${camera.box.width}%` }}>
              <span className="absolute bottom-full -left-0.5 mb-px rounded-[4px] px-1.5 text-[13px] leading-[18px] font-semibold xl:text-[15px] xl:leading-5" style={{ background: mark, color: low ? 'var(--on-review)' : 'var(--on-tint)' }}>{item.name}</span>
              <span className="absolute inset-0 flex items-center justify-center text-white/90" style={{ transform: `skewY(${camera.skew}deg)` }}><Icon name={item.id} size={30} /></span>
            </div>
          </div>
          <span className="relative mx-1.5 mb-1.5 shrink-0 self-end rounded-full bg-black/75 px-2 text-[13px] leading-[18px] font-semibold xl:text-[16px] xl:leading-[22px]" style={{ color: low ? '#ffb340' : '#5fe08a' }}>{reading}</span>
        </div>)}
      </div>
    </div>
    <figcaption className="subhead mt-2 flex items-start gap-1.5 text-label-2"><span className="mt-0.5 shrink-0"><Icon name="shield" size={16} /></span><span>Mock view: no camera or recognition model is running. Images would stay on the device; only labels sync.</span></figcaption>
  </figure>
}
