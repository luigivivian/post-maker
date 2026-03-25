import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { RichSpan, TextElement } from '@/types/editor'
import { FONTS } from '@/constants/editor'

interface FloatingRichToolbarProps {
  position: { x: number; y: number }
  selectionRange: { start: number; end: number }
  spans: RichSpan[]
  element: TextElement
  onFormatChange: (property: string, value: unknown) => void
}

/**
 * Compute whether ALL characters in selectionRange have the given boolean property.
 * Returns 'all' | 'some' | 'none'
 */
function getActiveState(
  property: 'bold' | 'italic' | 'underline',
  spans: RichSpan[],
  selectionRange: { start: number; end: number },
): 'all' | 'some' | 'none' {
  const { start, end } = selectionRange
  if (start >= end) return 'none'

  let trueCount = 0
  const total = end - start

  for (let i = start; i < end; i++) {
    let val: boolean | undefined = undefined
    for (const span of spans) {
      if (i >= span.offset && i < span.offset + span.length) {
        const propVal = span[property]
        if (propVal !== undefined) val = propVal
      }
    }
    if (val === true) trueCount++
  }

  if (trueCount === 0) return 'none'
  if (trueCount === total) return 'all'
  return 'some'
}

/**
 * Get the current font family in the selection.
 * Returns the font if all chars have the same, or null if mixed.
 */
function getSelectionFont(
  spans: RichSpan[],
  selectionRange: { start: number; end: number },
  elementFont: string,
): string | null {
  const { start, end } = selectionRange
  if (start >= end) return elementFont

  const fonts = new Set<string>()
  for (let i = start; i < end; i++) {
    let font: string | undefined = undefined
    for (const span of spans) {
      if (i >= span.offset && i < span.offset + span.length) {
        if (span.fontFamily !== undefined) font = span.fontFamily
      }
    }
    fonts.add(font ?? elementFont)
  }
  return fonts.size === 1 ? Array.from(fonts)[0] : null
}

/**
 * Get the current color in the selection.
 * Returns the color if all chars have the same, or null if mixed.
 */
function getSelectionColor(
  spans: RichSpan[],
  selectionRange: { start: number; end: number },
  elementColor: string,
): string | null {
  const { start, end } = selectionRange
  if (start >= end) return elementColor

  const colors = new Set<string>()
  for (let i = start; i < end; i++) {
    let color: string | undefined = undefined
    for (const span of spans) {
      if (i >= span.offset && i < span.offset + span.length) {
        if (span.color !== undefined) color = span.color
      }
    }
    colors.add(color ?? elementColor)
  }
  return colors.size === 1 ? Array.from(colors)[0] : null
}

const formatBtnStyle = (active: boolean): React.CSSProperties => ({
  width: 32,
  height: 32,
  borderRadius: 'var(--radius-md)',
  border: active ? '1px solid var(--accent)' : '1px solid transparent',
  background: active ? 'var(--accent-bg)' : 'transparent',
  color: active ? 'var(--accent)' : 'var(--text-secondary)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative' as const,
  transition: 'all 0.1s',
  flexShrink: 0,
  padding: 0,
})

