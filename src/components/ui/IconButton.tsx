import { type ReactNode } from 'react'
import { Tooltip } from './Tooltip'

interface IconButtonProps {
  icon: ReactNode
  onClick?: () => void
  title?: string
  disabled?: boolean
  active?: boolean
  danger?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'ghost' | 'filled'
}

const sizes = {
  sm: { width: 28, height: 28, iconSize: 13 },
  md: { width: 32, height: 32, iconSize: 15 },
  lg: { width: 40, height: 40, iconSize: 18 },
}

export function IconButton({
  icon,
  onClick,
  title,
  disabled = false,
  active = false,
  danger = false,
  size = 'md',
  variant = 'ghost',
}: IconButtonProps) {
  const s = sizes[size]

  const bgColor = danger
    ? 'var(--danger-bg)'
    : active
    ? 'var(--accent-bg)'
    : variant === 'filled'
    ? 'var(--bg-tertiary)'
    : 'transparent'

  const color = danger
    ? 'var(--danger)'
    : active
    ? 'var(--accent)'
    : disabled
    ? 'rgba(255,255,255,0.2)'
    : 'var(--text-secondary)'

  const btn = (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: s.width,
        height: s.height,
        borderRadius: 'var(--radius-md)',
        border: active ? '1px solid var(--accent)' : '1px solid transparent',
        background: bgColor,
        color,
        cursor: disabled ? 'default' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all var(--transition-fast)',
        flexShrink: 0,
        padding: 0,
      }}
    >
      {icon}
    </button>
  )

  if (title) {
    return <Tooltip content={title}>{btn}</Tooltip>
  }

  return btn
}
