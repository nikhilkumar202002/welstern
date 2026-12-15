import type { ReactNode, MouseEventHandler } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'gold' | 'outline' | 'light' | 'outlineLight' | 'text' | 'textLight'

type Props = {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  onClick?: MouseEventHandler
  type?: 'button' | 'submit'
  arrow?: boolean
  className?: string
  disabled?: boolean
  ariaLabel?: string
}

const base =
  'group inline-flex whitespace-nowrap items-center justify-center gap-3 font-sans text-[0.78rem] font-semibold uppercase tracking-normal transition-all duration-300 ease-lux disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'min-h-[52px] rounded-full bg-forest px-7 text-white hover:bg-forest-deep',
  gold: 'min-h-[52px] rounded-full bg-gold px-7 text-forest-deep hover:bg-gold-light',
  outline: 'min-h-[52px] rounded-full border border-forest/30 px-7 text-forest hover:border-forest hover:bg-forest hover:text-white',
  light: 'min-h-[52px] rounded-full bg-ivory px-7 text-forest-deep hover:bg-white',
  outlineLight: 'min-h-[52px] rounded-full border border-ivory/40 px-7 text-ivory hover:border-gold-light hover:text-gold-light',
  text: 'min-h-[44px] text-forest hover:text-gold-deep',
  textLight: 'min-h-[44px] text-ivory hover:text-gold-light',
}

export default function Button({ children, variant = 'primary', to, href, onClick, type = 'button', arrow, className = '', disabled, ariaLabel }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      <span className={variant.startsWith('text') ? 'link-underline pb-0.5' : ''}>{children}</span>
      {arrow && <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 ease-lux group-hover:translate-x-1" strokeWidth={1.4} />}
    </>
  )
  if (to) return <Link to={to} className={cls} onClick={onClick} aria-label={ariaLabel}>{content}</Link>
  if (href) return <a href={href} className={cls} onClick={onClick} aria-label={ariaLabel}>{content}</a>
  return <button type={type} className={cls} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>{content}</button>
}
