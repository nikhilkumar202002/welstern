import { siteConfig } from '../../data/siteConfig'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'
import { images } from '../../data/images'
import PlaceholderTag from '../common/PlaceholderTag'
import Reveal from '../common/Reveal'

const items = [
  { t: 'Pre-visit consultation', d: 'An initial conversation before you travel, to understand your needs.' },
  { t: 'Treatment coordination', d: 'A clear outline of what to expect during your time with us.' },
  { t: 'Appointment planning', d: 'Visits arranged thoughtfully around your schedule.' },
  { t: 'Follow-up communication', d: 'Staying in touch once you have returned home.' },
]

export default function InternationalPatients() {
  if (!siteConfig.features.internationalPatients) return null
  return (
    <section aria-labelledby="intl-title" className="section-y bg-white">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6 lg:order-2 lg:col-start-7">
          <h2 id="intl-title" className="text-display">Exceptional Care, <br /><em className="text-gold-deep">Wherever You Call Home.</em></h2>
          <p className="mt-8 max-w-lg text-muted">For patients visiting from abroad, we aim to make planning straightforward and communication clear, before, during and after your visit.</p>
          <ul className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2">
            {items.map((it) => (
              <li key={it.t} className="border-b border-line py-5">
                <h3 className="font-sans text-[1rem] font-medium text-forest">{it.t}</h3>
                <p className="mt-1.5 text-[0.9rem] text-muted">{it.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button variant="outline" to="/international-patients" arrow>Plan Your Visit</Button>
            <PlaceholderTag>Service to be confirmed</PlaceholderTag>
          </div>
        </Reveal>
        <Reveal className="lg:order-1 lg:col-span-5">
          <ParallaxImage image={images.internationalPortrait} sizes="(min-width:1024px) 38vw, 100vw" strength={14} className="aspect-[4/5] rounded-sm" />
        </Reveal>
      </Container>
    </section>
  )
}
