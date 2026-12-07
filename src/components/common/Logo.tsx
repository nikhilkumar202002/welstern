import { siteConfig } from '../../data/siteConfig'

type Props = { dark?: boolean; className?: string; compact?: boolean }

/**
 * Single logo swap point: renders the file set in siteConfig.logo,
 * with a small "Dental" division descriptor beneath the parent wordmark.
 */
export default function Logo({ dark, className = '', compact }: Props) {
  const { logo } = siteConfig
  const file = dark ? logo.srcOnDark ?? logo.src : logo.src
  if (file) {
    return (
      <span className={`inline-flex flex-col items-start leading-none ${className}`}>
        <img src={file} alt={logo.alt} width={713} height={96} className="h-[22px] w-auto md:h-[26px]" />
        {!compact && (
          <span className={`mt-2 flex items-center gap-2 text-[0.58rem] font-medium uppercase tracking-[0.55em] ${dark ? 'text-gold-light' : 'text-gold-deep'}`}>
            <span aria-hidden className={`h-px w-5 ${dark ? 'bg-gold-light/70' : 'bg-gold'}`} />
            Dental
          </span>
        )}
      </span>
    )
  }
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} data-logo-placeholder="true">
      <span className={`font-serif text-[1.65rem] font-medium tracking-[0.2em] ${dark ? 'text-ivory' : 'text-forest'}`}>WELTSTERN</span>
      {!compact && <span className={`mt-1.5 text-[0.6rem] uppercase tracking-[0.5em] ${dark ? 'text-gold-light' : 'text-gold-deep'}`}>Dental</span>}
    </span>
  )
}
