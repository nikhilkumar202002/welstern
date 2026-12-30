import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import Container from '../common/Container'
import Reveal from '../common/Reveal'

/**
 * Real reviews from the clinics' public Google listings, copied on 30 December 2026:
 * Kochi (Weltstern Dental) and Bengaluru (Weltstern & Dezy Dental Clinic).
 * Wording and star ratings are the reviewer's own; "…" marks where a review has been shortened.
 */
const testimonials: { quote: string; name: string; clinic: 'Kochi' | 'Bengaluru'; stars: number }[] = [
  { quote: 'I had a great experience at Weltstern Dental Clinic. … The staff were very friendly and helpful, making the whole process comfortable. The quality of treatment was excellent, and the prices were also very affordable.', name: 'Shamila Hassan', clinic: 'Kochi', stars: 5 },
  { quote: 'Dr. Anushka managed the entire treatment with patience and expertise. She took the time to explain each step and addressed all my concerns. The clinic staff are welcoming, well-organized and professional.', name: 'Raghunandan B', clinic: 'Bengaluru', stars: 5 },
  { quote: 'From the very beginning, the entire team was extremely professional, kind, patient, and welcoming. … Traveling from Oman to Kerala for our dental treatment was definitely worth it!', name: 'Suaad Al Rawahi', clinic: 'Kochi', stars: 4 },
  { quote: 'One of the best dental clinics in Bangalore – very clean and hygienic with excellent doctors, friendly staff, modern equipment, and top-quality treatment. The prices are also very reasonable for the level of care provided. Highly recommended!', name: 'Syed Ashyum', clinic: 'Bengaluru', stars: 5 },
  { quote: '… I am truly grateful for the exceptional care I received from everyone here. … The receptionists and doctors were consistently professional, kind, and lovely.', name: 'AW', clinic: 'Kochi', stars: 5 },
  { quote: 'My dental experience was very good. … Dr Anushka was a great professional and did the dental work with no pain.', name: 'Zain Ahmed', clinic: 'Bengaluru', stars: 5 },
  { quote: 'Highly recommend. … All the procedures were well explained and the communication was clear and excellent.', name: 'Munsif Ali', clinic: 'Kochi', stars: 5 },
  { quote: '… this time Doctor Anushka treated it… again doing the best job!!!', name: 'C. Nithyashree', clinic: 'Bengaluru', stars: 5 },
  { quote: 'We are very happy with the services. Thank you very much.', name: 'Aiminath Nashidha', clinic: 'Kochi', stars: 5 },
  { quote: 'Very good experiences. … thanks once again.', name: 'Sumaiya Sarvath', clinic: 'Bengaluru', stars: 5 },
]

export default function TestimonialsSection() {
  const track = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  // One dot per screenful of cards, so there are never more dots than places to scroll to
  const [perPage, setPerPage] = useState(1)
  const [active, setActive] = useState(0)
  const pages = Math.ceil(testimonials.length / perPage)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setCanNext(!atEnd)
    const card = el.firstElementChild as HTMLElement | null
    if (card) {
      const gap = parseFloat(getComputedStyle(el).columnGap || '0')
      const step = card.offsetWidth + gap
      const visible = Math.max(1, Math.round((el.clientWidth + gap) / step))
      const last = Math.ceil(testimonials.length / visible) - 1
      setPerPage(visible)
      setActive(atEnd ? last : Math.min(last, Math.round(el.scrollLeft / (step * visible))))
    }
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scrollToPage = (page: number) => {
    const el = track.current
    const card = el?.children[page * perPage] as HTMLElement | undefined
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }
  const go = (dir: 1 | -1) => scrollToPage(Math.max(0, Math.min(pages - 1, active + dir)))

  const navBtn = 'flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-ivory disabled:pointer-events-none disabled:opacity-30'

  return (
    <section aria-labelledby="testimonials-title" className="section-y overflow-hidden bg-cream">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[0.75rem] font-medium uppercase text-gold-deep">Testimonials</p>
            <h2 id="testimonials-title" className="mt-4 text-display">
              Kind Words <br />
              <span className="text-gold-deep">From Our Patients.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex gap-3 lg:col-span-5 lg:justify-end">
            <button type="button" aria-label="Previous testimonials" onClick={() => go(-1)} disabled={!canPrev} className={navBtn}>
              <ArrowLeft className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <button type="button" aria-label="Next testimonials" onClick={() => go(1)} disabled={!canNext} className={navBtn}>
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
                      <span className="flex gap-0.5 text-gold" aria-label={`${t.stars} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} aria-hidden className={`h-4 w-4 fill-current ${s < t.stars ? '' : 'opacity-25'}`} strokeWidth={0} />
                        ))}
                      </span>
                    </div>
                    <blockquote className="mt-8 font-serif text-[1.25rem] leading-snug lg:text-[1.125rem] text-forest">“{t.quote}”</blockquote>
                  </div>
                  <figcaption className="border-t border-forest/10 pt-5">
                    <p className="font-serif text-[1.125rem] leading-tight text-forest">{t.name}</p>
                    <p className="mt-1 text-[0.75rem] font-medium uppercase text-gold-deep">Google · {t.clinic}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonials page ${i + 1} of ${pages}`}
              aria-current={i === active}
              onClick={() => scrollToPage(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-gold-deep' : 'w-1.5 bg-forest/20 hover:bg-forest/40'}`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
