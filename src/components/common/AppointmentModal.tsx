import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import AppointmentForm from './AppointmentForm'
import { pauseScroll, resumeScroll } from '../../lib/smoothScroll'

type Props = { open: boolean; onClose: () => void; treatment?: string }

export default function AppointmentModal({ open, onClose, treatment }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement as HTMLElement
    pauseScroll()
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => dialogRef.current?.querySelector<HTMLElement>('input,button')?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      resumeScroll()
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      lastFocus.current?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <div className="absolute inset-0 bg-forest-deep/55 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
          <motion.div
            ref={dialogRef}
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-labelledby="booking-title"
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-lg bg-ivory p-6 sm:p-8 md:rounded-md md:p-9"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" onClick={onClose} aria-label="Close consultation form" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-beige md:right-6 md:top-6">
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <h2 id="booking-title" className="pr-10 font-serif text-[1.75rem] leading-tight text-forest md:text-[2rem]">Request a consultation</h2>
            <p className="mb-6 mt-2 max-w-lg text-[0.95rem] leading-relaxed text-muted">Share a few details and our team will be in touch to find a time that suits you.</p>
            <AppointmentForm compact defaultTreatment={treatment} onDone={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
