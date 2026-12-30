import { faqs } from '../../data/faqs'
import Container from '../common/Container'
import FAQAccordion from '../common/FAQAccordion'
import Reveal from '../common/Reveal'

/** `marble` swaps the white background for the ivory marble texture. */
export default function FAQSection({ marble = false }: { marble?: boolean }) {
  return (
    <section aria-labelledby="faq-title" className={`section-y border-t border-line ${marble ? 'bg-cream' : 'bg-white'}`}>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 id="faq-title" className="text-display">A Little Clarity <br /><em className="text-gold-deep">Before Your Visit.</em></h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6"><FAQAccordion items={faqs} /></Reveal>
      </Container>
    </section>
  )
}
