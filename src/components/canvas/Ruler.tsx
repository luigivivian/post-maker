import type React from 'react'

/**
 * Compute the major tick interval (in canvas-space pixels) for the given zoom level.
 * Uses a magnitude-based normalization so ticks are always at "nice" round numbers.
 */
export function getRulerInterval(zoom: number): number {
  const raw = 50 / zoom
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)))
  const normalized = raw / magnitude
  let interval: number
  if (normalized < 1.5) interval = 1
  else if (normalized < 3.5) interval = 2
  else if (normalized < 7.5) interval = 5
  else interval = 10
  return interval * magnitude
}

interface RulerProps {
  orientation: 'horizontal' | 'vertical'
  zoom: number
  panOffset: { x: number; y: number }
  length: number  // viewport width or height in px
  onGuideStart?: (orientation: 'horizontal' | 'vertical', e: React.MouseEvent) => void
}

export function Ruler({ orientation, zoom, panOffset, length, onGuideStart }: RulerProps) {
  const rulerSize = 20
  const isHorizontal = orientation === 'horizontal'
  const interval = getRulerInterval(zoom)
  const minorInterval = interval / 5

  // SVG dimensions
  const svgWidth = isHorizontal ? length - rulerSize : rulerSize
  const svgHeight = isHorizontal ? rulerSize : length - rulerSize

  // Visible canvas range
  const start = isHorizontal
    ? (-panOffset.x) / zoom
    : (-panOffset.y) / zoom
  const end = isHorizontal
    ? (-panOffset.x + (length - rulerSize)) / zoom
    : (-panOffset.y + (length - rulerSize)) / zoom

  // Round down to nearest interval
  const firstMajorTick = Math.floor(start / interval) * interval
  const firstMinorTick = Math.floor(start / minorInterval) * minorInterval

  const majorTicks: number[] = []
  for (let tick = firstMajorTick; tick <= end; tick += interval) {
    majorTicks.push(tick)
  }

  const minorTicks: number[] = []
  for (let tick = firstMinorTick; tick <= end; tick += minorInterval) {
    // Skip if it coincides with a major tick
    const isMajor = Math.abs(Math.round(tick / interval) * interval - tick) < 0.01
    if (!isMajor) {
      minorTicks.push(tick)
    }
  }

  const toSvgPos = (canvasTick: number): number => {
    if (isHorizontal) {
      return panOffset.x + canvasTick * zoom
    } else {
      return panOffset.y + canvasTick * zoom
    }
  }

  const style: React.CSSProperties = isHorizontal
    ? {
        position: 'absolute',
        top: 0,
        left: rulerSize,
        width: svgWidth,
        height: svgHeight,
        zIndex: 9996,
        cursor: 'row-resize',
        userSelect: 'none',
      }
    : {
        position: 'absolute',
        left: 0,
        top: rulerSize,
        width: svgWidth,
        height: svgHeight,
        zIndex: 9996,
        cursor: 'col-resize',
        userSelect: 'none',
      }

  return (
    <svg
      style={style}
      onMouseDown={(e) => onGuideStart?.(orientation, e)}
    >
      {/* Background */}
      <rect
        width={svgWidth}
        height={svgHeight}
        fill="var(--bg-secondary)"
      />
      {/* Border on canvas-facing edge */}
      {isHorizontal ? (
        <line
          x1={0} y1={rulerSize - 1}
          x2={svgWidth} y2={rulerSize - 1}
          stroke="var(--border-primary)"
          strokeWidth={1}
        />
      ) : (
        <line
          x1={rulerSize - 1} y1={0}
          x2={rulerSize - 1} y2={svgHeight}
          stroke="var(--border-primary)"
          strokeWidth={1}
        />
      )}

      {/* Minor ticks */}
      {minorTicks.map((tick, i) => {
        const pos = toSvgPos(tick)
        if (isHorizontal) {
          return (
            <line
              key={`minor-${i}`}
              x1={pos} y1={rulerSize - 4}
              x2={pos} y2={rulerSize}
              stroke="var(--text-tertiary)"
              strokeWidth={0.5}
            />
          )
        } else {
          return (
            <line
              key={`minor-${i}`}
              x1={rulerSize - 4} y1={pos}
              x2={rulerSize} y2={pos}
              stroke="var(--text-tertiary)"
              strokeWidth={0.5}
            />
          )
        }
      })}

      {/* Major ticks and labels */}
      {majorTicks.map((tick, i) => {
        const pos = toSvgPos(tick)
        if (isHorizontal) {
          return (
            <g key={`major-${i}`}>
              <line
                x1={pos} y1={rulerSize - 8}
                x2={pos} y2={rulerSize}
                stroke="var(--text-tertiary)"
                strokeWidth={1}
              />
              <text
                x={pos + 2}
                y={10}
                fontSize={10}
                fontWeight={500}
                fill="var(--text-tertiary)"
                fontFamily="var(--font-sans, Inter, sans-serif)"
              >
                {Math.round(tick)}
              </text>
            </g>
          )
        } else {
          return (
            <g key={`major-${i}`}>
              <line
                x1={rulerSize - 8} y1={pos}
                x2={rulerSize} y2={pos}
                stroke="var(--text-tertiary)"
                strokeWidth={1}
              />
              <text
                x={10}
                y={pos - 2}
                fontSize={10}
                fontWeight={500}
                fill="var(--text-tertiary)"
                fontFamily="var(--font-sans, Inter, sans-serif)"
                textAnchor="middle"
                transform={`rotate(-90, 10, ${pos - 2})`}
              >
                {Math.round(tick)}
              </text>
            </g>
          )
        }
      })}
    </svg>
  )
}

/**
 * Corner square at the intersection of the two rulers (top-left).
 */
export function RulerCorner() {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 20,
        height: 20,
        background: 'var(--bg-tertiary)',
        zIndex: 9997,
        borderRight: '1px solid var(--border-primary)',
        borderBottom: '1px solid var(--border-primary)',
      }}
    />
  )
}
