import { useState, useCallback } from 'react'
import { getFontUrl } from '@/constants/fonts'

// Global tracking (outside React) — persists across component remounts
const loadedFonts = new Set<string>()
const loadingFonts = new Map<string, Promise<void>>()

/**
 * Loads a Google Font on-demand via a <link> tag injection and waits for
 * document.fonts.ready before resolving.  Subsequent calls for the same font
 * return immediately.
 */
export function loadFont(fontName: string, variants: string[] = ['400', '700']): Promise<void> {
  if (loadedFonts.has(fontName)) return Promise.resolve()
  if (loadingFonts.has(fontName)) return loadingFonts.get(fontName)!

  const url = getFontUrl(fontName, variants)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = url

  const promise = new Promise<void>((resolve, reject) => {
    link.onload = () => {
      // Wait for the font face to actually be available for rendering
      document.fonts.ready.then(() => {
        loadedFonts.add(fontName)
        loadingFonts.delete(fontName)
        resolve()
      })
    }
    link.onerror = () => {
      loadingFonts.delete(fontName)
      reject(new Error(`Failed to load font: ${fontName}`))
    }
  })

  document.head.appendChild(link)
  loadingFonts.set(fontName, promise)
  return promise
}

/**
 * Returns true if the font has already been loaded in this session.
 */
export function isFontLoaded(fontName: string): boolean {
  return loadedFonts.has(fontName)
}

/**
 * React hook that exposes font loading state and a stable `load` callback.
 * Tracks which fonts are currently being fetched (for loading indicators).
 */
export function useFontLoader() {
  const [loading, setLoading] = useState<Set<string>>(new Set())

  const load = useCallback(async (fontName: string, variants?: string[]) => {
    if (isFontLoaded(fontName)) return
    setLoading(prev => new Set(prev).add(fontName))
    try {
      await loadFont(fontName, variants)
    } catch (err) {
      console.warn(`[useFontLoader] Could not load "${fontName}":`, err)
    } finally {
      setLoading(prev => {
        const next = new Set(prev)
        next.delete(fontName)
        return next
      })
    }
  }, [])

  return { load, loading, isFontLoaded }
}
