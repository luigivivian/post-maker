interface ToggleButtonProps {
  active: boolean
  onClick: () => void
  label: string
  bold?: boolean
  italic?: boolean
}

export function ToggleButton({ active, onClick, label, bold, italic }: ToggleButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        height: 32,
        borderRadius: 'var(--radius-md)',
        border: '1px solid',
        borderColor: active ? 'var(--accent)' : 'var(--border-primary)',
        background: active ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
        color: active ? 'var(--accent)' : 'var(--text-secondary)',
        fontSize: 12,
        fontWeight: bold ? 700 : 400,
        fontStyle: italic ? 'italic' : 'normal',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        padding: 0,
      }}
    >
      {label}
    </button>
  )
}
