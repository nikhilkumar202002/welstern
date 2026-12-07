import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { images } from '../../data/images'
import { useBooking } from '../../hooks/useBooking'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'

export default function HeroSection() {
  const { openBooking } = useBooking()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-forest-deep text-ivory h-[calc(100svh-76px)] lg:h-[calc(100svh-136px)] lg:max-h-[960px]">
      <ParallaxImage image={images.heroBanner} mode="hero" strength={22} priority sizes="100vw" className="absolute inset-0 -z-20" imgClassName="object-[62%_center]" />
      {/* legibility washes in brand green */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,44,37,0.92)_0%,rgba(9,44,37,0.72)_38%,rgba(9,44,37,0.15)_70%,rgba(9,44,37,0.05)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest-deep/80 to-transparent" />
      {/* fine gold frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 hidden border border-gold/25 md:block lg:inset-6" />

      <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="w-full">
        <Container className="pb-20 pt-24 md:pb-28 lg:pb-32">
          <motion.h1 id="hero-title" className="max-w-4xl text-hero text-ivory" {...rise(0.22)}>
            Exceptional Care.
            <span className="mt-1 block italic text-gold-light">Timeless Smiles.</span>
          </motion.h1>
          <motion.div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6" {...rise(0.38)}>
            <Button variant="gold" arrow onClick={() => openBooking()}>Book Your Consultation</Button>
            <Button variant="outlineLight" to="/treatments">Explore Our Treatments</Button>
          </motion.div>
        </Container>
      </motion.div>

      <div aria-hidden className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-ivory/60 md:flex lg:bottom-12 lg:right-14">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gold-light" />
        </span>
      </div>
    </section>
  )
}
