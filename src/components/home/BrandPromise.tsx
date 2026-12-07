import { ClipboardPen, Crosshair, HandHeart, UserRound } from 'lucide-react'
import Container from '../common/Container'
import Reveal from '../common/Reveal'

const values = [
  { icon: UserRound, title: 'Personalised Dental Care', text: 'Care that begins with listening to you.' },
  { icon: Crosshair, title: 'Precision & Attention to Detail', text: 'Considered work, carried out with care.' },
  { icon: HandHeart, title: 'Patient-first Experience', text: 'Comfort and clarity at every visit.' },
  { icon: ClipboardPen, title: 'Thoughtful Treatment Planning', text: 'Options explained, never rushed.' },
]

export default function BrandPromise() {
  return (
    <section aria-label="Our promise" className="border-b border-line bg-white">
      <Container>
        <ul className="grid divide-line sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className={`flex gap-5 border-line py-9 sm:px-8 lg:py-14 ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i === 2 ? 'sm:border-t lg:border-t-0' : ''} ${i === 3 ? 'sm:border-t lg:border-t-0' : ''} ${i % 2 === 0 ? 'sm:pl-0 lg:pl-8' : ''} ${i === 0 ? 'lg:!pl-0' : ''}`}>
              <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-gold" strokeWidth={1.1} />
              <div>
                <h2 className="font-serif text-[1.3rem] leading-tight text-forest">{title}</h2>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
