import { ReactNode } from 'react'

type Props = {
  children: ReactNode
  as?: keyof JSX.IntrinsicElements
  className?: string
  stagger?: boolean
}

export function Reveal({ children, as = 'div', className = '', stagger = false }: Props) {
  const Tag = as as any
  return (
    <Tag className={`reveal ${stagger ? 'reveal-stagger' : ''} ${className}`} data-stagger={stagger || undefined}>
      {children}
    </Tag>
  )
}
