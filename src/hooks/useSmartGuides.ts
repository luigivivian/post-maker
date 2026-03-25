import { useCallback } from 'react'
import type { CanvasElement, CustomGuide } from '@/types/editor'

export interface GuideLine {
  orientation: 'horizontal' | 'vertical'
  position: number
  type: 'center' | 'edge' | 'canvas-center' | 'grid' | 'custom-guide'
  distance?: number
  labelStart?: number
  labelEnd?: number
}

export interface SnapResult {
  x: number
  y: number
  guides: GuideLine[]
}

interface UseSmartGuidesOptions {
  elements: CanvasElement[]
  canvasWidth: number
  canvasHeight: number
  snapThreshold?: number
  gridEnabled?: boolean
  gridSize?: number
  customGuides?: CustomGuide[]
}

export function useSmartGuides({
  elements,
  canvasWidth,
  canvasHeight,
  snapThreshold = 8,
  gridEnabled = false,
  gridSize,
  customGuides,
}: UseSmartGuidesOptions) {
  const computeSnap = useCallback((
    dragId: string,
    x: number,
    y: number,
    width: number,
    height: number
  ): SnapResult => {
    const others = elements.filter((el) => el.id !== dragId && el.visible !== false)
    const guides: GuideLine[] = []

    let snappedX = x
    let snappedY = y
    let bestDx = snapThreshold
    let bestDy = snapThreshold

    // --- Canvas center snap ---
    const canvasCenterX = canvasWidth / 2
    const canvasCenterY = canvasHeight / 2

    // Snap element center to canvas center (X)
    const dragCenterX = x + width / 2
    const diffCX = Math.abs(dragCenterX - canvasCenterX)
    if (diffCX < bestDx) {
      bestDx = diffCX
      snappedX = canvasCenterX - width / 2
      const filtered = guides.filter(g => g.orientation !== 'vertical')
      guides.length = 0
      guides.push(...filtered)
      guides.push({ orientation: 'vertical', position: canvasCenterX, type: 'canvas-center' })
    }

    // Snap element center to canvas center (Y)
    const dragCenterY = y + height / 2
    const diffCY = Math.abs(dragCenterY - canvasCenterY)
    if (diffCY < bestDy) {
      bestDy = diffCY
      snappedY = canvasCenterY - height / 2
      const filtered = guides.filter(g => g.orientation !== 'horizontal')
      guides.length = 0
      guides.push(...filtered)
      guides.push({ orientation: 'horizontal', position: canvasCenterY, type: 'canvas-center' })
    }

    // --- Element-to-element snap ---
    // X axis: compare drag element edges to other element edges + centers
    const dragXVals = [x, x + width / 2, x + width]
    const dragYVals = [y, y + height / 2, y + height]

    for (const other of others) {
      const otherXVals = [other.x, other.x + other.width / 2, other.x + other.width]
      const otherYVals = [other.y, other.y + other.height / 2, other.y + other.height]

      // X snap
      for (const dxVal of dragXVals) {
        for (const oxVal of otherXVals) {
          const diff = Math.abs(dxVal - oxVal)
          if (diff < bestDx) {
            bestDx = diff
            snappedX = x + (oxVal - dxVal)
            const newGuide: GuideLine = { orientation: 'vertical', position: oxVal, type: dxVal === x + width / 2 ? 'center' : 'edge' }

            // Add distance label data
            const newSnappedX = snappedX
            const dragBottom = newSnappedX !== undefined ? snappedY + height : snappedY + height
            const otherTop = other.y
            const otherBottom = other.y + other.height
            const currentSnappedY = snappedY

            if (currentSnappedY + height <= otherTop) {
              const dist = otherTop - (currentSnappedY + height)
              if (dist > 0 && dist < canvasHeight) {
                newGuide.distance = Math.round(dist)
                newGuide.labelStart = currentSnappedY + height
                newGuide.labelEnd = otherTop
              }
            } else if (currentSnappedY >= otherBottom) {
              const dist = currentSnappedY - otherBottom
              if (dist > 0 && dist < canvasHeight) {
                newGuide.distance = Math.round(dist)
                newGuide.labelStart = otherBottom
                newGuide.labelEnd = currentSnappedY
              }
            }

            void dragBottom

            const filtered = guides.filter(g => !(g.orientation === 'vertical' && (g.type === 'edge' || g.type === 'center')))
            guides.length = 0
            guides.push(...filtered)
            guides.push(newGuide)
          }
        }
      }

      // Y snap
      for (const dyVal of dragYVals) {
        for (const oyVal of otherYVals) {
          const diff = Math.abs(dyVal - oyVal)
          if (diff < bestDy) {
            bestDy = diff
            snappedY = y + (oyVal - dyVal)
            const newGuide: GuideLine = { orientation: 'horizontal', position: oyVal, type: dyVal === y + height / 2 ? 'center' : 'edge' }

            // Add distance label data for horizontal snap
            const currentSnappedX = snappedX
            const otherLeft = other.x
            const otherRight = other.x + other.width

            if (currentSnappedX + width <= otherLeft) {
              const dist = otherLeft - (currentSnappedX + width)
              if (dist > 0 && dist < canvasWidth) {
                newGuide.distance = Math.round(dist)
                newGuide.labelStart = currentSnappedX + width
                newGuide.labelEnd = otherLeft
              }
            } else if (currentSnappedX >= otherRight) {
              const dist = currentSnappedX - otherRight
              if (dist > 0 && dist < canvasWidth) {
                newGuide.distance = Math.round(dist)
                newGuide.labelStart = otherRight
                newGuide.labelEnd = currentSnappedX
              }
            }

            const filtered = guides.filter(g => !(g.orientation === 'horizontal' && (g.type === 'edge' || g.type === 'center')))
            guides.length = 0
            guides.push(...filtered)
            guides.push(newGuide)
          }
        }
      }
    }

    // --- Grid snap (if enabled) ---
    if (gridEnabled && gridSize) {
      for (const edgeX of dragXVals) {
        const nearestGridX = Math.round(edgeX / gridSize) * gridSize
        const diff = Math.abs(edgeX - nearestGridX)
        if (diff < bestDx) {
          bestDx = diff
          snappedX = x + (nearestGridX - edgeX)
          const filtered = guides.filter(g => !(g.orientation === 'vertical' && g.type === 'grid'))
          guides.length = 0
          guides.push(...filtered)
          guides.push({ orientation: 'vertical', position: nearestGridX, type: 'grid' })
        }
      }
      for (const edgeY of dragYVals) {
        const nearestGridY = Math.round(edgeY / gridSize) * gridSize
        const diff = Math.abs(edgeY - nearestGridY)
        if (diff < bestDy) {
          bestDy = diff
          snappedY = y + (nearestGridY - edgeY)
          const filtered = guides.filter(g => !(g.orientation === 'horizontal' && g.type === 'grid'))
          guides.length = 0
          guides.push(...filtered)
          guides.push({ orientation: 'horizontal', position: nearestGridY, type: 'grid' })
        }
      }
    }

    // --- Custom guide snap ---
    if (customGuides) {
      for (const guide of customGuides) {
        if (guide.orientation === 'vertical') {
          for (const edgeX of dragXVals) {
            const diff = Math.abs(edgeX - guide.position)
            if (diff < bestDx) {
              bestDx = diff
              snappedX = x + (guide.position - edgeX)
              const filtered = guides.filter(g => !(g.orientation === 'vertical' && (g.type === 'grid' || g.type === 'custom-guide')))
              guides.length = 0
              guides.push(...filtered)
              guides.push({ orientation: 'vertical', position: guide.position, type: 'custom-guide' })
            }
          }
        } else {
          for (const edgeY of dragYVals) {
            const diff = Math.abs(edgeY - guide.position)
            if (diff < bestDy) {
              bestDy = diff
              snappedY = y + (guide.position - edgeY)
              const filtered = guides.filter(g => !(g.orientation === 'horizontal' && (g.type === 'grid' || g.type === 'custom-guide')))
              guides.length = 0
              guides.push(...filtered)
              guides.push({ orientation: 'horizontal', position: guide.position, type: 'custom-guide' })
            }
          }
        }
      }
    }

    return { x: snappedX, y: snappedY, guides }
  }, [elements, canvasWidth, canvasHeight, snapThreshold, gridEnabled, gridSize, customGuides])

  return { computeSnap }
}
