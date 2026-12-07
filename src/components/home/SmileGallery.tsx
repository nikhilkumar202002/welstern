import { siteConfig } from '../../data/siteConfig'
import BeforeAfter from '../common/BeforeAfter'
import Container from '../common/Container'
import PlaceholderTag from '../common/PlaceholderTag'
import Reveal from '../common/Reveal'

/**
 * Prepared for verified testimonials and consented before/after images only.
 * Until real assets are approved, the section shows labelled placeholders.
 */
export default function SmileGallery() {
  if (!siteConfig.features.smileGallery) return null
  return (
    <section aria-labelledby="stories-title" className="section-y border-t border-line bg-ivory">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 id="stories-title" className="text-display">Every Smile <br /><em className="text-gold-deep">Has a Story.</em></h2>
          <p className="mt-8 text-muted">This space is reserved for genuine patient stories and before-and-after images, shared only with each patient’s explicit consent.</p>
          <PlaceholderTag className="mt-8">Awaiting verified stories &amp; images</PlaceholderTag>
          <blockquote className="mt-10 border-l border-gold pl-6">
            <p className="font-serif text-2xl italic leading-snug text-forest/50">A verified patient testimonial will appear here.</p>
            <footer className="mt-3 text-[0.75rem] uppercase tracking-[0.2em] text-muted">Patient name · Treatment</footer>
          </blockquote>
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <Reveal><BeforeAfter label="Smile case placeholder · drag or use arrow keys to compare" /></Reveal>
          <Reveal delay={0.1} className="sm:mt-16"><BeforeAfter label="Second case placeholder" /></Reveal>
        </div>
      </Container>
    </section>
  )
}
