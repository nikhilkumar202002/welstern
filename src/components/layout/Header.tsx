import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { useScrolled } from '../../hooks/useScrolled'
import { useBooking } from '../../hooks/useBooking'
import Logo from '../common/Logo'
import Button from '../common/Button'
import Container from '../common/Container'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'

const navLink = 'relative whitespace-nowrap py-2 text-[0.88rem] xl:text-[0.9rem] transition-colors duration-300'

export default function Header() {
  const scrolled = useScrolled(40)
  const { openBooking } = useBooking()
  const location = useLocation()
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const closeTimer = useRef<number>()

  useEffect(() => { setMega(false); setMobile(false) }, [location.pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const openMega = () => { window.clearTimeout(closeTimer.current); setMega(true) }
  const scheduleClose = () => { closeTimer.current = window.setTimeout(() => setMega(false), 160) }
  const inTreatments = location.pathname.startsWith('/treatments')

  return (
    <>
      <a href="#main" className="sr-only z-[90] rounded-full bg-forest px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>

      {/* Slim top bar: scrolls away naturally */}
      <div className="hidden border-b border-gold/30 bg-forest-deep text-ivory lg:block">
        <Container className="flex h-11 items-center justify-between text-[0.8rem] font-medium">
          <p className="flex items-center gap-4 uppercase">
            <span className="text-gold-light">Weltstern</span>
            <span aria-hidden className="h-3 w-px bg-ivory/40" />
            <span className="flex gap-3">
              {siteConfig.divisions.map((d) => (
                <span key={d.label} className={d.current ? 'text-ivory' : 'text-ivory/75'} aria-current={d.current ? 'true' : undefined}>{d.label}</span>
              ))}
            </span>
          </p>
          <div className="flex items-center gap-6 uppercase">
            {siteConfig.contact.phone && (
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`} className="whitespace-nowrap hover:text-gold-light">
                <span className="text-gold-light">Call us</span> {siteConfig.contact.phone}
              </a>
            )}
            {siteConfig.contact.email && (
              <a href={`mailto:${siteConfig.contact.email}`} className="hidden whitespace-nowrap normal-case hover:text-gold-light xl:inline">
                {siteConfig.contact.email}
              </a>
            )}
            <Link to="/contact" className="link-underline whitespace-nowrap hover:text-gold-light">Patient assistance</Link>
          </div>
        </Container>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-500 ease-lux ${scrolled ? 'border-gold/30 bg-forest/95 shadow-[0_14px_40px_-24px_rgba(9,44,37,0.8)] backdrop-blur-md' : 'border-gold/20 bg-forest'}`}
        onMouseLeave={scheduleClose}
      >
        <Container className={`flex items-center justify-between gap-6 transition-all duration-500 ease-lux ${scrolled ? 'h-[72px]' : 'h-[76px] lg:h-[84px] 2xl:h-[96px]'}`}>
          <Link to="/" aria-label="Weltstern Dental: home" className="shrink-0">
            <Logo dark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7 2xl:gap-10">
              {siteConfig.nav.map((item) =>
                item.to === '/treatments' ? (
                  <li key={item.to} onMouseEnter={openMega}>
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-menu"
                      onClick={() => setMega((m) => !m)}
                      className={`${navLink} flex items-center gap-1.5 ${inTreatments || mega ? 'text-gold-light' : 'text-ivory/85 hover:text-gold-light'}`}
                    >
                      {item.label}
                      <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} strokeWidth={1.5} />
                    </button>
                  </li>
                ) : (
                  <li key={item.to} onMouseEnter={scheduleClose}>
                    <NavLink to={item.to} end className={({ isActive }) => `${navLink} ${isActive ? 'text-gold-light after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-gold' : 'text-ivory/85 hover:text-gold-light'}`}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="gold" className="hidden !min-h-[48px] sm:inline-flex lg:!px-5 xl:!px-7" onClick={() => openBooking()}><span className="lg:hidden xl:inline">Book a Consultation</span><span className="hidden lg:inline xl:hidden">Book</span></Button>
            <button type="button" onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile} className="flex h-11 w-11 items-center justify-center rounded-full text-gold-light hover:bg-white/10 lg:hidden">
              <Menu className="h-6 w-6" strokeWidth={1.3} />
            </button>
          </div>
        </Container>

        <div onMouseEnter={openMega} className="hidden lg:block">
          <AnimatePresence>{mega && <MegaMenu id="mega-menu" onNavigate={() => setMega(false)} />}</AnimatePresence>
        </div>
      </header>

      <MobileMenu open={mobile} onClose={() => setMobile(false)} onBook={() => openBooking()} />
    </>
  )
}
