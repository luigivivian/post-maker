import { useRef, useEffect, useCallback, useState } from 'react'
import type { TextElement, TextEffect, RichSpan } from '@/types/editor'
import { FloatingRichToolbar } from './FloatingRichToolbar'

interface InlineTextEditorProps {
  element: TextElement
  onSave: (newText: string, richSpans?: RichSpan[]) => void
  onCancel: () => void
  zoom?: number
}

function getTextEffectStyles(
  effect: TextEffect | undefined,
  color: string,
  textGradient?: [string, string],
): React.CSSProperties {
  if (!effect || effect === 'none') return {}

  switch (effect) {
    case 'neon':
      return {
        textShadow: [
          `0 0 7px ${color}`,
          `0 0 10px ${color}`,
          `0 0 21px ${color}`,
          `0 0 42px ${color}`,
        ].join(', '),
      }
    case 'outline':
      return {
        WebkitTextStroke: `2px ${color}`,
        WebkitTextFillColor: 'transparent',
      }
    case '3d':
      return {
        textShadow: [
          `1px 1px 0 rgba(0,0,0,0.2)`,
          `2px 2px 0 rgba(0,0,0,0.18)`,
          `3px 3px 0 rgba(0,0,0,0.15)`,
          `4px 4px 0 rgba(0,0,0,0.12)`,
          `5px 5px 0 rgba(0,0,0,0.1)`,
        ].join(', '),
      }
    case 'gradient': {
      const [c1, c2] = textGradient || ['#ff6b6b', '#4ecdc4']
      return {
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }
    }
    case 'shadow-depth':
      return {
        textShadow: `3px 6px 6px rgba(0,0,0,0.4), 1px 2px 2px rgba(0,0,0,0.3)`,
      }
    case 'glow':
      return {
        textShadow: [
          `0 0 4px ${color}`,
          `0 0 11px ${color}`,
          `0 0 19px ${color}`,
        ].join(', '),
      }
    default:
      return {}
  }
}

/**
 * Merge a new span property into the existing spans array.
 * Handles overlapping spans via split/merge logic.
 */
function applySpanProperty(
  spans: RichSpan[],
  range: { start: number; end: number },
  property: string,
  value: unknown,
): RichSpan[] {
  const { start, end } = range
  if (start >= end) return spans

  const result: RichSpan[] = []

  // For each existing span, split it around the new range
  for (const span of spans) {
    const spanEnd = span.offset + span.length

    // No overlap
    if (spanEnd <= start || span.offset >= end) {
      result.push({ ...span })
      continue
    }

    // Overlap: potentially split into up to 3 parts
    // Left tail (before range)
    if (span.offset < start) {
      result.push({ ...span, length: start - span.offset })
    }

    // Middle (within range — will be replaced by new span, skip here)

    // Right tail (after range)
    if (spanEnd > end) {
      result.push({ ...span, offset: end, length: spanEnd - end })
    }
  }

  // Add the new span covering the range
  const newSpan: RichSpan = { offset: start, length: end - start }
  if (property === 'bold') newSpan.bold = value as boolean
  else if (property === 'italic') newSpan.italic = value as boolean
  else if (property === 'underline') newSpan.underline = value as boolean
  else if (property === 'color') newSpan.color = value as string
  else if (property === 'fontSize') newSpan.fontSize = value as number
  else if (property === 'fontFamily') newSpan.fontFamily = value as string
  result.push(newSpan)

  // Sort by offset
  result.sort((a, b) => a.offset - b.offset)

  // Remove zero-length spans
  return result.filter((s) => s.length > 0)
}

/**
 * Check if ALL characters in range have a given boolean property set to true in spans.
 */
function isPropertyActive(
  property: 'bold' | 'italic' | 'underline',
  spans: RichSpan[],
  range: { start: number; end: number },
): boolean {
  const { start, end } = range
  if (start >= end) return false

  for (let i = start; i < end; i++) {
    let val: boolean | undefined = undefined
    for (const span of spans) {
      if (i >= span.offset && i < span.offset + span.length) {
        const propVal = span[property]
        if (propVal !== undefined) val = propVal
      }
    }
    if (!val) return false
  }
  return true
}

/**
 * Get the text offset of the selection within the contentEditable element.
 * Walks text nodes within the element to compute absolute character offsets.
 */
function getTextOffsets(
  container: HTMLElement,
  selection: Selection,
): { start: number; end: number } | null {
  if (!selection.rangeCount) return null
  const range = selection.getRangeAt(0)

  let start = 0
  let end = 0
  let foundStart = false
  let foundEnd = false

  function walkNode(node: Node, counter: { count: number }): void {
    if (node.nodeType === Node.TEXT_NODE) {
      const len = (node as Text).length
      if (node === range.startContainer) {
        start = counter.count + range.startOffset
        foundStart = true
      }
      if (node === range.endContainer) {
        end = counter.count + range.endOffset
        foundEnd = true
      }
      counter.count += len
    } else {
      for (const child of Array.from(node.childNodes)) {
        walkNode(child, counter)
      }
    }
  }

  const counter = { count: 0 }
  walkNode(container, counter)

  if (!foundStart || !foundEnd) return null

  return { start: Math.min(start, end), end: Math.max(start, end) }
}

