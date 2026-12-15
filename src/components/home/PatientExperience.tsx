import { Armchair, HeartHandshake, MessagesSquare, UserRound, type LucideIcon } from 'lucide-react'
import Button from '../common/Button'
import Container from '../common/Container'
import ImageReveal from '../common/ImageReveal'
import ParallaxImage from '../common/ParallaxImage'
import { images } from '../../data/images'
import Reveal from '../common/Reveal'

const values: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: UserRound, t: 'Personal attention', d: 'We listen to your concerns first and tailor every visit around you, never rushing you through.' },
  { icon: Armchair, t: 'Comfortable consultations', d: 'Relax in a calm, welcoming space with plenty of time to ask questions at your own pace.' },
  { icon: MessagesSquare, t: 'Clear communication', d: 'Every treatment option, step, and cost is explained upfront in simple, everyday language.' },
  { icon: HeartHandshake, t: 'Thoughtful follow-up', d: 'Our care continues after your visit—we check in to make sure you are healing comfortably.' },
]

export default function PatientExperience() {
  return (
    <section aria-labelledby="experience-title" className="section-y bg-beige/60">
      <Container>
        {/* Centred heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">The patient experience</p>
          <h2 id="experience-title" className="mt-4 text-display">
            A Different Kind <br />
            <span className="text-gold-deep">of Dental Experience.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-normal text-muted">
            From the moment you arrive, every detail is intended to help you feel at ease: a quiet welcome, time to talk, and care that continues after you leave.
          </p>
        </Reveal>

        {/* Staggered image row */}
        <div className="mt-14 grid grid-cols-2 items-center gap-4 md:gap-6 lg:mt-16 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-3 lg:self-end">
            <ImageReveal image={images.experienceMirror} sizes="(min-width:1024px) 22vw, 50vw" className="aspect-[4/5] rounded-lg" />
          </Reveal>
          <Reveal className="order-first col-span-2 lg:order-none lg:col-span-6">
            <ParallaxImage image={images.experienceLarge} sizes="(min-width:1024px) 48vw, 100vw" strength={14} className="aspect-[16/11] rounded-lg lg:aspect-[5/4]" />
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-3 lg:self-start">
            <ImageReveal image={images.experienceCare} sizes="(min-width:1024px) 22vw, 50vw" className="aspect-[4/5] rounded-lg" />
          </Reveal>
        </div>

        {/* Values row */}
        <dl className="mt-14 grid gap-px overflow-hidden rounded-lg bg-forest/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {values.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.06} className="bg-ivory p-6 md:p-8">
              <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-beige text-gold-deep">
                <Icon className="h-5 w-5" strokeWidth={1.4} />
              </span>
              <dt className="mt-6 font-serif text-[1.125rem] leading-tight text-forest">{t}</dt>
              <dd className="mt-2 text-[0.875rem] leading-normal text-muted">{d}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-12 flex justify-center">
          <Button variant="primary" to="/patient-experience" arrow>The Patient Experience</Button>
        </Reveal>
      </Container>
    </section>
  )
}
