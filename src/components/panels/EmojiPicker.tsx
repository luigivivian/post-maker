import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { EMOJI_CATEGORIES, RECENT_EMOJIS_KEY, MAX_RECENT_EMOJIS } from '@/constants/emojis'

function emojiToCodePoint(emoji: string): string {
  return [...emoji]
    .map(c => c.codePointAt(0)!.toString(16))
    .filter(cp => cp !== 'fe0f')
    .join('-')
}

export function emojiToTwemojiUrl(emoji: string): string {
  return `https://cdn.jsdelivr.net/npm/twemoji@14.0.2/assets/72x72/${emojiToCodePoint(emoji)}.png`
}

function EmojiImage({ emoji, size = 22 }: { emoji: string; size?: number }) {
  const [error, setError] = useState(false)

  if (error) {
    return <span style={{ fontSize: size, lineHeight: 1 }}>{emoji}</span>
  }

  return (
    <img
      src={emojiToTwemojiUrl(emoji)}
      alt={emoji}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setError(true)}
      style={{ pointerEvents: 'none', display: 'block' }}
    />
  )
}

interface EmojiPickerProps {
  onSelect: (emoji: string) => void
}

export function EmojiPicker({ onSelect }: EmojiPickerProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('recent')
  const [recentEmojis, setRecentEmojis] = useState<string[]>([])
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_EMOJIS_KEY)
      if (stored) {
        setRecentEmojis(JSON.parse(stored))
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  const saveToRecents = useCallback((emoji: string) => {
    setRecentEmojis((prev) => {
      const updated = [emoji, ...prev.filter((e) => e !== emoji)].slice(0, MAX_RECENT_EMOJIS)
      localStorage.setItem(RECENT_EMOJIS_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const handleSelect = useCallback((emoji: string) => {
    onSelect(emoji)
    saveToRecents(emoji)
  }, [onSelect, saveToRecents])

  const categories = useMemo(() => {
    return EMOJI_CATEGORIES.map((cat) =>
      cat.id === 'recent' ? { ...cat, emojis: recentEmojis } : cat
    )
  }, [recentEmojis])

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories
    const term = search.toLowerCase()
    const allEmojis = categories
      .filter((c) => c.id !== 'recent')
      .flatMap((c) => c.emojis)
      .filter((emoji) => emoji.toLowerCase().includes(term))
    const unique = [...new Set(allEmojis)]
    if (unique.length === 0) return []
    return [{ id: 'search', label: 'Resultados', icon: '🔍', emojis: unique }]
  }, [search, categories])

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId)
    const el = categoryRefs.current[categoryId]
    if (el && scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const top = el.offsetTop - container.offsetTop
      container.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const handleScroll = () => {
    if (search.trim() || !scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const scrollTop = container.scrollTop
    let closest = categories[0]?.id || 'recent'
    for (const cat of categories) {
      const el = categoryRefs.current[cat.id]
      if (el) {
        const offset = el.offsetTop - container.offsetTop
        if (offset <= scrollTop + 10) {
          closest = cat.id
        }
      }
    }
    setActiveCategory(closest)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Busca */}
      <div style={{ padding: '0 0 8px 0' }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar emoji..."
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            fontSize: 13,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Abas de categorias */}
      {!search.trim() && (
        <div
          style={{
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            paddingBottom: 8,
            scrollbarWidth: 'none',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              title={cat.label}
              style={{
                flex: '0 0 auto',
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-md)',
                border: 'none',
                background: activeCategory === cat.id ? 'var(--accent)' : 'transparent',
                cursor: 'pointer',
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background var(--transition-fast)',
                opacity: cat.id === 'recent' && recentEmojis.length === 0 ? 0.4 : 1,
              }}
            >
              <EmojiImage emoji={cat.icon} size={16} />
            </button>
          ))}
        </div>
      )}

      {/* Grid de emojis */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        style={{
          flex: 1,
          overflowY: 'auto',
          scrollbarWidth: 'thin',
        }}
      >
        {filteredCategories.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: 13,
              padding: '24px 0',
            }}
          >
            Nenhum emoji encontrado
          </div>
        )}
        {filteredCategories.map((cat) => (
          <div
            key={cat.id}
            ref={(el) => { categoryRefs.current[cat.id] = el }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                padding: '8px 0 4px',
              }}
            >
              {cat.label}
            </div>
            {cat.id === 'recent' && cat.emojis.length === 0 ? (
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  padding: '8px 0 12px',
                  fontStyle: 'italic',
                }}
              >
                Emojis usados aparecerao aqui
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, 1fr)',
                  gap: 4,
                }}
              >
                {cat.emojis.map((emoji, i) => (
                  <button
                    key={`${emoji}-${i}`}
                    onClick={() => handleSelect(emoji)}
                    style={{
                      width: 36,
                      height: 36,
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'background 0.15s ease, transform 0.15s ease',
                      padding: 0,
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)'
                      ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.15)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = 'transparent'
                      ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
                    }}
                  >
                    <EmojiImage emoji={emoji} size={22} />
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
