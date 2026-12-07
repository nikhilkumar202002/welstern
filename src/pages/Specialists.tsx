import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import DoctorCard from '../components/common/DoctorCard'
import Reveal from '../components/common/Reveal'
import AppointmentSection from '../components/home/AppointmentSection'
import { doctors } from '../data/doctors'

export default function Specialists() {
  usePageMeta('Our Specialists', 'Meet the specialists of Weltstern Dental.')
  return (
    <>
      <PageHero crumbs={[{ label: 'Our Specialists' }]} title={<>Expertise with <em className="text-gold-deep">a personal touch.</em></>} intro="Full specialist profiles, including qualifications, areas of focus and portraits, will be published once they have been confirmed by the clinic." />
      <section className="section-y bg-white">
        <Container>
          <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {doctors.map((d, i) => <Reveal as="li" key={d.id} delay={i * 0.06}><DoctorCard doctor={d} index={i} /></Reveal>)}
          </ul>
        </Container>
      </section>
      <AppointmentSection />
    </>
  )
}
