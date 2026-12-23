import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { images, type SiteImage } from '../../data/images'
import Container from './Container'
import ParallaxImage from './ParallaxImage'
import Reveal from './Reveal'

type Props = {
  title: ReactNode
  intro?: ReactNode
  crumbs?: { label: string; to?: string }[]
  aside?: ReactNode
  /** Banner photo; defaults to the site hero image. */
  image?: SiteImage
  /** Larger title and intro text (used on treatment detail pages). */
  large?: boolean
}

export default function PageHero({ title, intro, crumbs = [], aside, image = images.heroBanner, large = false }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
      <ParallaxImage image={image} mode="hero" strength={18} priority sizes="100vw" className="absolute inset-0 -z-20" imgClassName="object-[62%_center]" />
      {/* legibility washes in brand green */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,44,37,0.94)_0%,rgba(9,44,37,0.8)_45%,rgba(9,44,37,0.35)_80%,rgba(9,44,37,0.2)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest-deep/70 to-transparent" />
      {/* fine gold frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 hidden border border-gold/25 md:block lg:inset-6" />

      <Container className="grid min-h-[440px] gap-10 pb-16 pt-10 md:min-h-[460px] 2xl:min-h-[520px] md:pb-24 md:pt-14 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col justify-between gap-12 lg:col-span-8 lg:self-stretch">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/70">
              <li><Link to="/" className="hover:text-gold-light">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {c.to ? <Link to={c.to} className="hover:text-gold-light">{c.label}</Link> : <span aria-current="page" className="text-gold-light">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <Reveal>
            <h1 className={`${large ? 'text-[2.75rem] md:text-[3.75rem] lg:text-[4.5rem]' : 'text-[45px]'} leading-[1.1] text-ivory [&_em]:!text-gold-light`}>{title}</h1>
            {intro && <p className={`mt-8 max-w-2xl ${large ? 'text-lg md:text-xl' : 'text-lg'} leading-relaxed text-ivory/80`}>{intro}</p>}
          </Reveal>
        </div>
        {aside && <div className="lg:col-span-4">{aside}</div>}
      </Container>
    </section>
  )
}
