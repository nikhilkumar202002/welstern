import type { ElementType, ReactNode } from 'react'

type Props = { as?: ElementType; className?: string; children: ReactNode; id?: string }

export default function Container({ as: Tag = 'div', className = '', children, id }: Props) {
  return (
    <Tag id={id} className={`container-site ${className}`}>
      {children}
    </Tag>
  )
}
