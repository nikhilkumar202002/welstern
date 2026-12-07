type Props = { children?: string; dark?: boolean; className?: string }

/** Small, unobtrusive marker for content awaiting client confirmation. */
export default function PlaceholderTag({ children = 'Placeholder · awaiting confirmation', dark, className = '' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-sm border border-dashed px-2.5 py-1 text-[0.66rem] font-medium uppercase tracking-[0.16em] ${dark ? 'border-gold-light/40 text-gold-light' : 'border-gold/60 text-gold-deep'} ${className}`}>
      <span aria-hidden className={`h-1 w-1 rounded-full ${dark ? 'bg-gold-light' : 'bg-gold'}`} />
      {children}
    </span>
  )
}
