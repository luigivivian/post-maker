import type { ShapeType } from '@/types/editor'

interface ShapeRendererProps {
  shape: ShapeType
  color: string
  borderColor?: string
  borderWidth?: number
  fillType?: 'solid' | 'gradient'
  gradientColors?: [string, string]
  cornerRadius?: number
}

export function ShapeRenderer({
  shape,
  color,
  borderColor = 'transparent',
  borderWidth = 0,
  fillType = 'solid',
  gradientColors,
  cornerRadius = 20,
}: ShapeRendererProps) {
  const stroke = borderWidth > 0 ? borderColor : 'none'
  const sw = borderWidth

  const gradientId = `grad-${shape}`
  const fillValue = fillType === 'gradient' && gradientColors ? `url(#${gradientId})` : color

  const gradientDef = fillType === 'gradient' && gradientColors ? (
    <defs>
      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={gradientColors[0]} />
        <stop offset="100%" stopColor={gradientColors[1]} />
      </linearGradient>
    </defs>
  ) : null

  if (shape === 'circle') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <ellipse cx="50" cy="50" rx={49 - sw} ry={49 - sw} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'triangle') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="50,2 98,98 2,98" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'star') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon
          points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'heart') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M50 88 C25 70 5 55 5 35 C5 20 15 10 28 10 C37 10 45 17 50 24 C55 17 63 10 72 10 C85 10 95 20 95 35 C95 55 75 70 50 88 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'diamond') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="50,0 100,50 50,100 0,50" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'hexagon') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="50,2 93,25 93,75 50,98 7,75 7,25" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'arrow') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="0,33 60,33 60,0 100,50 60,100 60,67 0,67" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'speechBubble') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M12,5 H88 A7,7 0 0 1 95,12 V62 A7,7 0 0 1 88,69 H55 L40,90 L38,69 H12 A7,7 0 0 1 5,62 V12 A7,7 0 0 1 12,5 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'badge') {
    const points: string[] = []
    const numNotches = 16
    for (let i = 0; i < numNotches; i++) {
      const angle = (Math.PI * 2 * i) / numNotches - Math.PI / 2
      const r = i % 2 === 0 ? 46 : 38
      const x = 50 + r * Math.cos(angle)
      const y = 50 + r * Math.sin(angle)
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points={points.join(' ')} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'banner') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M0,20 L15,20 L15,10 H85 V20 L100,20 L88,50 L100,80 L85,80 V90 H15 V80 L0,80 L12,50 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'ribbon') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M5,15 H80 L95,50 L80,85 H5 L20,50 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'roundedRect') {
    const r = Math.min(cornerRadius, 50)
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <rect
          x={sw} y={sw}
          width={100 - sw * 2} height={100 - sw * 2}
          rx={r} ry={r}
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'pentagon') {
    const points: string[] = []
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2
      const x = 50 + 48 * Math.cos(angle)
      const y = 50 + 48 * Math.sin(angle)
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points={points.join(' ')} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'octagon') {
    const points: string[] = []
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 - Math.PI / 8
      const x = 50 + 48 * Math.cos(angle)
      const y = 50 + 48 * Math.sin(angle)
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points={points.join(' ')} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'cross') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon
          points="35,0 65,0 65,35 100,35 100,65 65,65 65,100 35,100 35,65 0,65 0,35 35,35"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'parallelogram') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="20,5 95,5 80,95 5,95" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'trapezoid') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="20,5 80,5 95,95 5,95" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'halfCircle') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path d="M 5,50 A 45,45 0 0 1 95,50 Z" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'quarterCircle') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path d="M 5,95 L 5,5 A 90,90 0 0 1 95,95 Z" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'ring') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <circle cx="50" cy="50" r="46" fill="none" stroke={fillValue} strokeWidth={12 + sw} />
        {stroke !== 'none' && <circle cx="50" cy="50" r="46" fill="none" stroke={stroke} strokeWidth={sw} />}
      </svg>
    )
  }

  if (shape === 'crescent') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M 50 5 A 45 45 0 1 0 50 95 A 30 30 0 1 1 50 5 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'lightning') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon
          points="60,2 25,48 45,48 35,98 75,45 55,45"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'cloud') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M25,65 A20,20 0 0 1 20,30 A22,22 0 0 1 50,18 A25,25 0 0 1 82,30 A18,18 0 0 1 80,65 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'droplet') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M 50 5 C 50 5 85 45 85 65 A 35 35 0 0 1 15 65 C 15 45 50 5 50 5 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'leaf') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M 50 5 Q 90 30 85 70 Q 70 95 50 95 Q 30 95 15 70 Q 10 30 50 5 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
        <path d="M 50 20 Q 50 55 50 90" fill="none" stroke={stroke !== 'none' ? stroke : 'rgba(0,0,0,0.15)'} strokeWidth={1.5} />
      </svg>
    )
  }

  if (shape === 'shield') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M 50 5 L 90 20 L 90 55 Q 90 80 50 95 Q 10 80 10 55 L 10 20 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'gear') {
    const teeth = 8
    const outerR = 44
    const innerR = 34
    const toothW = 0.22
    const pts: string[] = []
    for (let i = 0; i < teeth; i++) {
      const a1 = (Math.PI * 2 * i) / teeth - toothW
      const a2 = (Math.PI * 2 * i) / teeth + toothW
      const a3 = (Math.PI * 2 * (i + 0.5)) / teeth - toothW
      const a4 = (Math.PI * 2 * (i + 0.5)) / teeth + toothW
      pts.push(`${(50 + outerR * Math.cos(a1)).toFixed(1)},${(50 + outerR * Math.sin(a1)).toFixed(1)}`)
      pts.push(`${(50 + outerR * Math.cos(a2)).toFixed(1)},${(50 + outerR * Math.sin(a2)).toFixed(1)}`)
      pts.push(`${(50 + innerR * Math.cos(a3)).toFixed(1)},${(50 + innerR * Math.sin(a3)).toFixed(1)}`)
      pts.push(`${(50 + innerR * Math.cos(a4)).toFixed(1)},${(50 + innerR * Math.sin(a4)).toFixed(1)}`)
    }
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points={pts.join(' ')} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
        <circle cx="50" cy="50" r="14" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'chevron') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="0,0 70,0 100,50 70,100 0,100 30,50" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'doubleArrow') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points="0,50 25,15 25,35 75,35 75,15 100,50 75,85 75,65 25,65 25,85" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'starBurst') {
    const numPoints = 12
    const pts: string[] = []
    for (let i = 0; i < numPoints * 2; i++) {
      const angle = (Math.PI * 2 * i) / (numPoints * 2) - Math.PI / 2
      const r = i % 2 === 0 ? 48 : 28
      pts.push(`${(50 + r * Math.cos(angle)).toFixed(1)},${(50 + r * Math.sin(angle)).toFixed(1)}`)
    }
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <polygon points={pts.join(' ')} fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
      </svg>
    )
  }

  if (shape === 'wave') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M 0,40 Q 25,10 50,40 Q 75,70 100,40 L 100,100 L 0,100 Z"
          fill={fillValue} stroke={stroke} strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'frame_square') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          <rect x="5" y="5" width="90" height="90" fill={fillValue} stroke={stroke} strokeWidth={sw} />
          <rect x="15" y="15" width="70" height="70" fill="none" stroke={stroke !== 'none' ? stroke : fillValue} strokeWidth="2" />
        </g>
      </svg>
    )
  }

  if (shape === 'frame_circle') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          <circle cx="50" cy="50" r="45" fill="none" stroke={fillValue} strokeWidth="4" />
          <circle cx="50" cy="50" r="35" fill="none" stroke={fillValue} strokeWidth="2" />
        </g>
      </svg>
    )
  }

  if (shape === 'divider_line') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          <line x1="10" y1="50" x2="90" y2="50" stroke={fillValue} strokeWidth="2" />
          <circle cx="50" cy="50" r="4" fill={fillValue} />
          <circle cx="30" cy="50" r="2" fill={fillValue} />
          <circle cx="70" cy="50" r="2" fill={fillValue} />
        </g>
      </svg>
    )
  }

  if (shape === 'divider_dots') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          {[15, 25, 35, 45, 55, 65, 75, 85].map(x => (
            <circle key={x} cx={x} cy="50" r="3" fill={fillValue} />
          ))}
        </g>
      </svg>
    )
  }

  if (shape === 'ticket') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <path
          d="M10,15 L10,42 A8,8 0 0,0 10,58 L10,85 L90,85 L90,58 A8,8 0 0,0 90,42 L90,15 Z"
          fill={fillValue}
          stroke={stroke}
          strokeWidth={sw * 2}
        />
      </svg>
    )
  }

  if (shape === 'tag') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          <path
            d="M15,20 L70,20 L90,50 L70,80 L15,80 Z"
            fill={fillValue}
            stroke={stroke}
            strokeWidth={sw * 2}
          />
          <circle cx="25" cy="50" r="4" fill={stroke !== 'none' ? stroke : 'rgba(0,0,0,0.3)'} />
        </g>
      </svg>
    )
  }

  if (shape === 'flower') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = (angle * Math.PI) / 180
            const cx = 50 + 20 * Math.cos(rad)
            const cy = 50 + 20 * Math.sin(rad)
            return <ellipse key={i} cx={cx} cy={cy} rx="15" ry="10" fill={fillValue} stroke={stroke} strokeWidth={sw} transform={`rotate(${angle}, ${cx}, ${cy})`} />
          })}
          <circle cx="50" cy="50" r="8" fill={stroke !== 'none' ? stroke : '#FFD700'} />
        </g>
      </svg>
    )
  }

  if (shape === 'corner_bracket') {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {gradientDef}
        <g>
          <path d="M15,15 L15,40 M15,15 L40,15" fill="none" stroke={fillValue} strokeWidth="3" strokeLinecap="round" />
          <path d="M85,85 L85,60 M85,85 L60,85" fill="none" stroke={fillValue} strokeWidth="3" strokeLinecap="round" />
          <path d="M85,15 L85,40 M85,15 L60,15" fill="none" stroke={fillValue} strokeWidth="3" strokeLinecap="round" />
          <path d="M15,85 L15,60 M15,85 L40,85" fill="none" stroke={fillValue} strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    )
  }

  // rect default
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      {gradientDef}
      <rect x={sw} y={sw} width={100 - sw * 2} height={100 - sw * 2} rx="6" fill={fillValue} stroke={stroke} strokeWidth={sw * 2} />
    </svg>
  )
}
