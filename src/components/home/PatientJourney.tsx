import Container from '../common/Container'
import Reveal from '../common/Reveal'

const steps = [
  { t: 'Initial Consultation', d: 'A relaxed first conversation about your concerns, history and goals.' },
  { t: 'Personalised Assessment', d: 'A careful examination, with findings explained clearly.' },
  { t: 'Treatment Planning', d: 'Options presented side by side, with time to consider them.' },
  { t: 'Treatment & Follow-up', d: 'Care delivered at your pace, with thoughtful aftercare.' },
]

export default function PatientJourney() {
  return (
    <section aria-labelledby="journey-title" className="section-y bg-white">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="journey-title" className="text-display">A Thoughtful Journey <br /><em className="text-gold-deep">Towards Your Smile.</em></h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-0 lg:mt-24 lg:grid-cols-4 lg:gap-10">
          <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-gold/50 lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.1} className="relative pb-12 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14">
              <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border border-gold bg-white lg:top-0">
                <span className="absolute inset-[4px] rounded-full bg-gold" />
              </span>
              <span className="font-serif text-5xl italic leading-none text-gold/80">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-[1.6rem] leading-tight text-forest">{s.t}</h3>
              <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
