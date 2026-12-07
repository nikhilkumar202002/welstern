import { HeartPulse, MessageCircle, Route, type LucideIcon } from 'lucide-react'
import { images } from '../../data/images'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'
import Reveal from '../common/Reveal'

const points: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessageCircle, title: 'Thoughtful patient consultations', text: 'Time to talk, to listen, and to understand what matters to you before anything else.' },
  { icon: Route, title: 'Personalised treatment planning', text: 'Recommendations shaped around your oral health, your priorities and your pace.' },
  { icon: HeartPulse, title: 'A focus on comfort and wellbeing', text: 'A calm setting and clear communication, so that every visit feels considered.' },
]

export default function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="section-y bg-white">
      <Container>
        {/* Row 1: heading left, intro right — both columns share one baseline */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">About Weltstern Dental</p>
            <h2 id="about-title" className="mt-4 text-display">
              Where Dentistry Becomes <br className="hidden md:block" />
              <span className="text-gold-deep">an Art of Care.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-[1.0625rem] leading-normal text-ink/85">
              At Weltstern Dental, we believe the most meaningful care is personal. Every smile carries its own story, and every patient deserves the time to be heard.
            </p>
            <p className="mt-4 text-[1.0625rem] leading-normal text-muted">
              Guided by the values of the wider Weltstern family, our approach brings together modern dentistry and genuine attentiveness, so you feel comfortable, informed and confident at every stage.
            </p>
          </Reveal>
        </div>

        {/* Row 2: image and points, equal height */}
        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className="relative min-h-[360px] overflow-hidden rounded-md md:min-h-[460px] lg:col-span-6">
            <ParallaxImage image={images.aboutConsultation} sizes="(min-width:1024px) 46vw, 100vw" strength={14} className="absolute inset-0 h-full w-full" />
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <ol className="flex flex-1 flex-col gap-4">
              {points.map(({ icon: Icon, title, text }, i) => (
                <Reveal
                  as="li"
                  key={title}
                  delay={i * 0.08}
                  className="flex flex-1 items-start gap-5 rounded-md border border-line bg-ivory p-6 md:p-7"
                >
                  <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gold-deep">
                    <Icon className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-[1.125rem] leading-tight text-forest">{title}</h3>
                      <span aria-hidden className="text-[0.75rem] font-medium tracking-[0.18em] text-muted">0{i + 1}</span>
                    </div>
                    <p className="mt-2 text-[0.875rem] leading-normal text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="pt-2">
              <Button variant="outline" to="/about" arrow>Discover Our Philosophy</Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
