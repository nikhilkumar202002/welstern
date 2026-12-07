import Button from '../common/Button'
import Container from '../common/Container'
import ImageReveal from '../common/ImageReveal'
import ParallaxImage from '../common/ParallaxImage'
import { images } from '../../data/images'
import Reveal from '../common/Reveal'

const values = [
  { t: 'Personal attention', d: 'You are seen as a person first, never simply an appointment.' },
  { t: 'Comfortable consultations', d: 'An unhurried pace and a calm, welcoming setting.' },
  { t: 'Clear communication', d: 'Options, steps and costs explained in plain language.' },
  { t: 'Thoughtful follow-up', d: 'We stay in touch after treatment to see how you are.' },
]

export default function PatientExperience() {
  return (
    <section aria-labelledby="experience-title" className="section-y bg-beige/60">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="experience-title" className="text-display">A Different Kind <br /><em className="text-gold-deep">of Dental Experience.</em></h2>
              <p className="mt-8 max-w-md text-muted">From the moment you arrive, every detail is intended to help you feel at ease: a quiet welcome, time to talk, and care that continues after you leave.</p>
            </Reveal>
            <dl className="mt-12 grid gap-x-8 sm:grid-cols-2">
              {values.map((v, i) => (
                <Reveal key={v.t} delay={i * 0.06} className="border-t border-forest/15 py-6">
                  <dt className="font-serif text-[1.35rem] text-forest">{v.t}</dt>
                  <dd className="mt-2 text-[0.92rem] leading-relaxed text-muted">{v.d}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal className="mt-6"><Button variant="outline" to="/patient-experience" arrow>The Patient Experience</Button></Reveal>
          </div>

          <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-4 md:gap-6 lg:col-span-7 lg:col-start-6">
            <Reveal className="col-span-6"><ParallaxImage image={images.experienceLarge} sizes="(min-width:1024px) 55vw, 100vw" strength={14} className="aspect-[16/10] rounded-sm" /></Reveal>
            <Reveal delay={0.08} className="col-span-3"><ImageReveal image={images.experienceMirror} sizes="(min-width:1024px) 27vw, 50vw" className="aspect-[4/5] rounded-sm" /></Reveal>
            <Reveal delay={0.16} className="col-span-3 mt-10 md:mt-16"><ImageReveal image={images.experienceCare} sizes="(min-width:1024px) 27vw, 50vw" className="aspect-[4/5] rounded-sm" /></Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
