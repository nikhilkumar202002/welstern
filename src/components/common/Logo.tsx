import { siteConfig } from '../../data/siteConfig'

type Props = { dark?: boolean; className?: string; compact?: boolean }

/**
 * Single logo swap point: renders the file set in siteConfig.logo.
 */
export default function Logo({ dark, className = '' }: Props) {
  const { logo } = siteConfig
  const file = dark ? logo.srcOnDark ?? logo.src : logo.src
  if (file) {
    return (
      <span className={`inline-flex flex-col items-start leading-none ${className}`}>
        <img src={file} alt={logo.alt} width={713} height={96} className="h-[22px] w-auto md:h-[26px]" />
      </span>
    )
  }
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} data-logo-placeholder="true">
      <span className={`font-serif text-[1.65rem] font-medium tracking-[0.2em] ${dark ? 'text-ivory' : 'text-forest'}`}>WELTSTERN</span>
    </span>
  )
}