export function FloatingRichToolbar({
  position,
  selectionRange,
  spans,
  element,
  onFormatChange,
}: FloatingRichToolbarProps) {
  const [fontOpen, setFontOpen] = useState(false)
  const [colorPickerOpen, setColorPickerOpen] = useState(false)

  const boldState = getActiveState('bold', spans, selectionRange)
  const italicState = getActiveState('italic', spans, selectionRange)
  const underlineState = getActiveState('underline', spans, selectionRange)

  const currentFont = getSelectionFont(spans, selectionRange, element.fontFamily)
  const currentColor = getSelectionColor(spans, selectionRange, element.color)

  const toolbar = (
    <div
      role="toolbar"
      aria-label="Formatacao de texto"
      onMouseDown={(e) => e.preventDefault()}
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        transform: 'translateX(-50%)',
        zIndex: 200,
        background: 'var(--bg-elevated)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border-secondary)',
        padding: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        animation: 'fadeInScale 0.1s ease-out',
      }}
    >
      {/* Group 1: Bold / Italic / Underline */}
      <button
        title="Negrito (Ctrl+B)"
        aria-label="Negrito (Ctrl+B)"
        aria-pressed={boldState === 'all'}
        onClick={() => onFormatChange('bold', boldState !== 'all')}
        style={{ ...formatBtnStyle(boldState === 'all'), fontSize: 13, fontWeight: 700 }}
      >
        B
        {boldState === 'some' && (
          <span style={{
            position: 'absolute',
            bottom: 1,
            right: 3,
            fontSize: 9,
            opacity: 0.5,
            color: 'var(--text-secondary)',
          }}>—</span>
        )}
      </button>

      <button
        title="Italico (Ctrl+I)"
        aria-label="Italico (Ctrl+I)"
        aria-pressed={italicState === 'all'}
        onClick={() => onFormatChange('italic', italicState !== 'all')}
        style={{ ...formatBtnStyle(italicState === 'all'), fontSize: 13, fontStyle: 'italic', fontWeight: 600 }}
      >
        I
        {italicState === 'some' && (
          <span style={{
            position: 'absolute',
            bottom: 1,
            right: 3,
            fontSize: 9,
            opacity: 0.5,
            color: 'var(--text-secondary)',
          }}>—</span>
        )}
      </button>

      <button
        title="Sublinhado (Ctrl+U)"
        aria-label="Sublinhado (Ctrl+U)"
        aria-pressed={underlineState === 'all'}
        onClick={() => onFormatChange('underline', underlineState !== 'all')}
        style={{ ...formatBtnStyle(underlineState === 'all'), fontSize: 13, textDecoration: 'underline', fontWeight: 600 }}
      >
        U
        {underlineState === 'some' && (
          <span style={{
            position: 'absolute',
            bottom: 1,
            right: 3,
            fontSize: 9,
            opacity: 0.5,
            color: 'var(--text-secondary)',
            textDecoration: 'none',
          }}>—</span>
        )}
      </button>

      {/* Divider */}
      <div style={{ width: 1, height: 20, background: 'var(--border-primary)', flexShrink: 0 }} />

      {/* Group 2: Font picker */}
      <div style={{ position: 'relative' }}>
        <button
          title="Fonte"
          aria-label="Fonte"
          aria-haspopup="listbox"
          aria-expanded={fontOpen}
          onClick={() => { setFontOpen(v => !v); setColorPickerOpen(false) }}
          style={{
            maxWidth: 120,
            height: 32,
            borderRadius: 'var(--radius-md)',
            border: '1px solid transparent',
            background: 'transparent',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
            fontSize: 11,
            fontWeight: 400,
            gap: 4,
            transition: 'background 0.1s',
            flexShrink: 0,
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 100 }}>
            {currentFont ?? '—'}
          </span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ flexShrink: 0 }}>
            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {fontOpen && (
          <div
            role="listbox"
            aria-label="Fontes disponíveis"
            style={{
              position: 'fixed',
              top: position.y + 40,
              left: position.x - 60,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-secondary)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              maxHeight: 200,
              overflowY: 'auto',
              zIndex: 201,
              minWidth: 140,
            }}
          >
            {FONTS.map((font) => (
              <div
                key={font.name}
                role="option"
                aria-selected={currentFont === font.name}
                onClick={() => {
                  onFormatChange('fontFamily', font.name)
                  setFontOpen(false)
                }}
                style={{
                  padding: '6px 12px',
                  fontSize: 13,
                  fontFamily: font.name,
                  cursor: 'pointer',
                  color: currentFont === font.name ? 'var(--accent)' : 'var(--text-primary)',
                  background: currentFont === font.name ? 'var(--accent-bg)' : 'transparent',
                  borderLeft: currentFont === font.name ? '2px solid var(--accent)' : '2px solid transparent',
                }}
                onMouseEnter={(e) => {
                  if (currentFont !== font.name) {
                    (e.currentTarget as HTMLElement).style.background = 'var(--bg-tertiary)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentFont !== font.name) {
                    (e.currentTarget as HTMLElement).style.background = 'transparent'
                  }
                }}
              >
                {font.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 20, background: 'var(--border-primary)', flexShrink: 0 }} />

      {/* Group 3: Color swatch */}
      <div style={{ position: 'relative' }}>
        <button
          title="Cor do texto"
          aria-label="Cor do texto"
          onClick={() => { setColorPickerOpen(v => !v); setFontOpen(false) }}
          style={{
            width: 32,
            height: 32,
            border: '1px solid transparent',
            borderRadius: 'var(--radius-md)',
            background: 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            flexShrink: 0,
          }}
        >
          <div style={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: currentColor ?? 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)',
            border: '2px solid rgba(255,255,255,0.3)',
            flexShrink: 0,
          }} />
        </button>

        {colorPickerOpen && (
          <div
            style={{
              position: 'fixed',
              top: position.y + 40,
              left: position.x - 80,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-secondary)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-md)',
              zIndex: 201,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <input
              type="color"
              value={currentColor ?? element.color}
              onChange={(e) => onFormatChange('color', e.target.value)}
              style={{
                width: 120,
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
              value={currentColor ?? element.color}
              onChange={(e) => onFormatChange('color', e.target.value)}
              style={{
                width: '100%',
                padding: '4px 8px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-primary)',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                fontSize: 11,
                fontFamily: 'monospace',
                boxSizing: 'border-box',
              }}
            />
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(toolbar, document.body)
}
