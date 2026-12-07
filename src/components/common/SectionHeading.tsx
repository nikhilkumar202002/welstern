import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  dark?: boolean
  as?: 'h1' | 'h2'
  className?: string
}

export default function SectionHeading({ title, intro, align = 'left', dark, as: H = 'h2', className = '' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <H className={`text-display ${dark ? 'text-ivory' : 'text-forest'}`}>{title}</H>
      {intro && <p className={`mt-6 max-w-xl text-[1.0625rem] leading-relaxed ${center ? 'mx-auto' : ''} ${dark ? 'text-ivory/80' : 'text-muted'}`}>{intro}</p>}
    </Reveal>
  )
}
