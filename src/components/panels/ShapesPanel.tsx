import { useState, useMemo } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import { SHAPES, CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'
import { ShapeRenderer } from '@/components/canvas/ShapeRenderer'
import type { ShapeType } from '@/types/editor'

const SHAPE_CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'basic', label: 'Básicas' },
  { id: 'circles', label: 'Círculos' },
  { id: 'stars', label: 'Estrelas' },
  { id: 'arrows', label: 'Setas' },
  { id: 'containers', label: 'Containers' },
  { id: 'nature', label: 'Natureza' },
  { id: 'frames', label: 'Frames' },
  { id: 'dividers', label: 'Divisores' },
  { id: 'decorations', label: 'Decorações' },
]

const SHAPE_CATEGORY_MAP: Record<string, string> = {
  rect: 'basic', roundedRect: 'basic', circle: 'basic', triangle: 'basic',
  diamond: 'basic', pentagon: 'basic', hexagon: 'basic', octagon: 'basic',
  parallelogram: 'basic', trapezoid: 'basic',
  halfCircle: 'circles', quarterCircle: 'circles', ring: 'circles', crescent: 'circles',
  star: 'stars', starBurst: 'stars', badge: 'stars', heart: 'stars', cross: 'stars',
  arrow: 'arrows', doubleArrow: 'arrows', chevron: 'arrows',
  speechBubble: 'containers', banner: 'containers', ribbon: 'containers', shield: 'containers',
  cloud: 'nature', droplet: 'nature', leaf: 'nature', lightning: 'nature', wave: 'nature', gear: 'nature',
  frame_square: 'frames', frame_circle: 'frames',
  divider_line: 'dividers', divider_dots: 'dividers',
  ticket: 'containers', tag: 'containers',
  flower: 'decorations', corner_bracket: 'decorations',
}

export function ShapesPanel() {
  const { addElement, format } = useEditorStore()
  const fmt = FORMATS[format]
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredShapes = useMemo(() =>
    SHAPES.filter(s => activeCategory === 'all' || SHAPE_CATEGORY_MAP[s.type] === activeCategory),
    [activeCategory]
  )

  const addShape = (shape: ShapeType) => {
    addElement({
      type: 'shape',
      shape,
      x: CANVAS_BASE_SIZE / 2 - 60,
      y: canvasH / 2 - 60,
      width: 120,
      height: 120,
      color: '#ffffff',
      borderColor: 'transparent',
      borderWidth: 0,
      fillType: 'solid',
      gradientColors: ['#667eea', '#764ba2'],
      cornerRadius: 20,
      rotation: 0,
      opacity: 0.9,
      locked: false,
      visible: true,
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Category filter */}
      <div
        style={{
          display: 'flex',
          gap: 4,
          overflowX: 'auto',
          paddingBottom: 2,
        }}
      >
        {SHAPE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={activeCategory === cat.id ? '' : 'pill-btn'}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              background: activeCategory === cat.id ? 'var(--accent)' : 'var(--bg-tertiary)',
              color: activeCategory === cat.id ? '#fff' : 'var(--text-secondary)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'all 0.15s ease',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Shape grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
        {filteredShapes.map((s) => (
          <button
            key={s.type}
            className="panel-item"
            onClick={() => addShape(s.type)}
            style={{
              height: 68,
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              color: 'var(--text-secondary)',
              padding: 0,
            }}
          >
            <div style={{ width: 24, height: 24 }}>
              <ShapeRenderer shape={s.type} color="rgba(255,255,255,0.7)" />
            </div>
            <span style={{ fontSize: 9, letterSpacing: '0.04em', opacity: 0.7 }}>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
