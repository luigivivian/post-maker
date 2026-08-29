import { Label } from './Label'

interface ColorInputProps {
  label: string
  value: string
  onChange: (color: string) => void
}

export function ColorInput({ label, value, onChange }: ColorInputProps) {
  return (
    <div>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: 36,
            height: 36,
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            background: 'none',
            padding: 0,
          }}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            flex: 1,
            padding: '6px 8px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            fontSize: 12,
            fontFamily: 'monospace',
          }}
        />
      </div>
    </div>
  )
}
