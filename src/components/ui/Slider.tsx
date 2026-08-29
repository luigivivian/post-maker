import { useState } from 'react'
import { Label } from './Label'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  formatValue?: (value: number) => string
}

export function Slider({ label, value, min, max, step = 1, onChange, formatValue }: SliderProps) {
  const display = formatValue ? formatValue(value) : value
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
      }}>
        <span style={{
          fontSize: 11,
          fontWeight: 500,
          color: hovered ? 'var(--text-secondary)' : 'var(--text-tertiary)',
          letterSpacing: '0.04em',
          transition: 'color 0.15s ease',
        }}>
          {label}
        </span>
        <span style={{
          fontSize: 10,
          fontWeight: 500,
          color: hovered ? 'var(--text-secondary)' : 'var(--text-tertiary)',
          fontVariantNumeric: 'tabular-nums',
          transition: 'color 0.15s ease',
        }}>
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          accentColor: 'var(--accent)',
          height: 4,
          cursor: 'pointer',
        }}
      />
    </div>
  )
}
