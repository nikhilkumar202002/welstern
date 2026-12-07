import { images } from '../../data/images'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'
import Reveal from '../common/Reveal'

const points = [
  { title: 'Thoughtful patient consultations', text: 'Time to talk, to listen, and to understand what matters to you before anything else.' },
  { title: 'Personalised treatment planning', text: 'Recommendations shaped around your oral health, your priorities and your pace.' },
  { title: 'A focus on comfort and wellbeing', text: 'A calm setting and clear communication, so that every visit feels considered.' },
]

export default function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="section-y bg-white">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <ParallaxImage image={images.aboutConsultation} sizes="(min-width:1024px) 38vw, 100vw" strength={14} className="aspect-[4/5] rounded-sm" />
          <div aria-hidden className="absolute -bottom-6 -right-6 hidden h-40 w-40 border-b border-r border-gold/60 md:block" />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h2 id="about-title" className="text-display">
              Where Dentistry Becomes <br className="hidden md:block" />
              <em className="text-gold-deep">an Art of Care.</em>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/85">
              At Weltstern Dental, we believe the most meaningful care is personal. Every smile carries its own story, and every patient deserves the time to be heard.
            </p>
            <p className="mt-5 max-w-xl text-muted">
              Guided by the values of the wider Weltstern family, our approach brings together modern dentistry and genuine attentiveness, so you feel comfortable, informed and confident at every stage.
            </p>
          </Reveal>
          <ol className="mt-12 border-t border-line">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                <span className="font-serif text-lg italic text-gold-deep">0{i + 1}</span>
                <div>
                  <h3 className="font-sans text-[1rem] font-medium text-forest">{p.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10"><Button variant="outline" to="/about" arrow>Discover Our Philosophy</Button></Reveal>
        </div>
      </Container>
    </section>
  )
}
