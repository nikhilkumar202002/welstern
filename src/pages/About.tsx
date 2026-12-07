import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import AboutSection from '../components/home/AboutSection'
import PatientJourney from '../components/home/PatientJourney'
import AppointmentSection from '../components/home/AppointmentSection'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import { siteConfig } from '../data/siteConfig'

export default function About() {
  usePageMeta('About Us', 'The philosophy behind Weltstern Dental: personal attention, thoughtful planning and a calm, considered experience.')
  return (
    <>
      <PageHero crumbs={[{ label: 'About Us' }]} title={<>A philosophy of <em className="text-gold-deep">considered care.</em></>} intro="Weltstern Dental is the dental division of Weltstern, a family of businesses spanning healthcare, wellness, dentistry and properties." />
      <AboutSection />
      <section className="section-y bg-forest text-ivory">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8" delay={0.08}>
            <p className="font-serif text-[clamp(1.8rem,1.2rem+1.6vw,2.8rem)] leading-snug text-ivory">One shared standard of care across {siteConfig.divisions.map((d) => d.label).join(', ').replace(/, ([^,]*)$/, ' and $1')}. In dentistry, that standard means time, clarity and genuine attention.</p>
          </Reveal>
        </Container>
      </section>
      <PatientJourney />
      <AppointmentSection />
    </>
  )
}
