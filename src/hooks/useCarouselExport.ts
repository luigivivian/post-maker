import { useState, useCallback } from 'react'
import { toPng, toJpeg } from 'html-to-image'
import { useEditorStore } from '@/store/useEditorStore'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}

export function useCarouselExport() {
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  const exportAllSlides = useCallback(
    async (format: 'png' | 'jpg', quality: number = 2) => {
      const { activeSlideIndex, setActiveSlide, selectElement, getSlides } =
        useEditorStore.getState()

      const slides = getSlides()
      const totalSlides = slides.length
      const originalIndex = activeSlideIndex
      const capture = format === 'png' ? toPng : toJpeg

      setExporting(true)
      setProgress(0)

      const images: string[] = []

      try {
        for (let i = 0; i < totalSlides; i++) {
          setActiveSlide(i)
          selectElement(null)

          await delay(300)

          const canvas = document.getElementById('editor-canvas')
          if (!canvas) {
            throw new Error('Canvas element #editor-canvas not found')
          }

          const dataUrl = await capture(canvas, { pixelRatio: quality })
          images.push(dataUrl)

          setProgress((i + 1) / totalSlides)
        }

        setActiveSlide(originalIndex)

        const ext = format === 'png' ? 'png' : 'jpg'

        if (images.length === 1) {
          triggerDownload(images[0], `post.${ext}`)
        } else {
          for (let i = 0; i < images.length; i++) {
            triggerDownload(images[i], `slide-${i + 1}.${ext}`)
            if (i < images.length - 1) {
              await delay(200)
            }
          }
        }
      } catch (error) {
        console.error('Erro ao exportar slides do carrossel:', error)
      } finally {
        setActiveSlide(originalIndex)
        setExporting(false)
      }
    },
    []
  )

  return { exportAllSlides, exporting, progress }
}
