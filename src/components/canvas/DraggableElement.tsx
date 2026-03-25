import { useRef, memo, useCallback } from 'react'
import { Lock } from 'lucide-react'
import type { CanvasElement, RichSpan } from '@/types/editor'
import { ElementContent } from './ElementContent'
import { InlineTextEditor } from './InlineTextEditor'
import { ResizeTooltip } from './ResizeTooltip'
import { useDragResize } from '@/hooks/useDragResize'
import { useEditorStore } from '@/store/useEditorStore'
import type { SnapResult } from '@/hooks/useSmartGuides'

interface DraggableElementProps {
  el: CanvasElement
  zoom: number
  isSelected: boolean
  isMultiSelected: boolean
  onSelect: (id: string, shiftKey: boolean) => void
  onUpdate: (id: string, updates: Partial<CanvasElement>) => void
  onContextMenu: (e: React.MouseEvent, id: string) => void
  onSnap?: (id: string, x: number, y: number, w: number, h: number) => SnapResult | null
  onSnapEnd?: () => void
  onBoundsHit?: () => void
  canvasWidth?: number
  canvasHeight?: number
}

const HANDLE_POSITIONS: Record<string, React.CSSProperties> = {
  nw: { top: -5, left: -5, cursor: 'nw-resize' },
  ne: { top: -5, right: -5, cursor: 'ne-resize' },
  se: { bottom: -5, right: -5, cursor: 'se-resize' },
  sw: { bottom: -5, left: -5, cursor: 'sw-resize' },
  n: { top: -4, left: '50%', transform: 'translateX(-50%)', cursor: 'n-resize' },
  s: { bottom: -4, left: '50%', transform: 'translateX(-50%)', cursor: 's-resize' },
  e: { right: -4, top: '50%', transform: 'translateY(-50%)', cursor: 'e-resize' },
  w: { left: -4, top: '50%', transform: 'translateY(-50%)', cursor: 'w-resize' },
}

const CORNERS = ['nw', 'ne', 'se', 'sw', 'n', 's', 'e', 'w']

