import { useRef, useState, useCallback } from 'react'
import { Upload, Search, Loader2, Image } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'

const SUGGESTIONS = [
  'nature', 'abstract', 'texture', 'gradient', 'minimal',
  'neon', 'space', 'city', 'ocean', 'mountain',
  'flowers', 'food', 'technology', 'art', 'pattern',
]

const generateResults = (query: string, count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: `${query}-${i}`,
    url: `https://source.unsplash.com/600x600/?${encodeURIComponent(query)}&sig=${Date.now() + i}`,
    thumb: `https://source.unsplash.com/200x200/?${encodeURIComponent(query)}&sig=${Date.now() + i}`,
  }))

type Tab = 'upload' | 'search'

export function ImagePanel() {
  const [activeTab, setActiveTab] = useState<Tab>('upload')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { addElement, setBackground, format } = useEditorStore()
  const fmt = FORMATS[format]
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{ id: string; url: string; thumb: string }[]>([])
  const [loading, setLoading] = useState(false)

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      const src = ev.target?.result as string
      addElement({
        type: 'image',
        src,
        x: 0,
        y: 0,
        width: CANVAS_BASE_SIZE,
        height: canvasH,
        rotation: 0,
        opacity: 1,
        locked: false,
        visible: true,
        objectFit: 'cover',
        borderRadius: 0,
        filter: 'none',
      })
    }
    reader.readAsDataURL(file)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) return
    setLoading(true)
    const newResults = generateResults(searchQuery.trim(), 8)
    setResults(newResults)
    setLoading(false)
  }, [])

  const addAsElement = (url: string) => {
    addElement({
      type: 'image',
      src: url,
      x: 50,
      y: 50,
      width: 300,
      height: 300,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
      objectFit: 'cover',
      borderRadius: 0,
      filter: 'none',
    })
  }

  const tabStyle = (tab: Tab): React.CSSProperties => ({
    flex: 1,
    padding: '6px 0',
    border: 'none',
    borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
    background: 'transparent',
    color: activeTab === tab ? 'var(--accent)' : 'var(--text-tertiary)',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Tab bar */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-primary)' }}>
        <button style={tabStyle('upload')} onClick={() => setActiveTab('upload')}>
          Upload
        </button>
        <button style={tabStyle('search')} onClick={() => setActiveTab('search')}>
          Buscar
        </button>
      </div>

      {/* Upload tab */}
      {activeTab === 'upload' && (
        <>
          <button
            className="drop-zone"
            onClick={() => fileInputRef.current?.click()}
            style={{
              padding: 28,
              borderRadius: 'var(--radius-lg)',
              border: '2px dashed var(--border-secondary)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              fontSize: 12,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Upload size={28} style={{ opacity: 0.4 }} />
            <span style={{ fontWeight: 500 }}>Upload de imagem</span>
            <span style={{ fontSize: 10, opacity: 0.4 }}>PNG, JPG, WEBP, SVG</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleUpload}
          />
        </>
      )}

      {/* Search tab */}
      {activeTab === 'search' && (
        <>
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)',
              }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              placeholder="Buscar imagens..."
              style={{
                width: '100%',
                padding: '8px 10px 8px 32px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-primary)',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                fontSize: 12,
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                className="tag"
                onClick={() => {
                  setQuery(s)
                  handleSearch(s)
                }}
                style={{
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-primary)',
                  background: query === s ? 'var(--accent-bg)' : 'transparent',
                  color: query === s ? 'var(--accent)' : 'var(--text-tertiary)',
                  fontSize: 10,
                  cursor: 'pointer',
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {loading && (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
              <Loader2 size={20} style={{ animation: 'spin 1s linear infinite', color: 'var(--accent)' }} />
            </div>
          )}

          {results.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {results.map((r) => (
                <div
                  key={r.id}
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    aspectRatio: '1',
                    background: 'var(--bg-tertiary)',
                  }}
                >
                  <img
                    src={r.thumb}
                    alt=""
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0,0,0,0.5)',
                      display: 'flex',
                      gap: 4,
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: 'opacity var(--transition-fast)',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0' }}
                  >
                    <button
                      onClick={() => addAsElement(r.url)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: 'var(--accent)',
                        color: '#fff',
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Image size={10} /> Elemento
                    </button>
                    <button
                      onClick={() => setBackground({ type: 'image', value: r.url })}
                      style={{
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid rgba(255,255,255,0.3)',
                        background: 'transparent',
                        color: '#fff',
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Fundo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {results.length === 0 && !loading && (
            <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-tertiary)', fontSize: 12 }}>
              <Image size={24} style={{ opacity: 0.3, display: 'block', margin: '0 auto 8px' }} />
              Busque por imagens gratuitas
            </div>
          )}
        </>
      )}
    </div>
  )
}
