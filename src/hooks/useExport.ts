import { useCallback, useState } from 'react'
import { toPng, toJpeg } from 'html-to-image'
import { useEditorStore } from '@/store/useEditorStore'

type ExportFormat = 'png' | 'jpg'

export function useExport() {
  const [exporting, setExporting] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const selectElement = useEditorStore((s) => s.selectElement)

  const exportCanvas = useCallback(async (format: ExportFormat = 'png', quality = 2) => {
    const canvas = document.getElementById('editor-canvas')
    if (!canvas) return

    setExporting(true)
    selectElement(null)

    // Small delay to let selection clear
    await new Promise((r) => setTimeout(r, 100))

    // Ensure all loaded Google Fonts are fully rendered before capture
    await document.fonts.ready

    try {
      const fn = format === 'png' ? toPng : toJpeg
      const dataUrl = await fn(canvas, {
        pixelRatio: quality,
        quality: format === 'jpg' ? 0.95 : undefined,
        cacheBust: true,
      })

      const link = document.createElement('a')
      link.download = `post-maker-${Date.now()}.${format}`
      link.href = dataUrl
      link.click()

      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
    } catch (err) {
      console.error('Export failed:', err)
    } finally {
      setExporting(false)
    }
  }, [selectElement])

  return { exportCanvas, exporting, showToast }
}
