import { ImageIcon } from 'lucide-react'

type Props = {
  label: string
  note?: string
  tone?: 'ivory' | 'beige' | 'sage' | 'forest'
  className?: string
  monogram?: boolean
}

const tones = {
  ivory: 'bg-[radial-gradient(120%_90%_at_20%_10%,#FFFFFF_0%,#F8F6F0_45%,#EFECE4_100%)] text-forest',
  beige: 'bg-[radial-gradient(120%_90%_at_80%_0%,#F8F6F0_0%,#EFECE4_55%,#E6E1D4_100%)] text-forest',
  sage: 'bg-[radial-gradient(120%_90%_at_30%_0%,#E9EEEA_0%,#DCE4DF_55%,#C9D5CE_100%)] text-forest',
  forest: 'bg-[radial-gradient(120%_90%_at_30%_0%,#1A4A40_0%,#123D34_55%,#092C25_100%)] text-ivory',
}

/**
 * Art-directed placeholder for photography that has not been supplied yet.
 * Deliberately labelled so it can never be mistaken for real clinic imagery.
 */
export default function ArtFrame({ label, note = 'Photography to follow', tone = 'beige', className = '', monogram = true }: Props) {
  const dark = tone === 'forest'
  return (
    <div role="img" aria-label={`Placeholder: ${label}. ${note}.`} className={`relative isolate overflow-hidden ${tones[tone]} ${className}`}>
      <div aria-hidden className={`absolute inset-3 border ${dark ? 'border-gold-light/30' : 'border-gold/35'} md:inset-4`} />
      {monogram && (
        <span aria-hidden className={`pointer-events-none absolute -bottom-[0.18em] -right-[0.04em] select-none font-serif italic leading-none ${dark ? 'text-white/[0.05]' : 'text-forest/[0.05]'}`} style={{ fontSize: 'min(70vw, 22rem)' }}>
          W
        </span>
      )}
      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 md:inset-x-8 md:bottom-8">
        <div>
          <p className={`text-[0.68rem] font-medium uppercase tracking-[0.22em] ${dark ? 'text-gold-light' : 'text-gold-deep'}`}>{note}</p>
          <p className={`mt-1.5 font-serif text-lg italic leading-snug ${dark ? 'text-ivory/85' : 'text-forest/80'}`}>{label}</p>
        </div>
        <ImageIcon aria-hidden className={`h-4 w-4 shrink-0 ${dark ? 'text-gold-light/60' : 'text-gold/70'}`} strokeWidth={1.2} />
      </div>
    </div>
  )
}
