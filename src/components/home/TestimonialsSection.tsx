import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import Container from '../common/Container'
import Reveal from '../common/Reveal'

/**
 * Real reviews from the public Google listing of the Bengaluru clinic
 * (Weltstern & Dezy Dental Clinic), copied on 30 December 2026. All are 5 stars.
 * Wording is the reviewer's own; "…" marks where a review has been shortened.
 */
const source = 'Google review · Bengaluru'
const testimonials = [
  { quote: 'Dr. Anushka managed the entire treatment with patience and expertise. She took the time to explain each step and addressed all my concerns. The clinic staff are welcoming, well-organized and professional.', name: 'Raghunandan B' },
  { quote: 'One of the best dental clinics in Bangalore – very clean and hygienic with excellent doctors, friendly staff, modern equipment, and top-quality treatment. The prices are also very reasonable for the level of care provided. Highly recommended!', name: 'Syed Ashyum' },
  { quote: 'My dental experience was very good. … Dr Anushka was a great professional and did the dental work with no pain.', name: 'Zain Ahmed' },
  { quote: '… this time Doctor Anushka treated it… again doing the best job!!!', name: 'C. Nithyashree' },
  { quote: 'Very good experiences. … thanks once again.', name: 'Sumaiya Sarvath' },
]

export default function TestimonialsSection() {
  const track = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [active, setActive] = useState(0)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    const card = el.firstElementChild as HTMLElement | null
    if (card) {
      const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
      setActive(Math.min(testimonials.length - 1, Math.round(el.scrollLeft / step)))
    }
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scrollToIndex = (i: number) => {
    const el = track.current
    const card = el?.children[i] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }
  const go = (dir: 1 | -1) => scrollToIndex(Math.max(0, Math.min(testimonials.length - 1, active + dir)))

  const navBtn = 'flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30'

  return (
    <section aria-labelledby="testimonials-title" className="section-y overflow-hidden bg-cream">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">Testimonials</p>
            <h2 id="testimonials-title" className="mt-4 text-display">
              Kind Words <br />
              <span className="text-gold-deep">From Our Patients.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex gap-3 lg:col-span-5 lg:justify-end">
            <button type="button" aria-label="Previous testimonial" onClick={() => go(-1)} disabled={!canPrev} className={navBtn}>
              <ArrowLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <button type="button" aria-label="Next testimonial" onClick={() => go(1)} disabled={!canNext} className={navBtn}>
              <ArrowRight className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12 lg:mt-16">
          <ul
            ref={track}
            onScroll={update}
            aria-label="Patient testimonials"
            className="-mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t, i) => (
              <li
                key={i}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${testimonials.length}`}
                className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
              >
                <figure className="flex h-full flex-col justify-between gap-10 rounded-lg bg-white p-8 md:p-10 lg:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-beige text-gold-deep">
                        <Quote className="h-5 w-5" strokeWidth={1.4} />
                      </span>
                      <span className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} aria-hidden className="h-4 w-4 fill-current" strokeWidth={0} />
                        ))}
                      </span>
                    </div>
                    <blockquote className="mt-8 font-serif text-[1.25rem] leading-snug lg:text-[1.125rem] text-forest">“{t.quote}”</blockquote>
                  </div>
                  <figcaption className="border-t border-forest/10 pt-5">
                    <p className="font-serif text-[1.125rem] leading-tight text-forest">{t.name}</p>
                    <p className="mt-1 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold-deep">{source}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === active}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gold-deep' : 'w-1.5 bg-forest/20 hover:bg-forest/40'}`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
