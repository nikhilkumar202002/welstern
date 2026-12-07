import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { treatments } from '../../data/treatments'
import Logo from '../common/Logo'
import Button from '../common/Button'
import { pauseScroll, resumeScroll } from '../../lib/smoothScroll'

type Props = { open: boolean; onClose: () => void; onBook: () => void }

export default function MobileMenu({ open, onClose, onBook }: Props) {
  const [showTreatments, setShowTreatments] = useState(false)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    pauseScroll()
    document.body.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => { resumeScroll(); document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="absolute inset-0 bg-forest-deep/40" onClick={onClose} aria-hidden />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/30 bg-forest px-5 py-4 sm:px-8">
              <Logo dark compact />
              <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full text-gold-light hover:bg-white/10">
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>
            <nav aria-label="Mobile" data-lenis-prevent className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              <ul>
                {siteConfig.nav.map((item) =>
                  item.to === '/treatments' ? (
                    <li key={item.to} className="border-b border-line">
                      <button type="button" aria-expanded={showTreatments} onClick={() => setShowTreatments((s) => !s)} className="flex w-full items-center justify-between py-4 font-serif text-[1.75rem] text-forest">
                        {item.label}
                        <ChevronDown aria-hidden className={`h-5 w-5 transition-transform duration-300 ${showTreatments ? 'rotate-180' : ''}`} strokeWidth={1.3} />
                      </button>
                      {showTreatments && (
                        <ul className="pb-4 pl-1">
                          <li><NavLink to="/treatments" onClick={onClose} className="block py-2 text-[0.95rem] font-medium text-gold-deep">All treatments</NavLink></li>
                          {treatments.map((t) => (
                            <li key={t.slug}><NavLink to={`/treatments/${t.slug}`} onClick={onClose} className="block py-2 text-[0.95rem] text-ink/80">{t.name}</NavLink></li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={item.to} className="border-b border-line">
                      <NavLink to={item.to} end onClick={onClose} className={({ isActive }) => `block py-4 font-serif text-[1.75rem] ${isActive ? 'italic text-gold-deep' : 'text-forest'}`}>
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
              <ul className="mt-6 space-y-1">
                {siteConfig.secondaryNav.filter((n) => n.to !== '/book').map((n) => (
                  <li key={n.to}><NavLink to={n.to} onClick={onClose} className="block py-2 text-[0.8rem] font-medium uppercase tracking-[0.16em] text-muted">{n.label}</NavLink></li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-line p-5 sm:p-8">
              <Button className="w-full" arrow onClick={() => { onClose(); onBook() }}>Book a Consultation</Button>
              <p className="mt-4 text-center text-[0.7rem] uppercase tracking-[0.24em] text-muted">Part of Weltstern</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
