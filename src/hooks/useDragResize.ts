import { useRef, useCallback, useState } from 'react'
import type { SnapResult } from '@/hooks/useSmartGuides'
import { clampToBounds } from '@/utils/canvasMath'

interface UseDragResizeOptions {
  zoom: number
  onUpdate: (updates: Record<string, number>) => void
  onSelect: () => void
  onGroupMove?: (dx: number, dy: number) => void
  isMultiSelected?: boolean
  onSnap?: (id: string, x: number, y: number, w: number, h: number) => SnapResult | null
  onSnapEnd?: () => void
  onBoundsHit?: () => void
  elementId: string
  x: number
  y: number
  width: number
  height: number
  rotation: number
  locked: boolean
  canvasWidth?: number
  canvasHeight?: number
}

export function useDragResize({
  zoom,
  onUpdate,
  onSelect,
  onGroupMove,
  isMultiSelected,
  onSnap,
  onSnapEnd,
  onBoundsHit,
  elementId,
  x, y, width, height,
  locked,
  canvasWidth,
  canvasHeight,
}: UseDragResizeOptions) {
  const [resizing, setResizing] = useState(false)
  const [resizeDims, setResizeDims] = useState({ w: 0, h: 0 })

  const dragState = useRef<{
    startX: number
    startY: number
    origX: number
    origY: number
    moved: boolean
  } | null>(null)

  const resizeState = useRef<{
    corner: string
    startX: number
    startY: number
    origW: number
    origH: number
    origX: number
    origY: number
  } | null>(null)

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).dataset.resize) return
    if (locked) return
    e.stopPropagation()
    onSelect()

    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: x,
      origY: y,
      moved: false,
    }

    const onMove = (ev: MouseEvent) => {
      if (!dragState.current) return
      const { startX, startY, origX, origY } = dragState.current
      const dx = (ev.clientX - startX) / zoom
      const dy = (ev.clientY - startY) / zoom
      dragState.current.moved = true

      if (isMultiSelected && onGroupMove) {
        const prevDx = (ev.clientX - (ev.movementX || 0) - startX) / zoom
        const prevDy = (ev.clientY - (ev.movementY || 0) - startY) / zoom
        onGroupMove(dx - prevDx, dy - prevDy)
      } else {
        let newX = origX + dx
        let newY = origY + dy

        // Apply snap
        if (onSnap) {
          const snap = onSnap(elementId, newX, newY, width, height)
          if (snap) {
            newX = snap.x
            newY = snap.y
          }
        }

        // Apply bounds clamping
        if (canvasWidth !== undefined && canvasHeight !== undefined) {
          const clamped = clampToBounds(newX, newY, width, height, canvasWidth, canvasHeight)
          newX = clamped.x
          newY = clamped.y
          if (clamped.hitBounds) {
            onBoundsHit?.()
          }
        }

        onUpdate({ x: newX, y: newY })
      }
    }

    const onUp = () => {
      dragState.current = null
      onSnapEnd?.()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [x, y, width, height, locked, isMultiSelected, onSelect, onUpdate, onGroupMove, onSnap, onSnapEnd, onBoundsHit, elementId, zoom, canvasWidth, canvasHeight])

  const handleResizeDown = useCallback((e: React.MouseEvent, corner: string) => {
    if (locked) return
    e.stopPropagation()
    setResizing(true)

    resizeState.current = {
      corner,
      startX: e.clientX,
      startY: e.clientY,
      origW: width,
      origH: height,
      origX: x,
      origY: y,
    }

    const onMove = (ev: MouseEvent) => {
      if (!resizeState.current) return
      const rs = resizeState.current
      const dx = (ev.clientX - rs.startX) / zoom
      const dy = (ev.clientY - rs.startY) / zoom

      let newW = rs.origW
      let newH = rs.origH
      let newX = rs.origX
      let newY = rs.origY

      if (rs.corner.includes('e')) newW = Math.max(40, rs.origW + dx)
      if (rs.corner.includes('s')) newH = Math.max(20, rs.origH + dy)
      if (rs.corner.includes('w')) {
        newW = Math.max(40, rs.origW - dx)
        newX = rs.origX + (rs.origW - newW)
      }
      if (rs.corner.includes('n')) {
        newH = Math.max(20, rs.origH - dy)
        newY = rs.origY + (rs.origH - newH)
      }

      // Shift = maintain aspect ratio (fix anchor for nw/ne/sw corners)
      if (ev.shiftKey && rs.corner.length === 2) {
        const ratio = rs.origW / rs.origH
        newH = newW / ratio

        // Fix position for corners that anchor on opposite side
        if (rs.corner.includes('n')) {
          newY = rs.origY + rs.origH - newH
        }
        if (rs.corner.includes('w')) {
          newX = rs.origX + rs.origW - newW
        }
      }

      setResizeDims({ w: newW, h: newH })
      onUpdate({ width: newW, height: newH, x: newX, y: newY })
    }

    const onUp = () => {
      resizeState.current = null
      setResizing(false)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [x, y, width, height, locked, onUpdate, zoom])

  return { handleMouseDown, handleResizeDown, resizing, resizeDims }
}
