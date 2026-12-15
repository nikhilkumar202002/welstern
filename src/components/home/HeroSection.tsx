import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { images } from '../../data/images'
import { useBooking } from '../../hooks/useBooking'
import Button from '../common/Button'
import Container from '../common/Container'

const slides = [images.heroSlide1, images.heroSlide2]
const INTERVAL = 6000

export default function HeroSection() {
  const { openBooking } = useBooking()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Auto-advance; stops while hovered, or when the visitor prefers reduced motion.
  const running = !hovered && !reduce
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => window.clearTimeout(t)
  }, [index, running])

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-forest-deep text-ivory h-[calc(100svh-76px)] lg:h-[calc(100svh-128px)] 2xl:h-[calc(100svh-140px)] lg:max-h-[960px]"
    >
      {/* Slides: crossfade with a slow zoom, inside a scroll-parallax layer */}
      <motion.div aria-hidden style={reduce ? undefined : { y: bgY }} className="absolute inset-x-0 -top-[12%] -z-20 h-[124%]">
        <AnimatePresence initial={false}>
          <motion.img
            key={index}
            src={slides[index].src}
            width={slides[index].width}
            height={slides[index].height}
            alt=""
            loading="eager"
            decoding="async"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
            animate={{ opacity: 1, scale: reduce ? 1 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2, ease: 'easeInOut' }, scale: { duration: INTERVAL / 1000 + 1.2, ease: 'linear' } }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </motion.div>
      {/* Preload the other slides so the crossfade never waits on the network */}
      <div hidden>{slides.map((s, i) => i !== index && <img key={s.src} src={s.src} alt="" />)}</div>

      {/* legibility washes in brand green */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,44,37,0.92)_0%,rgba(9,44,37,0.72)_38%,rgba(9,44,37,0.15)_70%,rgba(9,44,37,0.05)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest-deep/80 to-transparent" />
      {/* fine gold frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 hidden border border-gold/25 md:block lg:inset-6" />

      <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="w-full">
        <Container className="pb-20 pt-24 md:pb-28 lg:pb-32">
          <motion.h1 id="hero-title" className="max-w-4xl text-hero text-ivory" {...rise(0.22)}>
            Exceptional Care.
            <span className="mt-1 block text-gold-light">Timeless Smiles.</span>
          </motion.h1>
          <motion.div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6" {...rise(0.38)}>
            <Button variant="gold" arrow onClick={() => openBooking()}>Book Your Consultation</Button>
            <Button variant="outlineLight" to="/treatments">Explore Our Treatments</Button>
          </motion.div>
        </Container>
      </motion.div>

    </section>
  )
}
