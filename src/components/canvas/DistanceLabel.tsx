interface DistanceLabelProps {
  orientation: 'horizontal' | 'vertical'
  position: number
  distance: number
  labelStart: number
  labelEnd: number
}

export function DistanceLabel({ orientation, position, distance, labelStart, labelEnd }: DistanceLabelProps) {
  const midpoint = (labelStart + labelEnd) / 2

  if (orientation === 'vertical') {
    // Vertical guide = X snap -> show Y distance
    return (
      <>
        {/* Measurement line */}
        <div style={{
          position: 'absolute',
          left: position,
          top: labelStart,
          width: 1,
          height: labelEnd - labelStart,
          background: 'var(--danger)',
          pointerEvents: 'none',
          zIndex: 9991,
        }} />
        {/* Label */}
        <div style={{
          position: 'absolute',
          left: position + 4,
          top: midpoint - 8,
          background: 'rgba(255, 69, 58, 0.85)',
          color: '#ffffff',
          fontSize: 10,
          fontWeight: 500,
          padding: '2px 4px',
          borderRadius: 'var(--radius-sm)',
          pointerEvents: 'none',
          zIndex: 9991,
          whiteSpace: 'nowrap',
        }}>
          {distance}px
        </div>
      </>
    )
  }

  // Horizontal guide = Y snap -> show X distance
  return (
    <>
      <div style={{
        position: 'absolute',
        top: position,
        left: labelStart,
        height: 1,
        width: labelEnd - labelStart,
        background: 'var(--danger)',
        pointerEvents: 'none',
        zIndex: 9991,
      }} />
      <div style={{
        position: 'absolute',
        top: position + 4,
        left: midpoint - 16,
        background: 'rgba(255, 69, 58, 0.85)',
        color: '#ffffff',
        fontSize: 10,
        fontWeight: 500,
        padding: '2px 4px',
        borderRadius: 'var(--radius-sm)',
        pointerEvents: 'none',
        zIndex: 9991,
        whiteSpace: 'nowrap',
      }}>
        {distance}px
      </div>
    </>
  )
}
