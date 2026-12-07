import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import TreatmentCard from '../components/common/TreatmentCard'
import TreatmentFinder from '../components/home/TreatmentFinder'
import AppointmentSection from '../components/home/AppointmentSection'
import { treatmentCategories, treatments } from '../data/treatments'

export default function Treatments() {
  usePageMeta('Treatments', 'Explore personalised dental treatments at Weltstern Dental, from smile design to restorative and preventive care.')
  let idx = 0
  return (
    <>
      <PageHero crumbs={[{ label: 'Treatments' }]} title={<>Expert care for <em className="text-gold-deep">every kind of smile.</em></>} intro="Explore personalised dental treatments designed around your oral health, comfort, and individual goals. All treatment content is proposed and awaiting clinic confirmation." />
      {treatmentCategories.map((cat) => {
        const list = treatments.filter((t) => t.category === cat.name)
        return (
          <section key={cat.name} aria-labelledby={`cat-${cat.name}`} className="border-b border-line bg-white py-16 md:py-24">
            <Container className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-3">
                <h2 id={`cat-${cat.name}`} className="font-serif text-4xl text-forest">{cat.name}</h2>
                <p className="mt-3 text-muted">{cat.description}</p>
              </Reveal>
              <ul className="grid gap-12 md:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                {list.map((t) => <Reveal as="li" key={t.slug}><TreatmentCard treatment={t} index={idx++} /></Reveal>)}
              </ul>
            </Container>
          </section>
        )
      })}
      <TreatmentFinder />
      <AppointmentSection />
    </>
  )
}
