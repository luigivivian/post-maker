import { useState, useMemo, useCallback } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'
import { STICKER_PACKS, ICON_STICKERS } from '@/constants/stickers'
import { EmojiPicker } from './EmojiPicker'

type TabId = 'emojis' | 'icons' | 'stickers'

export function StickersPanel() {
  const { addElement, format } = useEditorStore()
  const fmt = FORMATS[format]
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)

  const [activeTab, setActiveTab] = useState<TabId>('emojis')
  const [iconSearch, setIconSearch] = useState('')
  const [iconCategory, setIconCategory] = useState('all')
  const [stickerPack, setStickerPack] = useState('all')

  const addEmojiSticker = useCallback((emoji: string) => {
    addElement({
      type: 'sticker',
      emoji,
      stickerType: 'emoji',
      x: CANVAS_BASE_SIZE / 2 - 50,
      y: canvasH / 2 - 50,
      width: 100,
      height: 100,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
    })
  }, [addElement, canvasH])

  const addSvgSticker = useCallback((svgContent: string) => {
    addElement({
      type: 'sticker',
      emoji: '',
      stickerType: 'svg',
      svgContent,
      x: CANVAS_BASE_SIZE / 2 - 50,
      y: canvasH / 2 - 50,
      width: 100,
      height: 100,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
    })
  }, [addElement, canvasH])

  const filteredIcons = useMemo(() => {
    const term = iconSearch.toLowerCase().trim()
    return ICON_STICKERS
      .filter(cat => iconCategory === 'all' || cat.id === iconCategory)
      .flatMap(cat => cat.icons)
      .filter(icon => !term || icon.label.toLowerCase().includes(term) || icon.id.toLowerCase().includes(term))
  }, [iconSearch, iconCategory])

  const filteredStickers = useMemo(() => {
    if (stickerPack === 'all') return STICKER_PACKS.flatMap(p => p.stickers.map(s => ({ ...s, packId: p.id })))
    const pack = STICKER_PACKS.find(p => p.id === stickerPack)
    return pack ? pack.stickers.map(s => ({ ...s, packId: pack.id })) : []
  }, [stickerPack])

  const tabStyle = (t: TabId) => ({
    flex: 1,
    padding: '7px 0',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    background: activeTab === t ? 'var(--accent)' : 'var(--bg-tertiary)',
    color: activeTab === t ? '#fff' : 'var(--text-secondary)',
    fontSize: 11,
    fontWeight: 600 as const,
    cursor: 'pointer' as const,
    transition: 'all 0.15s ease',
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
        <button style={tabStyle('emojis')} onClick={() => setActiveTab('emojis')}>Emojis</button>
        <button style={tabStyle('icons')} onClick={() => setActiveTab('icons')}>Icones</button>
        <button style={tabStyle('stickers')} onClick={() => setActiveTab('stickers')}>Stickers</button>
      </div>

      {/* Emojis Tab */}
      {activeTab === 'emojis' && (
        <div style={{ flex: 1, minHeight: 0 }}>
          <EmojiPicker onSelect={addEmojiSticker} />
        </div>
      )}

      {/* Icons Tab */}
      {activeTab === 'icons' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 0 }}>
          {/* Search */}
          <input
            type="text"
            value={iconSearch}
            onChange={(e) => setIconSearch(e.target.value)}
            placeholder="Buscar icone..."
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
              flexShrink: 0,
            }}
          />

          {/* Category pills */}
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', flexShrink: 0 }}>
            <button
              onClick={() => setIconCategory('all')}
              style={{
                padding: '4px 8px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: iconCategory === 'all' ? 'var(--bg-hover)' : 'transparent',
                color: iconCategory === 'all' ? 'var(--text-primary)' : 'var(--text-tertiary)',
                fontSize: 10,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Todos
            </button>
            {ICON_STICKERS.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setIconCategory(cat.id)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: iconCategory === cat.id ? 'var(--bg-hover)' : 'transparent',
                  color: iconCategory === cat.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  fontSize: 10,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Icon grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 4,
              flex: 1,
              overflowY: 'auto',
              alignContent: 'start',
            }}
          >
            {filteredIcons.map((icon) => (
              <button
                key={icon.id}
                className="swatch"
                onClick={() => addSvgSticker(icon.svg)}
                title={icon.label}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-primary)',
                  background: 'var(--bg-tertiary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                  color: 'var(--text-primary)',
                }}
              >
                <div
                  style={{ width: '100%', height: '100%' }}
                  dangerouslySetInnerHTML={{ __html: icon.svg }}
                />
              </button>
            ))}
            {filteredIcons.length === 0 && (
              <div
                style={{
                  gridColumn: '1 / -1',
                  textAlign: 'center',
                  color: 'var(--text-secondary)',
                  fontSize: 13,
                  padding: '24px 0',
                }}
              >
                Nenhum icone encontrado
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stickers Tab */}
      {activeTab === 'stickers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 0 }}>
          {/* Pack filter pills */}
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', flexShrink: 0 }}>
            <button
              onClick={() => setStickerPack('all')}
              style={{
                padding: '4px 8px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: stickerPack === 'all' ? 'var(--bg-hover)' : 'transparent',
                color: stickerPack === 'all' ? 'var(--text-primary)' : 'var(--text-tertiary)',
                fontSize: 10,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Todos
            </button>
            {STICKER_PACKS.map((pack) => (
              <button
                key={pack.id}
                onClick={() => setStickerPack(pack.id)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: stickerPack === pack.id ? 'var(--bg-hover)' : 'transparent',
                  color: stickerPack === pack.id ? 'var(--text-primary)' : 'var(--text-tertiary)',
                  fontSize: 10,
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <span style={{ fontSize: 12 }}>{pack.icon}</span>
                {pack.label}
              </button>
            ))}
          </div>

          {/* Sticker grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 4,
              flex: 1,
              overflowY: 'auto',
              alignContent: 'start',
            }}
          >
            {filteredStickers.map((sticker) => (
              <button
                key={sticker.id}
                className="swatch"
                onClick={() => addSvgSticker(sticker.svg)}
                title={sticker.label}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-primary)',
                  background: 'var(--bg-tertiary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 8,
                  color: 'var(--text-primary)',
                }}
              >
                <div
                  style={{ width: '100%', height: '100%' }}
                  dangerouslySetInnerHTML={{ __html: sticker.svg }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
