import { motion, useReducedMotion } from 'framer-motion'
import type { SiteImage } from '../../data/images'

type Props = {
  image: SiteImage
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  zoomOnHover?: boolean
}

/** Responsive image with a gentle curtain reveal. Hero images load eagerly with high priority. */
export default function ImageReveal({ image, className = '', imgClassName = '', sizes = '100vw', priority, zoomOnHover }: Props) {
  const reduce = useReducedMotion()
  const img = (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      // @ts-expect-error fetchpriority is valid HTML but not yet typed in React 18
      fetchpriority={priority ? 'high' : undefined}
      className={`h-full w-full object-cover ${zoomOnHover ? 'transition-transform duration-700 ease-lux group-hover:scale-[1.04]' : ''} ${imgClassName}`}
    />
  )
  if (reduce || priority) return <div className={`overflow-hidden ${className}`}>{img}</div>
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(8% 8% 8% 8%)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {img}
    </motion.div>
  )
}
