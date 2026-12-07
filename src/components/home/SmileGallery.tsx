import { Quote } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import BeforeAfter from '../common/BeforeAfter'
import Container from '../common/Container'
import Reveal from '../common/Reveal'

/**
 * Prepared for verified testimonials and consented before/after images only.
 * Until real assets are approved, the comparisons show labelled art frames.
 */
export default function SmileGallery() {
  if (!siteConfig.features.smileGallery) return null
  return (
    <section aria-labelledby="stories-title" className="section-y border-t border-line bg-ivory">
      <Container>
        {/* Heading row: title left, intro right, sharing one baseline */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">Smile stories</p>
            <h2 id="stories-title" className="mt-4 text-display">
              Every Smile <br />
              <span className="text-gold-deep">Has a Story.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1.0625rem] leading-normal text-muted">
              Genuine patient stories and before-and-after images, shared only with each patient’s explicit consent.
            </p>
          </Reveal>
        </div>

        {/* Content row: two comparisons + testimonial, equal height */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <BeforeAfter label="Case 01" aspect="aspect-[4/5]" captionInside />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <BeforeAfter label="Case 02" aspect="aspect-[4/5]" captionInside />
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-4">
            <blockquote className="flex h-full flex-col justify-between gap-10 rounded-md bg-forest p-8 text-ivory md:p-10">
              <div>
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                  <Quote className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <p className="mt-8 font-serif text-[1.5rem] leading-tight text-ivory/90">
                  A verified patient testimonial will appear here.
                </p>
              </div>
              <footer className="border-t border-ivory/15 pt-5">
                <p className="font-serif text-[1.125rem] leading-tight text-ivory">Patient name</p>
                <p className="mt-1 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold-light">Treatment</p>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
