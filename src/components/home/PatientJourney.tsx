import { ClipboardList, MessageCircle, Sparkles, Stethoscope, type LucideIcon } from 'lucide-react'
import { useBooking } from '../../hooks/useBooking'
import Button from '../common/Button'
import Container from '../common/Container'
import Reveal from '../common/Reveal'

const steps: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: MessageCircle, t: 'Initial Consultation', d: 'A relaxed first conversation about your concerns, history and goals.' },
  { icon: Stethoscope, t: 'Personalised Assessment', d: 'A careful examination, with findings explained clearly.' },
  { icon: ClipboardList, t: 'Treatment Planning', d: 'A clear look at your options side by side, so you have time to ask questions and choose what feels right.' },
  { icon: Sparkles, t: 'Treatment & Follow-up', d: 'Care delivered at a comfortable pace, with thoughtful follow-up.' },
]

export default function PatientJourney() {
  const { openBooking } = useBooking()

  return (
    <section aria-labelledby="journey-title" className="section-y bg-white">
      <Container>
        {/* Heading row: title left, intro + CTA right */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">Your patient journey</p>
            <h2 id="journey-title" className="mt-4 text-display">
              A Thoughtful Journey <br />
              <span className="text-gold-deep">Towards Your Smile.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1.0625rem] leading-normal text-muted">
              Four clear steps, each explained upfront so you always know where you stand and what comes next.
            </p>
            <Button className="mt-6" variant="primary" arrow onClick={() => openBooking()}>Start With a Consultation</Button>
          </Reveal>
        </div>

        {/* Steps: connected timeline of cards */}
        <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {/* connector line through the step markers (desktop) */}
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[50px] hidden h-px bg-gold/40 lg:block" />

          {steps.map(({ icon: Icon, t, d }, i) => (
            <Reveal
              as="li"
              key={t}
              delay={i * 0.08}
              className="group relative flex flex-col rounded-lg border border-line bg-ivory p-6 text-forest transition-colors duration-300 ease-lux hover:border-forest hover:bg-forest md:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden
                  className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gold-deep ring-8 ring-ivory transition-colors duration-300 ease-lux group-hover:bg-gold group-hover:text-forest-deep group-hover:ring-forest"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <span aria-hidden className="text-[0.75rem] font-medium tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-gold-light">
                  Step {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-8 font-serif text-[1.125rem] leading-tight text-forest transition-colors duration-300 group-hover:text-ivory">{t}</h3>
              <p className="mt-2 text-[0.875rem] leading-normal text-muted transition-colors duration-300 group-hover:text-ivory/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
