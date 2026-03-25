interface ResizeTooltipProps {
  width: number
  height: number
  visible: boolean
}

export function ResizeTooltip({ width, height, visible }: ResizeTooltipProps) {
  if (!visible) return null

  return (
    <div
      style={{
        position: 'absolute',
        bottom: -28,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.85)',
        color: '#fff',
        padding: '3px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontFamily: 'monospace',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        zIndex: 10001,
        letterSpacing: '0.02em',
      }}
    >
      {Math.round(width)} × {Math.round(height)}
    </div>
  )
}
