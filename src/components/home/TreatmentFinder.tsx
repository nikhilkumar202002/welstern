import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { getTreatment } from '../../data/treatments'
import { useBooking } from '../../hooks/useBooking'
import Button from '../common/Button'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

const options = [
  { id: 'smile', label: 'I want to improve my smile', note: 'Cosmetic options are always discussed in the context of your oral health and personal goals.', slugs: ['digital-smile-design', 'veneers-and-crowns', 'teeth-whitening'] },
  { id: 'missing', label: 'I have missing teeth', note: 'There are several ways to replace missing teeth. Your dentist will explain which may be suitable.', slugs: ['dental-implants', 'veneers-and-crowns'] },
  { id: 'straight', label: 'I want straighter teeth', note: 'Alignment options depend on your bite and lifestyle, and are explained side by side.', slugs: ['orthodontics-and-aligners', 'digital-smile-design'] },
  { id: 'discomfort', label: 'I have tooth discomfort', note: 'Discomfort can have many causes. An examination is the right first step to understand yours.', slugs: ['root-canal-treatment', 'preventive-check-ups'] },
  { id: 'checkup', label: 'I need a routine dental check-up', note: 'Regular check-ups help keep your teeth and gums healthy and concerns small.', slugs: ['preventive-check-ups', 'teeth-whitening'] },
]

export default function TreatmentFinder() {
  const [active, setActive] = useState(options[0].id)
  const { openBooking } = useBooking()
  const current = options.find((o) => o.id === active)!
  const suggestions = current.slugs.map(getTreatment).filter(Boolean)

  return (
    <section aria-labelledby="finder-title" className="section-y bg-white">
      <Container>
        <SectionHeading title={<span id="finder-title">How Can We Help <em className="text-gold-deep">You Smile?</em></span>} intro="Choose what feels closest to your situation to see where a conversation might begin." />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <fieldset className="lg:col-span-6">
            <legend className="sr-only">What brings you to us?</legend>
            <div className="border-t border-line">
              {options.map((o) => {
                const selected = o.id === active
                return (
                  <label key={o.id} className={`group flex min-h-[64px] cursor-pointer items-center justify-between gap-6 border-b border-line py-5 pr-2 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold ${selected ? 'text-forest' : 'text-ink/70 hover:text-forest'}`}>
                    <input type="radio" name="finder" value={o.id} checked={selected} onChange={() => setActive(o.id)} className="sr-only" />
                    <span className="flex items-center gap-5">
                      <span aria-hidden className={`h-px transition-all duration-500 ease-lux ${selected ? 'w-10 bg-gold' : 'w-4 bg-line group-hover:w-6 group-hover:bg-gold/60'}`} />
                      <span className={`font-serif text-[1.45rem] leading-tight md:text-[1.75rem] ${selected ? 'italic' : ''}`}>{o.label}</span>
                    </span>
                    <span aria-hidden className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${selected ? 'border-forest bg-forest text-white' : 'border-line text-transparent'}`}>
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div className="lg:col-span-5 lg:col-start-8" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-sm bg-ivory p-8 md:p-10"
              >
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-deep">You may wish to explore</p>
                <ul className="mt-6 space-y-1">
                  {suggestions.map((t) => (
                    <li key={t!.slug}>
                      <Link to={`/treatments/${t!.slug}`} className="group flex items-center justify-between gap-4 border-b border-line py-4">
                        <span>
                          <span className="block font-serif text-2xl text-forest group-hover:text-gold-deep">{t!.name}</span>
                          <span className="mt-1 block text-[0.9rem] text-muted">{t!.short}</span>
                        </span>
                        <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-forest transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.3} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.95rem] text-muted">{current.note}</p>
                <Button className="mt-8" arrow onClick={() => openBooking(suggestions[0]?.slug)}>Book a Consultation</Button>
                <p className="mt-6 text-[0.78rem] text-muted">This guide is for orientation only and is not a diagnosis. Your dentist will advise you after an examination.</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
