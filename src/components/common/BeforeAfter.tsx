import { useId, useState } from 'react'
import ArtFrame from './ArtFrame'

type Props = {
  before?: string
  after?: string
  label: string
  /** Tailwind aspect class for the comparison frame. */
  aspect?: string
  /** Show the caption as a chip over the image instead of below it. */
  captionInside?: boolean
  /** Extra classes for the before image (e.g. a filter for illustrative demos). */
  beforeClassName?: string
}

/** Accessible before/after comparison: keyboard and screen-reader operable via a native range input. */
export default function BeforeAfter({ before, after, label, aspect = 'aspect-[4/3]', captionInside = false, beforeClassName = '' }: Props) {
  const [pos, setPos] = useState(50)
  const id = useId()
  return (
    <figure>
      <div className={`relative ${aspect} select-none overflow-hidden rounded-md`}>
        <div className="absolute inset-0">
          {after ? <img src={after} alt={`After: ${label}`} className="h-full w-full object-cover" /> : <ArtFrame label="After image" note="Awaiting approval" tone="ivory" monogram={false} className="h-full" />}
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {before ? <img src={before} alt={`Before: ${label}`} className={`h-full w-full object-cover ${beforeClassName}`} /> : <ArtFrame label="Before image" note="Awaiting approval" tone="sage" monogram={false} className="h-full" />}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(18,61,52,0.15)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white font-serif text-forest">‹›</span>
        </div>
        <span className="absolute left-4 top-4 bg-white/90 px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-forest">Before</span>
        <span className="absolute right-4 top-4 bg-white/90 px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-forest">After</span>
        {captionInside && (
          <span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-sm bg-forest px-2 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-ivory">{label}</span>
        )}
        <label htmlFor={id} className="sr-only">Compare before and after: {label}</label>
        <input id={id} type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      {!captionInside && <figcaption className="mt-4 text-[0.85rem] text-muted">{label}</figcaption>}
    </figure>
  )
}