export const DraggableElement = memo(function DraggableElement({
  el,
  zoom,
  isSelected,
  isMultiSelected,
  onSelect,
  onUpdate,
  onContextMenu,
  onSnap,
  onSnapEnd,
  onBoundsHit,
  canvasWidth,
  canvasHeight,
}: DraggableElementProps) {
  const elRef = useRef<HTMLDivElement>(null)
  const groupMove = useEditorStore((s) => s.groupMove)
  const editingId = useEditorStore((s) => s.editingId)
  const setEditingId = useEditorStore((s) => s.setEditingId)
  const updateElement = useEditorStore((s) => s.updateElement)
  const updateRichSpans = useEditorStore((s) => s.updateRichSpans)

  const isEditing = editingId === el.id

  const { handleMouseDown, handleResizeDown, resizing, resizeDims } = useDragResize({
    zoom,
    onUpdate: (updates) => onUpdate(el.id, updates),
    onSelect: () => {},
    onGroupMove: (dx, dy) => groupMove(dx, dy),
    isMultiSelected,
    onSnap,
    onSnapEnd,
    onBoundsHit,
    elementId: el.id,
    x: el.x,
    y: el.y,
    width: el.width,
    height: el.height,
    rotation: el.rotation,
    locked: el.locked,
    canvasWidth,
    canvasHeight,
  })

  const handleDoubleClick = useCallback(() => {
    if (el.type === 'text' && !el.locked) {
      setEditingId(el.id)
    }
  }, [el.id, el.type, el.locked, setEditingId])

  const handleSaveText = useCallback((newText: string, richSpans?: RichSpan[]) => {
    updateElement(el.id, { text: newText })
    if (richSpans) updateRichSpans(el.id, richSpans)
    setEditingId(null)
  }, [el.id, updateElement, updateRichSpans, setEditingId])

  const handleCancelEdit = useCallback(() => {
    setEditingId(null)
  }, [setEditingId])

  if (!el.visible) return null

  const isActive = isSelected || isMultiSelected
  const isGrouped = !!el.groupId

  return (
    <div
      ref={elRef}
      onMouseDown={(e) => {
        if (isEditing) return
        onSelect(el.id, e.shiftKey)
        handleMouseDown(e)
      }}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={handleDoubleClick}
      onContextMenu={(e) => onContextMenu(e, el.id)}
      data-element-id={el.id}
      style={{
        position: 'absolute',
        left: el.x,
        top: el.y,
        width: el.width,
        height: el.height,
        cursor: isEditing ? 'text' : el.locked ? 'default' : 'move',
        userSelect: isEditing ? 'text' : 'none',
        outline: isSelected
          ? '2px solid var(--accent)'
          : isMultiSelected
          ? '2px dashed var(--accent)'
          : isGrouped && isActive
          ? '2px dotted rgba(10,132,255,0.5)'
          : '2px solid transparent',
        outlineOffset: 2,
        borderRadius: el.type === 'image' && 'borderRadius' in el ? el.borderRadius : 4,
        boxShadow: isSelected
          ? '0 0 0 4px rgba(10,132,255,0.18)'
          : isMultiSelected
          ? '0 0 0 3px rgba(10,132,255,0.1)'
          : 'none',
        transition: 'outline 0.1s, box-shadow 0.1s',
        zIndex: isActive ? 999 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: el.type === 'shape' ? 'visible' : 'hidden',
        opacity: el.opacity,
        transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
      }}
    >
      {isEditing && el.type === 'text' ? (
        <InlineTextEditor
          element={el}
          onSave={handleSaveText}
          onCancel={handleCancelEdit}
        />
      ) : (
        <ElementContent el={el} />
      )}

      {isSelected && !el.locked && !isEditing && (
        <>
          {CORNERS.map((corner) => (
            <div
              key={corner}
              data-resize={corner}
              onMouseDown={(e) => handleResizeDown(e, corner)}
              style={{
                position: 'absolute',
                width: corner.length === 2 ? 10 : 8,
                height: corner.length === 2 ? 10 : 8,
                background: '#fff',
                border: '2px solid var(--accent)',
                borderRadius: 2,
                zIndex: 1000,
                ...HANDLE_POSITIONS[corner],
              }}
            />
          ))}
          {/* Rotation handle */}
          <div
            style={{
              position: 'absolute',
              top: -28,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: '#fff',
              border: '2px solid var(--accent)',
              cursor: 'grab',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
              const rect = elRef.current?.getBoundingClientRect()
              if (!rect) return
              const centerX = rect.left + rect.width / 2
              const centerY = rect.top + rect.height / 2

              const onMove = (ev: MouseEvent) => {
                const angle = Math.atan2(ev.clientY - centerY, ev.clientX - centerX) * (180 / Math.PI) + 90
                onUpdate(el.id, { rotation: Math.round(angle) })
              }

              const onUp = () => {
                window.removeEventListener('mousemove', onMove)
                window.removeEventListener('mouseup', onUp)
              }

              window.addEventListener('mousemove', onMove)
              window.addEventListener('mouseup', onUp)
            }}
          >
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3">
              <path d="M1 4v6h6M23 20v-6h-6" />
              <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" />
            </svg>
          </div>
        </>
      )}

      {isMultiSelected && (
        <div
          style={{
            position: 'absolute',
            top: -16,
            right: 0,
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 1000,
          }}
        >
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      )}

      {/* Lock indicator */}
      {el.locked && isActive && (
        <div
          style={{
            position: 'absolute',
            top: -14,
            left: -14,
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: 'var(--warning)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 1000,
          }}
        >
          <Lock size={11} color="#fff" />
        </div>
      )}

      {/* Group indicator */}
      {isGrouped && isActive && !isMultiSelected && (
        <div
          style={{
            position: 'absolute',
            bottom: -16,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--purple)',
            color: '#fff',
            fontSize: 9,
            fontWeight: 600,
            padding: '1px 6px',
            borderRadius: 4,
            pointerEvents: 'none',
            zIndex: 1000,
            letterSpacing: '0.04em',
          }}
        >
          GRUPO
        </div>
      )}

      {/* Resize tooltip */}
      <ResizeTooltip
        width={resizeDims.w || el.width}
        height={resizeDims.h || el.height}
        visible={resizing}
      />
    </div>
  )
})
