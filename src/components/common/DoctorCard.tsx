import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Doctor } from '../../data/doctors'
import ArtFrame from './ArtFrame'
import PlaceholderTag from './PlaceholderTag'

export default function DoctorCard({ doctor, index }: { doctor: Doctor; index: number }) {
  return (
    <article className="group">
      <div className="aspect-[3/4] overflow-hidden rounded-sm">
        {doctor.portrait ? (
          <img src={doctor.portrait} alt={`Portrait of ${doctor.name}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]" />
        ) : (
          <ArtFrame label="Specialist portrait" note="Portrait to follow" tone={index === 1 ? 'sage' : 'beige'} className="h-full" />
        )}
      </div>
      <div className="mt-6">
        {doctor.isPlaceholder && <PlaceholderTag>Profile awaiting details</PlaceholderTag>}
        <h3 className="mt-4 text-title text-forest">{doctor.name ?? 'Specialist name'}</h3>
        <p className="mt-1 text-[0.95rem] text-muted">{doctor.designation ?? 'Designation & qualifications'}</p>
        <p className="mt-3 border-t border-line pt-3 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-gold-deep">{doctor.specialisation}</p>
        <Link to="/specialists" className="mt-4 inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-forest hover:text-gold-deep">
          <span className="link-underline pb-0.5">View profile</span>
          <ArrowRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.4} />
        </Link>
      </div>
    </article>
  )
}
