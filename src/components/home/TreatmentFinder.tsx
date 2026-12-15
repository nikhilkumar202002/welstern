import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AlignHorizontalSpaceAround, ArrowUpRight, CalendarCheck, Puzzle, Smile, Zap, type LucideIcon } from 'lucide-react'
import { getTreatment } from '../../data/treatments'
import { images, type SiteImage } from '../../data/images'
import { useBooking } from '../../hooks/useBooking'
import Button from '../common/Button'
import Container from '../common/Container'
import Reveal from '../common/Reveal'
import ImageReveal from '../common/ImageReveal'
import ArtFrame from '../common/ArtFrame'

// `images` swaps in a different photo for a suggested treatment on this tab only
type Option = { id: string; icon: LucideIcon; label: string; note: string; slugs: string[]; images?: Record<string, SiteImage> }

const options: Option[] = [
  { id: 'smile', icon: Smile, label: 'I want to improve my smile', note: 'Cosmetic options are always discussed in the context of your oral health and personal goals.', slugs: ['cosmetic-dentistry', 'orthodontics'], images: { 'cosmetic-dentistry': images.sCosmetic2, orthodontics: images.sOrtho2 } },
  { id: 'missing', icon: Puzzle, label: 'I have missing teeth', note: 'There are several ways to replace missing teeth. Your dentist will explain which may be suitable.', slugs: ['restorative-dentistry', 'cosmetic-dentistry'], images: { 'restorative-dentistry': images.sRestorative2, 'cosmetic-dentistry': images.sCosmetic3 } },
  { id: 'straight', icon: AlignHorizontalSpaceAround, label: 'I want straighter teeth', note: 'Alignment options depend on your bite and lifestyle, and are explained side by side.', slugs: ['orthodontics', 'cosmetic-dentistry'], images: { 'cosmetic-dentistry': images.sCosmetic4 } },
  { id: 'discomfort', icon: Zap, label: 'I have tooth discomfort', note: 'Discomfort can have many causes. An examination is the right first step to understand yours.', slugs: ['emergency-dental-care', 'restorative-dentistry', 'general-dentistry'] },
  { id: 'checkup', icon: CalendarCheck, label: 'I need a routine check-up', note: 'Regular check-ups help keep your teeth and gums healthy and concerns small.', slugs: ['general-dentistry', 'pediatric-dentistry'] },
]

const tones = ['beige', 'sage', 'ivory'] as const

export default function TreatmentFinder() {
  const [active, setActive] = useState(options[0].id)
  const { openBooking } = useBooking()
  const current = options.find((o) => o.id === active)!
  const suggestions = current.slugs.map(getTreatment).filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <section aria-labelledby="finder-title" className="section-y bg-cream">
      <Container>
        {/* Heading row: title left, intro right */}
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-deep">Treatment finder</p>
            <h2 id="finder-title" className="mt-4 text-display">
              How Can We Help <span className="text-gold-deep">You Smile?</span>
            </h2>
          </div>
          <p className="max-w-md text-[1.0625rem] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Choose what feels closest to your situation to see where a conversation might begin.
          </p>
        </Reveal>

        {/* Option tiles */}
        <fieldset className="mt-12 lg:mt-14">
          <legend className="sr-only">What brings you to us?</legend>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {options.map((o, i) => {
              const selected = o.id === active
              const Icon = o.icon
              return (
                <label
                  key={o.id}
                  className={`group relative flex min-h-[150px] cursor-pointer flex-col justify-between rounded-lg border p-5 transition-all duration-300 ease-lux has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold md:min-h-[170px] md:p-6 ${
                    i === options.length - 1 ? 'col-span-2 md:col-span-1' : ''
                  } ${selected ? 'border-forest bg-forest text-ivory shadow-[0_18px_40px_-24px_rgba(9,44,37,0.6)]' : 'border-line bg-white text-forest hover:-translate-y-0.5 hover:border-gold/60'}`}
                >
                  <input type="radio" name="finder" value={o.id} checked={selected} onChange={() => setActive(o.id)} className="sr-only" />
                  <span className="flex items-start justify-between">
                    <span aria-hidden className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 ${selected ? 'bg-gold/20 text-gold-light' : 'bg-ivory text-gold-deep group-hover:bg-beige'}`}>
                      <Icon className="h-5 w-5" strokeWidth={1.4} />
                    </span>
                  </span>
                  <span className="mt-6 font-serif text-[1.0625rem] leading-snug md:text-[1.125rem]">{o.label}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        {/* Result panel */}
        <div className="mt-4 overflow-hidden rounded-lg bg-white lg:mt-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 p-6 md:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12"
            >
              <div className="flex flex-col lg:col-span-4">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.22em] text-gold-deep">Where we might begin</p>
                <h3 className="mt-4 font-serif text-[1.5rem] leading-snug text-forest">{current.label}</h3>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{current.note}</p>
                <div className="mt-8">
                  <Button arrow onClick={() => openBooking(suggestions[0]?.slug)}>Book a Consultation</Button>
                </div>
                <p className="mt-auto pt-8 text-[0.8rem] leading-relaxed text-muted">
                  This guide is for orientation only and is not a diagnosis. Your dentist will advise you after an examination.
                </p>
              </div>

              <ul className={`grid gap-6 sm:grid-cols-2 lg:col-span-8 ${suggestions.length > 2 ? 'xl:grid-cols-3' : ''}`}>
                {suggestions.map((t, i) => {
                  const image = current.images?.[t.slug] ?? t.image
                  return (
                  <li key={t.slug}>
                    <Link to={`/treatments/${t.slug}`} className="group block h-full focus-visible:outline-offset-4">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-beige">
                        {image ? (
                          <ImageReveal image={image} className="h-full" sizes="(min-width:1280px) 20vw, (min-width:640px) 40vw, 100vw" zoomOnHover />
                        ) : (
                          <ArtFrame label={t.imageNote} tone={tones[i % 3]} className="h-full transition-transform duration-700 ease-lux group-hover:scale-[1.03]" />
                        )}
                        <span aria-hidden className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest transition-all duration-300 ease-lux group-hover:bg-forest group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-lux group-hover:rotate-45" strokeWidth={1.5} />
                        </span>
                      </div>
                      <h4 className="mt-4 font-serif text-[1.125rem] leading-snug text-forest transition-colors group-hover:text-gold-deep">{t.name}</h4>
                      <p className="mt-1.5 text-[0.875rem] leading-relaxed text-muted">{t.short}</p>
                    </Link>
                  </li>
                  )
                })}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  )
}
