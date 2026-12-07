import { Link, useParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { useBooking } from '../hooks/useBooking'
import { getTreatment, treatments } from '../data/treatments'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import ArtFrame from '../components/common/ArtFrame'
import ImageReveal from '../components/common/ImageReveal'
import PlaceholderTag from '../components/common/PlaceholderTag'
import TreatmentCard from '../components/common/TreatmentCard'
import FAQSection from '../components/home/FAQSection'
import NotFound from './NotFound'

export default function TreatmentDetails() {
  const { slug } = useParams()
  const t = getTreatment(slug)
  const { openBooking } = useBooking()
  usePageMeta(t?.name ?? 'Treatment', t?.short)
  if (!t) return <NotFound />
  const related = treatments.filter((x) => x.slug !== t.slug && x.category === t.category).concat(treatments.filter((x) => x.category !== t.category)).slice(0, 3)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Treatments', to: '/treatments' }, { label: t.name }]}
        title={t.name}
        intro={t.short}
        aside={!t.confirmed && <PlaceholderTag dark>Proposed content · awaiting clinic review</PlaceholderTag>}
      />
      <section className="section-y bg-white">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            {t.image ? <ImageReveal image={t.image} className="aspect-[4/5] rounded-sm" /> : <ArtFrame label={t.imageNote} className="aspect-[4/5] rounded-sm" />}
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="font-serif text-[clamp(1.6rem,1.2rem+1vw,2.2rem)] leading-snug text-forest">{t.intro}</p>
            <h2 className="mt-12 font-sans text-[0.75rem] font-medium uppercase tracking-[0.22em] text-gold-deep">What your consultation includes</h2>
            <ul className="mt-4 border-t border-line">
              {t.considerations.map((c, i) => (
                <li key={c} className="flex gap-5 border-b border-line py-5"><span className="font-serif italic text-gold-deep">0{i + 1}</span><span className="text-ink/85">{c}</span></li>
              ))}
            </ul>
            <p className="mt-8 text-[0.85rem] text-muted">Suitability and outcomes vary from person to person. Your dentist will discuss your individual situation, any risks and alternatives before you decide.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button arrow onClick={() => openBooking(t.slug)}>Book a Consultation</Button>
              <Button variant="text" to="/treatments">All treatments</Button>
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="section-y border-t border-line bg-ivory">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-display">Related <em className="text-gold-deep">treatments</em></h2>
            <Link to="/treatments" className="hidden text-[0.78rem] font-medium uppercase tracking-[0.16em] text-forest hover:text-gold-deep sm:block">View all</Link>
          </div>
          <ul className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <li key={r.slug}><TreatmentCard treatment={r} index={treatments.indexOf(r)} /></li>)}
          </ul>
        </Container>
      </section>
      <FAQSection />
    </>
  )
}
