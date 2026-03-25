import { useRef, useState, useCallback, useEffect } from 'react'
import { LayoutTemplate, Type, Image } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'
import { screenToCanvas, fitToScreen } from '@/utils/canvasMath'
import { DraggableElement } from './DraggableElement'
import { ContextMenu } from './ContextMenu'
import { SmartGuides } from './SmartGuides'
import { GridOverlay } from './GridOverlay'
import { AlignToolbar } from './AlignToolbar'
import { SlideBar } from './SlideBar'
import { ZoomToolbar } from './ZoomToolbar'
import { Ruler, RulerCorner } from './Ruler'
import { CustomGuides } from './CustomGuides'
import { DistanceLabel } from './DistanceLabel'
import { useSmartGuides } from '@/hooks/useSmartGuides'
import type { GradientPreset, PatternPreset, CanvasElement } from '@/types/editor'
import type { GuideLine } from '@/hooks/useSmartGuides'

interface MarqueeState {
  startX: number
  startY: number
  currentX: number
  currentY: number
  active: boolean
}

interface ContextMenuState {
  x: number
  y: number
  elementId: string | null
}

interface CanvasProps {
  onSetPanel?: (panel: string) => void
}

export function Canvas({ onSetPanel }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const {
    format, background, elements, selectedId, selectedIds,
    zoom, setZoom, setPanOffset, panOffset,
    selectElement, selectElements, toggleSelectElement, updateElement,
    showGrid, gridSize, customGuides, addCustomGuide,
  } = useEditorStore()

  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 })

  const [marquee, setMarquee] = useState<MarqueeState | null>(null)
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const [activeGuides, setActiveGuides] = useState<GuideLine[]>([])
  const [isPanMode, setIsPanMode] = useState(false)
  const [isPanning, setIsPanning] = useState(false)
  const [boundsGlow, setBoundsGlow] = useState(false)
  const panStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null)
  const [dragGuide, setDragGuide] = useState<{
    orientation: 'horizontal' | 'vertical'
    screenPos: number
    active: boolean
  } | null>(null)

  const fmt = FORMATS[format]
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)

  const { computeSnap } = useSmartGuides({
    elements,
    canvasWidth: CANVAS_BASE_SIZE,
    canvasHeight: canvasH,
    gridEnabled: showGrid,
    gridSize,
    customGuides,
  })

  // Track viewport size for rulers
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect
      setViewportSize({ width, height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleSnap = useCallback((id: string, x: number, y: number, w: number, h: number) => {
    const result = computeSnap(id, x, y, w, h)
    setActiveGuides(result.guides)
    return result
  }, [computeSnap])

  const handleSnapEnd = useCallback(() => {
    setActiveGuides([])
  }, [])

  const getBackground = (): string => {
    if (background.type === 'gradient') {
      const g = background.value as GradientPreset
      return `linear-gradient(${g.angle || 135}deg, ${g.colors[0]}, ${g.colors[1]})`
    }
    if (background.type === 'solid') return background.value as string
    if (background.type === 'image') return `url(${background.value as string}) center/cover`
    if (background.type === 'pattern') {
      const p = background.value as PatternPreset
      return p.bgColor
    }
    return '#1a1a2e'
  }

  const getPatternOverlay = () => {
    if (background.type !== 'pattern') return null
    const p = background.value as PatternPreset
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><g fill="${p.patternColor}" stroke="${p.patternColor}" stroke-width="0.5">${p.svg}</g></svg>`
    const encoded = btoa(svgContent)
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml;base64,${encoded}")`,
          backgroundRepeat: 'repeat',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    )
  }

  const getElementsInMarquee = useCallback((mx1: number, my1: number, mx2: number, my2: number) => {
    const left = Math.min(mx1, mx2)
    const right = Math.max(mx1, mx2)
    const top = Math.min(my1, my2)
    const bottom = Math.max(my1, my2)
    return elements
      .filter((el) => {
        const elRight = el.x + el.width
        const elBottom = el.y + el.height
        return el.x < right && elRight > left && el.y < bottom && elBottom > top
      })
      .map((el) => el.id)
  }, [elements])

  const handleGuideStart = useCallback((orientation: 'horizontal' | 'vertical', e: React.MouseEvent) => {
    e.preventDefault()
    const startPos = orientation === 'horizontal' ? e.clientY : e.clientX
    setDragGuide({ orientation, screenPos: startPos, active: true })

    const onMove = (ev: MouseEvent) => {
      const pos = orientation === 'horizontal' ? ev.clientY : ev.clientX
      setDragGuide(prev => prev ? { ...prev, screenPos: pos } : null)
    }

    const onUp = (ev: MouseEvent) => {
      const vp = viewportRef.current?.getBoundingClientRect()
      if (vp) {
        const canvasPos = orientation === 'horizontal'
          ? (ev.clientY - vp.top - 20 - panOffset.y) / zoom
          : (ev.clientX - vp.left - 20 - panOffset.x) / zoom
        if (canvasPos >= -100 && canvasPos <= (orientation === 'horizontal' ? canvasH + 100 : CANVAS_BASE_SIZE + 100)) {
          addCustomGuide({ orientation, position: Math.round(canvasPos) })
        }
      }
      setDragGuide(null)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [zoom, panOffset, canvasH, addCustomGuide])

  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return
    if (isPanMode) return // No marquee selection during pan mode
    setContextMenu(null)
    if (e.ctrlKey || e.metaKey) return

    selectElement(null)

    const pos = screenToCanvas(e.clientX, e.clientY, viewportRef.current!.getBoundingClientRect(), zoom, panOffset)
    const startState = {
      startX: pos.x,
      startY: pos.y,
      currentX: pos.x,
      currentY: pos.y,
      active: false,
    }
    setMarquee(startState)

    const onMove = (ev: MouseEvent) => {
      const cur = screenToCanvas(ev.clientX, ev.clientY, viewportRef.current!.getBoundingClientRect(), zoom, panOffset)
      setMarquee((prev) => {
        if (!prev) return null
        const dx = Math.abs(cur.x - prev.startX)
        const dy = Math.abs(cur.y - prev.startY)
        return { ...prev, currentX: cur.x, currentY: cur.y, active: dx > 5 || dy > 5 }
      })
    }

    const onUp = () => {
      setMarquee((prev) => {
        if (prev && prev.active) {
          const ids = getElementsInMarquee(prev.startX, prev.startY, prev.currentX, prev.currentY)
          if (ids.length > 0) selectElements(ids)
        }
        return null
      })
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [selectElement, getElementsInMarquee, selectElements, isPanMode, zoom, panOffset])

  // Pan via viewport mouse down (Space+drag or middle mouse)
  const handleViewportMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && isPanMode)) {
      e.preventDefault()
      setIsPanning(true)
      panStart.current = { x: e.clientX, y: e.clientY, panX: panOffset.x, panY: panOffset.y }

      const onMove = (ev: MouseEvent) => {
        if (!panStart.current) return
        setPanOffset({
          x: panStart.current.panX + (ev.clientX - panStart.current.x),
          y: panStart.current.panY + (ev.clientY - panStart.current.y),
        })
      }

      const onUp = () => {
        setIsPanning(false)
        panStart.current = null
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('mouseup', onUp)
      }

      window.addEventListener('mousemove', onMove)
      window.addEventListener('mouseup', onUp)
    }
  }, [isPanMode, panOffset, setPanOffset])

  // Space key pan mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isInput = (e.target as HTMLElement).tagName === 'INPUT' ||
        (e.target as HTMLElement).tagName === 'TEXTAREA' ||
        (e.target as HTMLElement).contentEditable === 'true'

      // Ctrl+1: fit to screen
      if ((e.ctrlKey || e.metaKey) && e.key === '1') {
        e.preventDefault()
        if (!viewportRef.current) return
        const vp = viewportRef.current.getBoundingClientRect()
        const newZoom = fitToScreen(CANVAS_BASE_SIZE, canvasH, vp.width, vp.height)
        setZoom(newZoom)
        setPanOffset({
          x: (vp.width - CANVAS_BASE_SIZE * newZoom) / 2,
          y: (vp.height - canvasH * newZoom) / 2,
        })
        return
      }

      if (e.code === 'Space' && !e.repeat && !isInput) {
        e.preventDefault()
        setIsPanMode(true)
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setIsPanMode(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [canvasH, setZoom, setPanOffset])

  // Wheel zoom-to-mouse
  const handleWheelRef = useRef<(e: WheelEvent) => void>(() => {})
  handleWheelRef.current = (e: WheelEvent) => {
    if (!e.ctrlKey) return
    e.preventDefault()
    const rect = viewportRef.current!.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    const oldZoom = zoom
    const newZoom = Math.round(Math.min(5, Math.max(0.1, oldZoom + delta)) * 10) / 10
    const newPanX = mouseX - (mouseX - panOffset.x) * (newZoom / oldZoom)
    const newPanY = mouseY - (mouseY - panOffset.y) * (newZoom / oldZoom)
    setZoom(newZoom)
    setPanOffset({ x: newPanX, y: newPanY })
  }

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const fn = (e: WheelEvent) => handleWheelRef.current(e)
    el.addEventListener('wheel', fn, { passive: false })
    return () => el.removeEventListener('wheel', fn)
  }, [])

  // Center canvas on initial render
  useEffect(() => {
    if (!viewportRef.current) return
    const vp = viewportRef.current.getBoundingClientRect()
    setPanOffset({
      x: (vp.width - CANVAS_BASE_SIZE * zoom) / 2,
      y: (vp.height - canvasH * zoom) / 2,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // only on mount

  // Re-center when format changes
  useEffect(() => {
    if (!viewportRef.current) return
    const vp = viewportRef.current.getBoundingClientRect()
    setPanOffset({
      x: (vp.width - CANVAS_BASE_SIZE * zoom) / 2,
      y: (vp.height - canvasH * zoom) / 2,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [format])

  const handleCanvasContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setContextMenu({ x: e.clientX, y: e.clientY, elementId: null })
  }, [])

  const handleElementContextMenu = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (!selectedIds.includes(id)) selectElement(id)
    setContextMenu({ x: e.clientX, y: e.clientY, elementId: id })
  }, [selectedIds, selectElement])

  const handleElementSelect = useCallback((id: string, shiftKey: boolean) => {
    const el = elements.find((e) => e.id === id)
    if (el?.groupId && !shiftKey) {
      const groupIds = elements.filter((e) => e.groupId === el.groupId).map((e) => e.id)
      selectElements(groupIds)
    } else if (shiftKey) {
      toggleSelectElement(id)
    } else {
      selectElement(id)
    }
  }, [elements, selectElement, selectElements, toggleSelectElement])

  const handleUpdate = (id: string, updates: Partial<CanvasElement>) => {
    updateElement(id, updates)
  }

  const closeContextMenu = useCallback(() => setContextMenu(null), [])

  const getMarqueeStyle = () => {
    if (!marquee || !marquee.active) return null
    return {
      left: Math.min(marquee.startX, marquee.currentX),
      top: Math.min(marquee.startY, marquee.currentY),
      width: Math.abs(marquee.currentX - marquee.startX),
      height: Math.abs(marquee.currentY - marquee.startY),
    }
  }

  const marqueeStyle = getMarqueeStyle()

  const handleBoundsHit = useCallback(() => {
    setBoundsGlow(true)
    setTimeout(() => setBoundsGlow(false), 500)
  }, [])

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        ref={viewportRef}
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          background: 'var(--bg-primary)',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          cursor: isPanMode ? (isPanning ? 'grabbing' : 'grab') : 'default',
        }}
        onMouseDown={handleViewportMouseDown}
        onContextMenu={handleCanvasContextMenu}
        onClick={closeContextMenu}
      >
        {/* Rulers */}
        <RulerCorner />
        <Ruler
          orientation="horizontal"
          zoom={zoom}
          panOffset={panOffset}
          length={viewportSize.width}
          onGuideStart={handleGuideStart}
        />
        <Ruler
          orientation="vertical"
          zoom={zoom}
          panOffset={panOffset}
          length={viewportSize.height}
          onGuideStart={handleGuideStart}
        />

        {/* Drag guide preview line */}
        {dragGuide && (
          <div style={{
            position: 'absolute',
            ...(dragGuide.orientation === 'horizontal'
              ? {
                  top: dragGuide.screenPos - (viewportRef.current?.getBoundingClientRect()?.top ?? 0),
                  left: 20,
                  width: '100%',
                  height: 1,
                }
              : {
                  left: dragGuide.screenPos - (viewportRef.current?.getBoundingClientRect()?.left ?? 0),
                  top: 20,
                  width: 1,
                  height: '100%',
                }),
            background: '#00BFFF',
            opacity: 0.9,
            pointerEvents: 'none',
            zIndex: 9995,
          }} />
        )}

        {/* Pan/zoom transform container */}
        <div style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
          position: 'absolute',
          top: 0,
          left: 0,
        }}>
          {/* Shadow border around canvas */}
          <div style={{ position: 'absolute', inset: -1, borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg), var(--shadow-md)', pointerEvents: 'none' }} />

          {/* AlignToolbar for multi-select */}
          {selectedIds.length > 1 && <AlignToolbar />}

          <div
            ref={canvasRef}
            id="editor-canvas"
            data-testid="editor-canvas"
            onMouseDown={handleCanvasMouseDown}
            onContextMenu={handleCanvasContextMenu}
            style={{
              width: CANVAS_BASE_SIZE,
              height: canvasH,
              background: getBackground(),
              borderRadius: 'var(--radius-lg)',
              position: 'relative',
              overflow: 'hidden',
              cursor: isPanMode ? (isPanning ? 'grabbing' : 'grab') : 'default',
              userSelect: 'none',
              transition: 'height 0.3s cubic-bezier(0.4,0,0.2,1)',
              boxShadow: boundsGlow ? 'inset 0 0 12px 4px rgba(255, 69, 58, 0.6)' : undefined,
            }}
          >
            {getPatternOverlay()}

            {/* Grid overlay */}
            <GridOverlay width={CANVAS_BASE_SIZE} height={canvasH} gridSize={gridSize} visible={showGrid} />

            {/* Custom guides (cyan dashed lines, double-click to delete) */}
            <CustomGuides canvasWidth={CANVAS_BASE_SIZE} canvasHeight={canvasH} />

            {elements.map((el) => (
              <DraggableElement
                key={el.id}
                el={el}
                zoom={zoom}
                isSelected={selectedIds.length === 1 && selectedId === el.id}
                isMultiSelected={selectedIds.length > 1 && selectedIds.includes(el.id)}
                onSelect={handleElementSelect}
                onUpdate={handleUpdate}
                onContextMenu={handleElementContextMenu}
                onSnap={handleSnap}
                onSnapEnd={handleSnapEnd}
                onBoundsHit={handleBoundsHit}
                canvasWidth={CANVAS_BASE_SIZE}
                canvasHeight={canvasH}
              />
            ))}

            {/* Smart guides */}
            <SmartGuides guides={activeGuides} canvasWidth={CANVAS_BASE_SIZE} canvasHeight={canvasH} />

            {/* Distance labels */}
            {activeGuides.filter(g => g.distance != null).map((g, i) => (
              <DistanceLabel
                key={`dist-${i}`}
                orientation={g.orientation}
                position={g.position}
                distance={g.distance!}
                labelStart={g.labelStart!}
                labelEnd={g.labelEnd!}
              />
            ))}

            {marqueeStyle && (
              <div
                style={{
                  position: 'absolute',
                  left: marqueeStyle.left,
                  top: marqueeStyle.top,
                  width: marqueeStyle.width,
                  height: marqueeStyle.height,
                  border: '1.5px solid var(--accent)',
                  background: 'rgba(10,132,255,0.08)',
                  pointerEvents: 'none',
                  zIndex: 9998,
                }}
              />
            )}

            {elements.length === 0 && (
              <EmptyState onSetPanel={onSetPanel} />
            )}
          </div>
        </div>

        {/* ZoomToolbar floats over the viewport */}
        <ZoomToolbar viewportRef={viewportRef} />

        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            elementId={contextMenu.elementId}
            onClose={closeContextMenu}
          />
        )}
      </div>

      <SlideBar />
    </div>
  )
}

