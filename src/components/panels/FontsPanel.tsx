import { useState, useEffect, useRef, useCallback } from 'react'
import { Search } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { GOOGLE_FONTS, FONT_CATEGORIES } from '@/constants/fonts'
import { useFontLoader, loadFont } from '@/hooks/useFontLoader'
import type { FontCategoryId } from '@/constants/fonts'

const RECENT_FONTS_KEY = 'postmaker-recent-fonts'
const MAX_RECENT = 8
const PRELOAD_COUNT = 10

function getInitialRecentFonts(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_FONTS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveRecentFonts(fonts: string[]): void {
  try {
    localStorage.setItem(RECENT_FONTS_KEY, JSON.stringify(fonts))
  } catch {
    // localStorage may be unavailable
  }
}

function addToRecent(prev: string[], fontName: string): string[] {
  const deduped = [fontName, ...prev.filter(f => f !== fontName)]
  return deduped.slice(0, MAX_RECENT)
}

export function FontsPanel() {
  const { selectedId, elements, updateElement } = useEditorStore(s => ({
    selectedId: s.selectedId,
    elements: s.elements,
    updateElement: s.updateElement,
  }))

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<FontCategoryId>('all')
  const [recentFonts, setRecentFonts] = useState<string[]>(getInitialRecentFonts)

  const fontLoader = useFontLoader()
  const listRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // Derive currently selected font from the selected element
  const selectedElement = selectedId ? elements.find(el => el.id === selectedId) : null
  const currentFont = selectedElement && 'fontFamily' in selectedElement ? selectedElement.fontFamily : null

  // Filter fonts by search and category
  const filteredFonts = GOOGLE_FONTS.filter(font => {
    const matchesSearch = search.trim() === '' || font.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'all' || font.category === activeCategory
    return matchesSearch && matchesCategory
  })

  // Pre-load first N visible fonts on mount
  useEffect(() => {
    const initialFonts = GOOGLE_FONTS.slice(0, PRELOAD_COUNT)
    initialFonts.forEach(f => loadFont(f.name, f.variants).catch(() => {}))
  }, [])

  // IntersectionObserver: load font when its row scrolls into view
  useEffect(() => {
    if (!listRef.current) return

    observerRef.current?.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const fontName = (entry.target as HTMLElement).dataset.fontName
            if (fontName) {
              const font = GOOGLE_FONTS.find(f => f.name === fontName)
              loadFont(fontName, font?.variants).catch(() => {})
            }
          }
        })
      },
      { root: listRef.current, rootMargin: '100px', threshold: 0 }
    )

    const rows = listRef.current.querySelectorAll('[data-font-name]')
    rows.forEach(row => observerRef.current!.observe(row))

    return () => observerRef.current?.disconnect()
  }, [filteredFonts])

  const handleFontClick = useCallback((fontName: string) => {
    const font = GOOGLE_FONTS.find(f => f.name === fontName)
    fontLoader.load(fontName, font?.variants)

    if (selectedId) {
      updateElement(selectedId, { fontFamily: fontName })
    }

    setRecentFonts(prev => {
      const next = addToRecent(prev, fontName)
      saveRecentFonts(next)
      return next
    })
  }, [selectedId, updateElement, fontLoader])

  const recentFontEntries = recentFonts
    .map(name => GOOGLE_FONTS.find(f => f.name === name))
    .filter(Boolean) as typeof GOOGLE_FONTS

  const categoryLabel = (category: string) => {
    switch (category) {
      case 'sans-serif': return 'Sans'
      case 'serif': return 'Serif'
      case 'display': return 'Display'
      case 'handwriting': return 'Script'
      case 'monospace': return 'Mono'
      default: return category
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, height: '100%' }}>

      {/* Search input */}
      <div style={{ padding: '8px 0 6px', position: 'relative' }}>
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-tertiary)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar fontes..."
          aria-label="Buscar fontes"
          style={{
            width: '100%',
            height: 36,
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 8,
            color: 'var(--text-primary)',
            fontSize: 13,
            paddingLeft: 32,
            paddingRight: 10,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Categorias de fontes"
        style={{
          display: 'flex',
          overflowX: 'auto',
          gap: 0,
          borderBottom: '1px solid var(--border-primary)',
          scrollbarWidth: 'none',
          flexShrink: 0,
        }}
      >
        {FONT_CATEGORIES.map(cat => {
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id as FontCategoryId)}
              style={{
                fontSize: 11,
                fontWeight: 400,
                height: 32,
                padding: '0 14px',
                border: 'none',
                borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                background: 'transparent',
                color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'all 0.15s',
              }}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Scrollable font list area */}
      <div
        ref={listRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          contain: 'content',
          paddingBottom: 8,
        }}
      >
        {/* Recent fonts section */}
        {recentFontEntries.length > 0 && (
          <div>
            <div style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--text-tertiary)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '10px 16px 4px',
            }}>
              Recentes
            </div>
            <div role="listbox" aria-label="Fontes recentes">
              {recentFontEntries.map(font => {
                const isSelected = currentFont === font.name
                const isLoading = fontLoader.loading.has(font.name)
                return (
                  <FontRow
                    key={`recent-${font.name}`}
                    fontName={font.name}
                    category={font.category}
                    isSelected={isSelected}
                    isLoading={isLoading}
                    onClick={handleFontClick}
                    categoryLabel={categoryLabel(font.category)}
                  />
                )
              })}
            </div>
          </div>
        )}

        {/* All fonts section */}
        <div>
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '10px 16px 4px',
          }}>
            Fontes
          </div>

          {filteredFonts.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '24px 16px',
              color: 'var(--text-tertiary)',
              fontSize: 13,
            }}>
              <div>Nenhuma fonte encontrada para &ldquo;{search}&rdquo;</div>
              <div style={{ marginTop: 4, fontSize: 12 }}>Tente outro termo de busca</div>
            </div>
          ) : (
            <div role="listbox" aria-label="Fontes disponiveis">
              {filteredFonts.map(font => {
                const isSelected = currentFont === font.name
                const isLoading = fontLoader.loading.has(font.name)
                return (
                  <FontRow
                    key={font.name}
                    fontName={font.name}
                    category={font.category}
                    isSelected={isSelected}
                    isLoading={isLoading}
                    onClick={handleFontClick}
                    categoryLabel={categoryLabel(font.category)}
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface FontRowProps {
  fontName: string
  category: string
  isSelected: boolean
  isLoading: boolean
  onClick: (name: string) => void
  categoryLabel: string
}

function FontRow({ fontName, isSelected, isLoading, onClick, categoryLabel }: FontRowProps) {
  return (
    <div
      role="option"
      aria-selected={isSelected}
      aria-label={isLoading ? 'Carregando fonte...' : fontName}
      data-font-name={fontName}
      onClick={() => onClick(fontName)}
      style={{
        height: 44,
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        cursor: 'pointer',
        background: isSelected ? 'var(--accent-bg)' : 'transparent',
        borderLeft: isSelected ? '2px solid var(--accent)' : '2px solid transparent',
        transition: 'background 0.12s',
      }}
      onMouseEnter={e => {
        if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'
      }}
      onMouseLeave={e => {
        if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent'
      }}
    >
      <span
        style={{
          fontFamily: fontName,
          fontSize: 20,
          fontWeight: 400,
          color: 'var(--text-primary)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          flex: 1,
          animation: isLoading ? 'pulse 1.5s ease-in-out infinite' : 'none',
          opacity: isLoading ? 0.6 : 1,
        }}
      >
        {fontName}
      </span>
      <span style={{
        fontSize: 11,
        fontWeight: 400,
        color: 'var(--text-tertiary)',
        flexShrink: 0,
        marginLeft: 8,
      }}>
        {categoryLabel}
      </span>
    </div>
  )
}
