import { treatments } from '../../data/treatments'
import Button from '../common/Button'
import Container from '../common/Container'
import Reveal from '../common/Reveal'
import TreatmentCard from '../common/TreatmentCard'

export default function TreatmentsSection() {
  const featured = treatments.filter((t) => t.featured)
  return (
    <section aria-labelledby="treatments-title" className="section-y bg-ivory">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 id="treatments-title" className="text-display">Expert Care for <br className="hidden sm:block" /><em className="text-gold-deep">Every Kind of Smile.</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-muted">Explore personalised dental treatments designed around your oral health, comfort, and individual goals.</p>
            <Button variant="text" to="/treatments" arrow className="mt-4">Explore All Treatments</Button>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-10">
          {featured.map((t, i) => (
            <Reveal as="li" key={t.slug} delay={(i % 3) * 0.08} className={i % 3 === 1 ? 'lg:translate-y-10' : ''}>
              <TreatmentCard treatment={t} index={i} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-20 text-[0.78rem] text-muted lg:mt-28">Treatment list proposed for the preview · subject to clinic confirmation.</p>
      </Container>
    </section>
  )
}
