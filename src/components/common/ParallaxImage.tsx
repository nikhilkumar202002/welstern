import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { SiteImage } from '../../data/images'

type Props = {
  image: SiteImage
  className?: string
  imgClassName?: string
  sizes?: string
  /** Total travel as a percentage of the frame height. */
  strength?: number
  priority?: boolean
  /** 'section' = image moves while the frame crosses the viewport; 'hero' = moves as the page scrolls away from the top. */
  mode?: 'section' | 'hero'
}

/** GPU-friendly parallax: only transform changes, image is over-scanned so edges never show. */
export default function ParallaxImage({ image, className = '', imgClassName = '', sizes = '100vw', strength = 16, priority, mode = 'section' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: mode === 'hero' ? ['start start', 'end start'] : ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], mode === 'hero' ? ['0%', `${strength}%`] : [`-${strength / 2}%`, `${strength / 2}%`])
  const scale = useTransform(scrollYProgress, [0, 1], mode === 'hero' ? [1, 1.06] : [1, 1])
  const over = strength + 2

  return (
    <div ref={ref} className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <motion.img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? sizes : undefined}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={reduce ? undefined : { y, scale, top: `-${over / 2}%`, height: `${100 + over}%` }}
        className={`absolute inset-x-0 h-full w-full object-cover will-change-transform ${reduce ? 'top-0' : ''} ${imgClassName}`}
      />
    </div>
  )
}
