import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Treatment } from '../../data/treatments'
import ImageReveal from './ImageReveal'
import ArtFrame from './ArtFrame'

type Props = { treatment: Treatment; index: number }

const tones = ['beige', 'sage', 'ivory'] as const

export default function TreatmentCard({ treatment, index }: Props) {
  return (
    <Link to={`/treatments/${treatment.slug}`} className="group block focus-visible:outline-offset-8" aria-label={`${treatment.name}: ${treatment.short}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-beige">
        {treatment.image ? (
          <ImageReveal image={treatment.image} className="h-full" sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" zoomOnHover />
        ) : (
          <ArtFrame label={treatment.imageNote} tone={tones[index % 3]} className="h-full transition-transform duration-700 ease-lux group-hover:scale-[1.03]" />
        )}
        <span className="absolute left-5 top-5 font-serif text-sm italic text-forest/70 mix-blend-multiply" aria-hidden>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
        <div>
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted">{treatment.category}</p>
          <h3 className="mt-2 text-title text-forest">{treatment.name}</h3>
          <p className="mt-2 max-w-sm text-[0.95rem] leading-relaxed text-muted">{treatment.short}</p>
        </div>
        <span aria-hidden className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-forest transition-all duration-300 ease-lux group-hover:border-forest group-hover:bg-forest group-hover:text-white">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-lux group-hover:rotate-45" strokeWidth={1.4} />
        </span>
      </div>
    </Link>
  )
}
