import { useState, useMemo } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import { GRADIENTS, PATTERNS, SOLID_COLORS } from '@/constants/editor'
import { Label } from '@/components/ui'
import type { GradientPreset, PatternPreset } from '@/types/editor'

type BgSection = 'solid' | 'gradient' | 'pattern'

const PATTERN_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'dark', label: 'Escuro' },
  { id: 'color', label: 'Colorido' },
  { id: 'light', label: 'Claro' },
]

function getPatternCategory(p: PatternPreset): string {
  const bg = p.bgColor.toLowerCase()
  if (bg === '#f5f5f5' || bg === '#fafafa' || bg === '#fff8e1' || bg === '#e8f5e9' || bg === '#e3f2fd' || bg.startsWith('#f') || bg.startsWith('#e')) {
    if (parseInt(bg.slice(1, 3), 16) > 200) return 'light'
  }
  const r = parseInt(bg.slice(1, 3), 16)
  const g = parseInt(bg.slice(3, 5), 16)
  const b = parseInt(bg.slice(5, 7), 16)
  const brightness = (r + g + b) / 3
  if (brightness > 160) return 'light'
  if (brightness < 60) return 'dark'
  return 'color'
}

function PatternSwatch({ p, bgOverride, colorOverride }: { p: PatternPreset; bgOverride?: string; colorOverride?: string }) {
  const bg = bgOverride || p.bgColor
  const pc = colorOverride || p.patternColor
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><g fill="${pc}" stroke="${pc}" stroke-width="0.5">${p.svg}</g></svg>`
  const encoded = btoa(svgContent)
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: bg,
        backgroundImage: `url("data:image/svg+xml;base64,${encoded}")`,
        backgroundRepeat: 'repeat',
        borderRadius: 'inherit',
      }}
    />
  )
}

export function BackgroundPanel() {
  const { background, setBackground } = useEditorStore()
  const [solidColor, setSolidColor] = useState('#1a1a2e')
  const [activeSection, setActiveSection] = useState<BgSection>('solid')
  const [patternCategory, setPatternCategory] = useState('all')
  const [customPatternBg, setCustomPatternBg] = useState<string | null>(null)
  const [customPatternColor, setCustomPatternColor] = useState<string | null>(null)

  const activeGradientId = background.type === 'gradient' ? (background.value as GradientPreset).id : null
  const activePatternId = background.type === 'pattern' ? (background.value as PatternPreset).id : null

  const filteredPatterns = useMemo(() =>
    PATTERNS.filter(p => patternCategory === 'all' || getPatternCategory(p) === patternCategory),
    [patternCategory]
  )

  const applyPattern = (p: PatternPreset) => {
    const patternValue: PatternPreset = {
      ...p,
      bgColor: customPatternBg || p.bgColor,
      patternColor: customPatternColor || p.patternColor,
    }
    setBackground({ type: 'pattern', value: patternValue })
  }

  const sectionStyle = (s: BgSection) => ({
    flex: 1,
    padding: '6px 0',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    background: activeSection === s ? 'var(--accent)' : 'var(--bg-tertiary)',
    color: activeSection === s ? '#fff' : 'var(--text-secondary)',
    fontSize: 11,
    fontWeight: 600 as const,
    cursor: 'pointer' as const,
    transition: 'all 0.15s ease',
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Section Tabs */}
      <div style={{ display: 'flex', gap: 4 }}>
        <button style={sectionStyle('solid')} onClick={() => setActiveSection('solid')}>Cores</button>
        <button style={sectionStyle('gradient')} onClick={() => setActiveSection('gradient')}>Gradientes</button>
        <button style={sectionStyle('pattern')} onClick={() => setActiveSection('pattern')}>Padrões</button>
      </div>

      {/* Solid Colors */}
      {activeSection === 'solid' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="color"
              value={solidColor}
              onChange={(e) => setSolidColor(e.target.value)}
              style={{
                width: 36, height: 36, border: 'none',
                borderRadius: 'var(--radius-md)', cursor: 'pointer', background: 'none',
              }}
            />
            <div
              style={{
                width: 36, height: 36, borderRadius: 'var(--radius-md)',
                background: solidColor, border: '1px solid rgba(255,255,255,0.1)',
                flexShrink: 0,
              }}
            />
            <button
              className="card-btn"
              onClick={() => setBackground({ type: 'solid', value: solidColor })}
              style={{
                flex: 1, padding: '8px 12px', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-primary)',
                background: 'var(--bg-tertiary)', color: 'var(--text-secondary)',
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
              }}
            >
              Aplicar
            </button>
          </div>
          <Label>Cores Predefinidas</Label>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 6,
              maxHeight: 320,
              overflowY: 'auto',
              paddingRight: 2,
            }}
          >
            {SOLID_COLORS.map((c) => {
              const isActive = background.type === 'solid' && background.value === c
              return (
                <div
                  key={c}
                  className="swatch"
                  onClick={() => setBackground({ type: 'solid', value: c })}
                  style={{
                    height: 32,
                    borderRadius: 6,
                    background: c,
                    cursor: 'pointer',
                    border: isActive ? '2px solid var(--accent)' : `1px solid ${c === '#ffffff' || c === '#f5f5f5' || c === '#fafafa' ? 'rgba(255,255,255,0.15)' : 'transparent'}`,
                    transition: 'transform 0.1s ease',
                  }}
                  title={c}
                />
              )
            })}
          </div>
        </div>
      )}

      {/* Gradients */}
      {activeSection === 'gradient' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 6,
              maxHeight: 400,
              overflowY: 'auto',
              paddingRight: 2,
            }}
          >
            {GRADIENTS.map((g) => (
              <div
                key={g.id}
                className="swatch"
                onClick={() => setBackground({ type: 'gradient', value: g })}
                style={{
                  height: 36,
                  borderRadius: 'var(--radius-md)',
                  background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})`,
                  cursor: 'pointer',
                  border: activeGradientId === g.id ? '2px solid var(--accent)' : '2px solid transparent',
                  transition: 'transform 0.1s ease',
                }}
                title={g.label}
              />
            ))}
          </div>
        </div>
      )}

      {/* Patterns */}
      {activeSection === 'pattern' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Pattern category filter */}
          <div style={{ display: 'flex', gap: 4 }}>
            {PATTERN_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setPatternCategory(cat.id)}
                style={{
                  flex: 1,
                  padding: '4px 0',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: patternCategory === cat.id ? 'var(--bg-hover)' : 'transparent',
                  color: patternCategory === cat.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  fontSize: 10,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Custom colors for patterns */}
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>Fundo:</span>
              <input
                type="color"
                value={customPatternBg || '#1a1a2e'}
                onChange={(e) => setCustomPatternBg(e.target.value)}
                style={{ width: 24, height: 24, border: 'none', borderRadius: 4, cursor: 'pointer', background: 'none' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>Padrão:</span>
              <input
                type="color"
                value={customPatternColor || '#ffffff'}
                onChange={(e) => setCustomPatternColor(`${e.target.value}22`)}
                style={{ width: 24, height: 24, border: 'none', borderRadius: 4, cursor: 'pointer', background: 'none' }}
              />
            </div>
            {(customPatternBg || customPatternColor) && (
              <button
                onClick={() => { setCustomPatternBg(null); setCustomPatternColor(null) }}
                style={{
                  padding: '2px 8px', borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-primary)',
                  background: 'transparent', color: 'var(--text-tertiary)',
                  fontSize: 10, cursor: 'pointer',
                }}
              >
                Reset
              </button>
            )}
          </div>

          {/* Pattern grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 6,
              maxHeight: 340,
              overflowY: 'auto',
              paddingRight: 2,
            }}
          >
            {filteredPatterns.map((p) => (
              <div
                key={p.id}
                className="swatch"
                onClick={() => applyPattern(p)}
                style={{
                  height: 44,
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  border: activePatternId === p.id ? '2px solid var(--accent)' : '2px solid transparent',
                  overflow: 'hidden',
                  transition: 'transform 0.1s ease',
                }}
                title={p.label}
              >
                <PatternSwatch p={p} bgOverride={customPatternBg || undefined} colorOverride={customPatternColor || undefined} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
