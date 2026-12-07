import { doctors } from '../../data/doctors'
import Button from '../common/Button'
import Container from '../common/Container'
import DoctorCard from '../common/DoctorCard'
import Reveal from '../common/Reveal'

export default function SpecialistsSection() {
  return (
    <section aria-labelledby="team-title" className="section-y border-t border-line bg-ivory">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">Our specialists</p>
            <h2 id="team-title" className="mt-4 text-display">
              Expertise with <br />
              <span className="text-gold-deep">a Personal Touch.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1.0625rem] leading-normal text-muted">Our specialists will be introduced here with their portraits, qualifications and areas of focus once profiles have been confirmed.</p>
            <Button variant="text" to="/specialists" arrow className="mt-3 !min-h-0">Meet the Team</Button>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {doctors.map((d, i) => (
            <Reveal as="li" key={d.id} delay={i * 0.08}><DoctorCard doctor={d} index={i} /></Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
