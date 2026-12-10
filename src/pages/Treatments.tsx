import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import TreatmentCard from '../components/common/TreatmentCard'
import TreatmentFinder from '../components/home/TreatmentFinder'
import AppointmentSection from '../components/home/AppointmentSection'
import { treatments } from '../data/treatments'

export default function Treatments() {
  usePageMeta('Treatments', 'Explore personalised dental treatments at Weltstern Dental, from general and cosmetic dentistry to orthodontics, pediatric and emergency care.')
  return (
    <>
      <PageHero crumbs={[{ label: 'Treatments' }]} title={<>Expert care for <em className="text-gold-deep">every kind of smile.</em></>} intro="Explore personalised dental treatments designed around your oral health, comfort, and individual goals." />
      <section aria-label="Our services" className="border-b border-line bg-white py-16 md:py-24">
        <Container>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {treatments.map((t, i) => <Reveal as="li" key={t.slug} delay={(i % 3) * 0.08}><TreatmentCard treatment={t} index={i} /></Reveal>)}
          </ul>
        </Container>
      </section>
      <TreatmentFinder />
      <AppointmentSection />
    </>
  )
}
