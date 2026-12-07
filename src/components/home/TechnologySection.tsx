import { images } from '../../data/images'
import Button from '../common/Button'
import Container from '../common/Container'
import ImageReveal from '../common/ImageReveal'
import ParallaxImage from '../common/ParallaxImage'
import PlaceholderTag from '../common/PlaceholderTag'
import Reveal from '../common/Reveal'

const topics = [
  { t: 'Digital smile planning', d: 'Visual planning tools that help you understand proposed changes before you decide.' },
  { t: 'Intraoral scanning', d: 'A comfortable digital alternative to many traditional impressions.' },
  { t: 'Precision dentistry', d: 'Careful, measured techniques with attention to the smallest detail.' },
  { t: 'Modern treatment techniques', d: 'Contemporary approaches chosen for comfort and long-term care.' },
]

export default function TechnologySection() {
  return (
    <section aria-labelledby="tech-title" className="section-y bg-white">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 id="tech-title" className="text-display">Modern Dentistry. <br className="hidden sm:block" /><em className="text-gold-deep">Thoughtfully Delivered.</em></h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-muted">Technology is only as valuable as the care behind it. We use it to plan with greater clarity and to help you understand every step.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ParallaxImage image={images.technology} sizes="(min-width:1024px) 56vw, 100vw" strength={16} className="aspect-[3/2] rounded-sm" />
          </div>
          <div className="flex flex-col lg:col-span-5">
            <div className="grid grid-cols-[0.9fr_1.1fr] items-end gap-6">
              <ImageReveal image={images.technologyDetail} sizes="(min-width:1024px) 18vw, 45vw" className="aspect-square rounded-sm" />
              <div className="pb-1">
                <p className="font-serif text-[1.35rem] italic leading-snug text-forest">Every instrument in service of a calmer, clearer visit.</p>
                <PlaceholderTag className="mt-5">Equipment subject to confirmation</PlaceholderTag>
              </div>
            </div>
            <ul className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {topics.map((tp, i) => (
                <Reveal as="li" key={tp.t} delay={i * 0.06} className="border-b border-line py-6">
                  <h3 className="font-serif text-[1.35rem] leading-tight text-forest">{tp.t}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{tp.d}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8"><Button variant="text" to="/technology" arrow>Explore Our Approach</Button></Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
