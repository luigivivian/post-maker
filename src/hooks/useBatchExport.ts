import { useState, useCallback } from 'react'
import { toPng, toJpeg } from 'html-to-image'
import { useEditorStore } from '@/store/useEditorStore'
import type { FormatKey } from '@/types/editor'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'

interface BatchExportOptions {
  formats: FormatKey[]
  fileFormat: 'png' | 'jpg'
  quality: number
}

export function useBatchExport() {
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  const exportBatch = useCallback(async (options: BatchExportOptions) => {
    const { formats, fileFormat, quality } = options
    const store = useEditorStore.getState()
    const originalFormat = store.format
    const canvas = document.getElementById('editor-canvas')
    if (!canvas || formats.length === 0) return

    setExporting(true)
    setProgress(0)

    // Deselect
    store.selectElement(null)
    await new Promise((r) => setTimeout(r, 100))

    const fn = fileFormat === 'png' ? toPng : toJpeg

    try {
      for (let i = 0; i < formats.length; i++) {
        const fmt = formats[i]
        store.setFormat(fmt)

        // Wait for re-render
        await new Promise((r) => setTimeout(r, 300))

        const dataUrl = await fn(canvas, {
          pixelRatio: quality,
          quality: fileFormat === 'jpg' ? 0.95 : undefined,
          cacheBust: true,
        })

        const link = document.createElement('a')
        link.download = `post-maker-${fmt}-${Date.now()}.${fileFormat}`
        link.href = dataUrl
        link.click()

        setProgress(Math.round(((i + 1) / formats.length) * 100))

        // Delay between downloads
        if (i < formats.length - 1) {
          await new Promise((r) => setTimeout(r, 200))
        }
      }
    } catch (err) {
      console.error('Batch export failed:', err)
    } finally {
      // Restore original format
      store.setFormat(originalFormat)
      setExporting(false)
      setProgress(100)
    }
  }, [])

  return { exportBatch, exporting, progress }
}
