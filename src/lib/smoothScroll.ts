import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Starts Lenis inertial smooth scrolling unless the visitor prefers reduced motion. */
export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  const raf = (time: number) => { lenis?.raf(time); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
  return lenis
}

export const getLenis = () => lenis
export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}
