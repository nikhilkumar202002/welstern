import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { useBooking } from '../../hooks/useBooking'

/** Mobile-only bottom CTA. Call / WhatsApp appear only once verified numbers exist. */
export default function MobileBookingBar() {
  const { openBooking } = useBooking()
  const [show, setShow] = useState(false)
  const { phone, whatsapp } = siteConfig.contact

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!siteConfig.features.mobileBookingBar) return null
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
        >
          {phone && <a href={`tel:${phone.replace(/\s/g, '')}`} aria-label="Call the clinic" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-forest"><Phone className="h-5 w-5" strokeWidth={1.4} /></a>}
          {whatsapp && <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} aria-label="Message on WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-forest"><MessageCircle className="h-5 w-5" strokeWidth={1.4} /></a>}
          <button type="button" onClick={() => openBooking()} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-forest text-[0.78rem] font-medium uppercase tracking-[0.16em] text-white">
            <CalendarDays aria-hidden className="h-4 w-4" strokeWidth={1.4} />
            Book a Consultation
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