export function InlineTextEditor({ element, onSave, onCancel }: InlineTextEditorProps) {
  const ref = useRef<HTMLDivElement>(null)
  const originalText = useRef(element.text)
  const [selectionRange, setSelectionRange] = useState<{ start: number; end: number } | null>(null)
  const [localSpans, setLocalSpans] = useState<RichSpan[]>(element.richSpans || [])
  const [toolbarPosition, setToolbarPosition] = useState<{ x: number; y: number } | null>(null)

  // D-04: Focus without selecting all — let browser place cursor at click position
  useEffect(() => {
    if (ref.current) {
      ref.current.focus()
    }
  }, [])

  // Track selection changes
  useEffect(() => {
    const handleSelectionChange = () => {
      if (!ref.current) return
      const selection = window.getSelection()
      if (!selection || !selection.rangeCount) {
        setSelectionRange(null)
        setToolbarPosition(null)
        return
      }

      const range = selection.getRangeAt(0)

      // Check if selection is within our contentEditable
      if (!ref.current.contains(range.commonAncestorContainer)) {
        setSelectionRange(null)
        setToolbarPosition(null)
        return
      }

      // Collapsed selection (just a cursor, no range)
      if (selection.isCollapsed) {
        setSelectionRange(null)
        setToolbarPosition(null)
        return
      }

      // Compute text offsets
      const offsets = getTextOffsets(ref.current, selection)
      if (!offsets || offsets.start === offsets.end) {
        setSelectionRange(null)
        setToolbarPosition(null)
        return
      }

      setSelectionRange(offsets)

      // Compute toolbar position
      const rect = range.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      let y = rect.top - 56 // 48px toolbar + 8px gap

      // Flip to below if too close to viewport top
      if (y < 0) {
        y = rect.bottom + 8
      }

      setToolbarPosition({ x, y })
    }

    document.addEventListener('selectionchange', handleSelectionChange)
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange)
    }
  }, [])

  const handleFormatChange = useCallback((property: string, value: unknown) => {
    if (!selectionRange) return

    // For boolean properties: toggle if all are active
    if (property === 'bold' || property === 'italic' || property === 'underline') {
      const isActive = isPropertyActive(property, localSpans, selectionRange)
      const newValue = !isActive
      setLocalSpans((prev) => applySpanProperty(prev, selectionRange, property, newValue))
    } else {
      setLocalSpans((prev) => applySpanProperty(prev, selectionRange, property, value))
    }
  }, [selectionRange, localSpans])

  const handleBlur = useCallback(() => {
    const newText = ref.current?.innerText || ''
    onSave(newText, localSpans)
  }, [onSave, localSpans])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    // Handle Ctrl+B/I/U before Escape/Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault()
      if (selectionRange) handleFormatChange('bold', true)
      return
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
      e.preventDefault()
      if (selectionRange) handleFormatChange('italic', true)
      return
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
      e.preventDefault()
      if (selectionRange) handleFormatChange('underline', true)
      return
    }

    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      if (ref.current) ref.current.innerText = originalText.current
      onCancel()
      return
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      const newText = ref.current?.innerText || ''
      onSave(newText, localSpans)
      return
    }
    // Stop propagation to prevent keyboard shortcuts from firing
    e.stopPropagation()
  }, [onSave, onCancel, selectionRange, handleFormatChange, localSpans])

  const el = element
  const effect = el.textEffect ?? 'none'
  const effectStyles = getTextEffectStyles(effect, el.color, el.textGradient)
  const isOutlineEffect = effect === 'outline'
  const hasEffectShadow = effect === 'neon' || effect === '3d' || effect === 'shadow-depth' || effect === 'glow'
  const baseShadow = el.shadow && !hasEffectShadow
    ? '0 2px 8px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.3)'
    : undefined

  return (
    <>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: el.align === 'left' ? 'flex-start' : el.align === 'right' ? 'flex-end' : 'center',
          padding: '8px 12px',
          boxSizing: 'border-box',
          fontSize: el.fontSize,
          fontFamily: el.fontFamily,
          color: el.color,
          fontWeight: el.bold ? 'bold' : 'normal',
          fontStyle: el.italic ? 'italic' : 'normal',
          textDecoration: el.underline ? 'underline' : 'none',
          textAlign: el.align,
          lineHeight: el.lineHeight || 1.3,
          wordBreak: 'break-word',
          whiteSpace: 'pre-wrap',
          textShadow: baseShadow || 'none',
          letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : 'normal',
          WebkitTextStroke: !isOutlineEffect && el.strokeWidth > 0
            ? `${el.strokeWidth}px ${el.strokeColor}`
            : 'unset',
          overflow: 'hidden',
          outline: 'none',
          cursor: 'text',
          caretColor: 'var(--accent)',
          ...effectStyles,
        }}
      >
        {element.text || ''}
      </div>

      {toolbarPosition && selectionRange && (
        <FloatingRichToolbar
          position={toolbarPosition}
          selectionRange={selectionRange}
          spans={localSpans}
          element={element}
          onFormatChange={handleFormatChange}
        />
      )}
    </>
  )
}
