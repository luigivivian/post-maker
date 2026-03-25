import { ZoomIn, ZoomOut, Maximize } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { Tooltip } from '@/components/ui/Tooltip'
import { useEditorStore } from '@/store/useEditorStore'
import { fitToScreen } from '@/utils/canvasMath'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'

interface ZoomToolbarProps {
  viewportRef: React.RefObject<HTMLDivElement | null>
}

export function ZoomToolbar({ viewportRef }: ZoomToolbarProps) {
  const { zoom, setZoom, panOffset, setPanOffset, format } = useEditorStore()

  const handleZoomChange = (delta: number) => {
    const vp = viewportRef.current?.getBoundingClientRect()
    if (!vp) { setZoom(zoom + delta); return }
    const oldZoom = zoom
    const newZoom = Math.round(Math.min(5, Math.max(0.1, oldZoom + delta)) * 10) / 10
    // Anchor zoom to viewport center
    const cx = vp.width / 2
    const cy = vp.height / 2
    const newPanX = cx - (cx - panOffset.x) * (newZoom / oldZoom)
    const newPanY = cy - (cy - panOffset.y) * (newZoom / oldZoom)
    setZoom(newZoom)
    setPanOffset({ x: newPanX, y: newPanY })
  }

  const handleFitToScreen = () => {
    const vp = viewportRef.current?.getBoundingClientRect()
    if (!vp) return
    const fmt = FORMATS[format]
    const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)
    const newZoom = fitToScreen(CANVAS_BASE_SIZE, canvasH, vp.width, vp.height)
    setZoom(newZoom)
    setPanOffset({
      x: (vp.width - CANVAS_BASE_SIZE * newZoom) / 2,
      y: (vp.height - canvasH * newZoom) / 2,
    })
  }

  return (
    <div style={{
      position: 'absolute',
      bottom: 16,
      right: 16,
      zIndex: 9999,
    }}>
      <div style={{
        background: 'var(--bg-elevated)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        padding: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
      }}>
        <Tooltip content="Diminuir zoom (Ctrl+-)" position="top">
          <IconButton
            icon={<ZoomOut size={13} />}
            size="sm"
            onClick={() => handleZoomChange(-0.1)}
          />
        </Tooltip>

        <span style={{
          fontSize: 11,
          fontWeight: 500,
          color: zoom !== 1 ? 'var(--accent)' : 'var(--text-primary)',
          minWidth: 40,
          textAlign: 'center',
          userSelect: 'none',
        }}>
          {Math.round(zoom * 100)}%
        </span>

        <Tooltip content="Aumentar zoom (Ctrl++)" position="top">
          <IconButton
            icon={<ZoomIn size={13} />}
            size="sm"
            onClick={() => handleZoomChange(0.1)}
          />
        </Tooltip>

        <div style={{ width: 1, height: 16, background: 'var(--border-primary)' }} />

        <Tooltip content="Ajustar ao ecra (Ctrl+1)" position="top">
          <IconButton
            icon={<Maximize size={13} />}
            size="sm"
            onClick={handleFitToScreen}
          />
        </Tooltip>
      </div>
    </div>
  )
}