function EmptyState({ onSetPanel }: { onSetPanel?: (panel: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null)

  const actions = [
    { id: 'templates', icon: <LayoutTemplate size={13} />, label: 'Escolher Template', panel: 'templates' },
    { id: 'text', icon: <Type size={13} />, label: 'Adicionar Texto', panel: 'text' },
    { id: 'image', icon: <Image size={13} />, label: 'Upload de Imagem', panel: 'image' },
  ]

  const buttonStyle = (id: string): React.CSSProperties => ({
    pointerEvents: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    borderRadius: 'var(--radius-full)',
    border: '1px solid rgba(255,255,255,0.1)',
    background: hovered === id ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
    color: 'var(--text-secondary)',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    opacity: hovered === id ? 0.7 : 0.4,
  })

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        pointerEvents: 'none',
      }}
    >
      <LayoutTemplate size={32} style={{ opacity: 0.15 }} />
      <div style={{ fontSize: 14, opacity: 0.25, fontWeight: 500 }}>
        Comece seu design
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        {actions.map((action) => (
          <button
            key={action.id}
            style={buttonStyle(action.id)}
            onMouseEnter={() => setHovered(action.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={(e) => {
              e.stopPropagation()
              onSetPanel?.(action.panel)
            }}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
      </div>
    </div>
  )
}
