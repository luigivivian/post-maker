import { useState, useMemo } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import { TEXT_PRESETS, TEXT_CATEGORIES, TEXT_CATEGORY_PRESETS, CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'

export function TextPanel() {
  const { addElement, format } = useEditorStore()
  const fmt = FORMATS[format]
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)

  const [activeCategory, setActiveCategory] = useState('all')

  const filteredPresets = useMemo(() =>
    TEXT_CATEGORY_PRESETS.filter(p => activeCategory === 'all' || p.category === activeCategory),
    [activeCategory]
  )

  const addText = (preset: typeof TEXT_PRESETS[number]) => {
    addElement({
      type: 'text',
      text: 'Seu texto aqui',
      x: 50,
      y: canvasH / 2 - 40,
      width: 400,
      height: 80,
      fontSize: preset.fontSize,
      fontFamily: preset.fontFamily,
      color: preset.color,
      bold: preset.bold,
      italic: 'italic' in preset ? (preset as unknown as Record<string, boolean>).italic : false,
      underline: false,
      align: 'center',
      shadow: preset.fontSize > 40,
      letterSpacing: 0,
      lineHeight: 1.3,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
      strokeColor: 'transparent',
      strokeWidth: 0,
      textEffect: 'none',
      textGradient: ['#667eea', '#764ba2'],
      textBackground: '',
    })
  }

  const addCategoryText = (preset: typeof TEXT_CATEGORY_PRESETS[number]) => {
    addElement({
      type: 'text',
      text: preset.text,
      x: 50,
      y: canvasH / 2 - 40,
      width: 400,
      height: 80,
      fontSize: preset.fontSize,
      fontFamily: preset.fontFamily,
      color: preset.color,
      bold: preset.bold,
      italic: false,
      underline: false,
      align: 'center',
      shadow: preset.fontSize > 40,
      letterSpacing: 0,
      lineHeight: 1.3,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
      strokeColor: 'transparent',
      strokeWidth: 0,
      textEffect: preset.textEffect || 'none',
      textGradient: preset.textGradient || ['#667eea', '#764ba2'],
      textBackground: '',
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {TEXT_PRESETS.map((preset, i) => (
        <button
          key={i}
          className="panel-item"
          onClick={() => addText(preset)}
          style={{
            padding: i === 0 ? '18px 16px' : '14px 16px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-primary)',
            borderLeft: i === 0 ? '3px solid var(--accent)' : undefined,
            background: 'var(--bg-tertiary)',
            color: preset.color,
            fontSize: Math.min(preset.fontSize * 0.35, 18),
            fontWeight: preset.bold ? 700 : 400,
            fontFamily: preset.fontFamily,
            fontStyle: 'italic' in preset && (preset as unknown as Record<string, boolean>).italic ? 'italic' : 'normal',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span>{preset.label}</span>
          <span style={{
            fontSize: 10,
            opacity: 0.4,
            background: 'rgba(255,255,255,0.06)',
            padding: '2px 6px',
            borderRadius: 'var(--radius-sm)',
            letterSpacing: '0.02em',
          }}>
            {preset.fontSize}px
          </span>
        </button>
      ))}

      {/* Textos Prontos section */}
      <div style={{ margin: '16px 0 8px', borderTop: '1px solid var(--border-primary)', paddingTop: 16 }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
          Textos Prontos
        </span>
      </div>

      {/* Category pills */}
      <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 2 }}>
        {TEXT_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className="pill-btn"
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              border: 'none',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              background: activeCategory === cat.id ? 'var(--accent)' : 'var(--bg-tertiary)',
              color: activeCategory === cat.id ? '#fff' : 'var(--text-secondary)',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Filtered preset cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, animation: 'fadeIn 0.15s ease' }} key={activeCategory}>
        {filteredPresets.length === 0 ? (
          <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 13 }}>
            Nenhum texto nesta categoria
          </div>
        ) : (
          filteredPresets.map((preset, i) => (
            <button
              key={`${preset.category}-${i}`}
              className="panel-item"
              onClick={() => addCategoryText(preset)}
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-primary)',
                background: 'var(--bg-tertiary)',
                cursor: 'pointer',
                textAlign: 'left',
                position: 'relative',
              }}
            >
              {/* Category badge top-right */}
              <span style={{
                position: 'absolute', top: 8, right: 8,
                fontSize: 11, fontWeight: 600,
                color: 'var(--text-tertiary)',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                padding: '4px 8px',
              }}>
                {TEXT_CATEGORIES.find(c => c.id === preset.category)?.label}
              </span>
              {/* Preview text in preset's own font/color */}
              <span style={{
                fontSize: Math.min(preset.fontSize * 0.35, 20),
                fontFamily: preset.fontFamily,
                color: preset.color,
                fontWeight: preset.bold ? 700 : 400,
                display: 'block',
                lineHeight: 1.3,
                whiteSpace: 'pre-line',
                paddingRight: 70,
              }}>
                {preset.text}
              </span>
              <span style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4, display: 'block' }}>
                {preset.label}
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
