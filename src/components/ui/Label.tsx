import type { ReactNode } from 'react'

interface LabelProps {
  children: ReactNode
}

export function Label({ children }: LabelProps) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 500,
        color: 'var(--text-tertiary)',
        marginBottom: 6,
        letterSpacing: '0.04em',
      }}
    >
      {children}
    </div>
  )
}
