import { images } from '../../data/images'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'
import Reveal from '../common/Reveal'

/** Full-width parallax statement banner between editorial sections. */
export default function ParallaxBanner() {
  return (
    <section aria-label="Our philosophy" className="relative isolate flex min-h-[520px] items-center overflow-hidden text-ivory md:min-h-[640px] lg:min-h-[720px]">
      <ParallaxImage image={images.bannerQuote} strength={26} className="absolute inset-0 -z-20" imgClassName="object-[30%_center]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgba(9,44,37,0.93)_0%,rgba(9,44,37,0.75)_40%,rgba(9,44,37,0.1)_75%)]" />
      <Container className="flex justify-end py-24">
        <Reveal className="max-w-[760px]">
          {/* Three fixed lines from md up; natural wrapping on small phones */}
          <p className="font-serif text-[clamp(1.75rem,1rem+2.2vw,2.75rem)] leading-[1.15] text-ivory">
            <span className="md:block md:whitespace-nowrap">Every smile is <em className="font-medium text-gold-light">considered</em></span>{' '}
            <span className="md:block md:whitespace-nowrap"><em className="font-medium text-gold-light">individually,</em> with time, clarity</span>{' '}
            <span className="md:block md:whitespace-nowrap">and genuine care.</span>
          </p>
          <Button variant="outlineLight" to="/about" arrow className="mt-10">Discover Our Philosophy</Button>
        </Reveal>
      </Container>
    </section>
  )
}
