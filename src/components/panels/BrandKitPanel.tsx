import { useState, useEffect, useRef, useCallback } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import {
  getPresets,
  getActivePresetId,
  setActivePresetId,
  createPreset,
  updatePreset,
  deletePreset,
  duplicatePreset,
  exportPresetsToJSON,
  importPresetsFromJSON,
} from '@/services/brandPresets'
import { FONTS } from '@/constants/editor'
import type { BrandPreset } from '@/types/editor'
import {
  Plus,
  Trash2,
  Copy,
  Download,
  Upload,
  Check,
  X,
  Pencil,
  Palette,
} from 'lucide-react'

const FONT_LABELS = ['Principal', 'Secundaria', 'Destaque'] as const
const MAX_COLORS = 10
const MIN_COLORS = 2

const sectionLabel: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: 8,
  textTransform: 'uppercase',
  letterSpacing: '0.4px',
}

const smallBtn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  padding: '5px 10px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-primary)',
  background: 'var(--bg-tertiary)',
  color: 'var(--text-secondary)',
  fontSize: 11,
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
  whiteSpace: 'nowrap' as const,
}

const dangerBtn: React.CSSProperties = {
  ...smallBtn,
  color: 'var(--danger)',
  borderColor: 'var(--danger)',
}

export function BrandKitPanel() {
  const [presets, setPresets] = useState<BrandPreset[]>(() => getPresets())
  const [activeId, setActiveId] = useState<string | null>(() => getActivePresetId())
  const [editingName, setEditingName] = useState(false)
  const [nameValue, setNameValue] = useState('')
  const [editingColorIdx, setEditingColorIdx] = useState<number | null>(null)
  const [hoveredColorIdx, setHoveredColorIdx] = useState<number | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const nameInputRef = useRef<HTMLInputElement>(null)
  const colorInputRef = useRef<HTMLInputElement>(null)

  const updateElement = useEditorStore((s) => s.updateElement)
  const applyBrandToAll = useEditorStore((s) => s.applyBrandToAll)
  const addElement = useEditorStore((s) => s.addElement)
  const selectedId = useEditorStore((s) => s.selectedId)
  const elements = useEditorStore((s) => s.elements)

  const selectedEl = elements.find((e) => e.id === selectedId)

  // Resolve the active preset
  const activePreset = presets.find((p) => p.id === activeId) || presets[0] || null

  // Sync active ID if it's stale
  useEffect(() => {
    if (activePreset && activePreset.id !== activeId) {
      setActiveId(activePreset.id)
      setActivePresetId(activePreset.id)
    }
  }, [activePreset, activeId])

  const refreshPresets = useCallback(() => {
    const fresh = getPresets()
    setPresets(fresh)
    return fresh
  }, [])

  // --- Preset CRUD ---

  const handleSelectPreset = (id: string) => {
    setActiveId(id)
    setActivePresetId(id)
    setEditingName(false)
    setConfirmDelete(false)
  }

  const handleCreatePreset = () => {
    const p = createPreset()
    const fresh = refreshPresets()
    setActiveId(p.id)
    // Fresh presets already has the new one via createPreset -> setActivePresetId
    void fresh
  }

  const handleDuplicatePreset = () => {
    if (!activePreset) return
    const dup = duplicatePreset(activePreset.id)
    if (dup) {
      refreshPresets()
      setActiveId(dup.id)
      setActivePresetId(dup.id)
    }
  }

  const handleDeletePreset = () => {
    if (!activePreset) return
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    deletePreset(activePreset.id)
    const fresh = refreshPresets()
    setActiveId(fresh[0]?.id || null)
    setConfirmDelete(false)
  }

  // --- Name editing ---

  const startEditingName = () => {
    if (!activePreset) return
    setNameValue(activePreset.name)
    setEditingName(true)
    setTimeout(() => nameInputRef.current?.select(), 0)
  }

  const saveName = () => {
    if (!activePreset) return
    const trimmed = nameValue.trim()
    if (trimmed && trimmed !== activePreset.name) {
      updatePreset(activePreset.id, { name: trimmed })
      refreshPresets()
    }
    setEditingName(false)
  }

  // --- Colors ---

  const handleColorClick = (color: string) => {
    if (!selectedId || !selectedEl) return
    if (selectedEl.type === 'text' || selectedEl.type === 'shape') {
      updateElement(selectedId, { color })
    }
  }

  const handleColorDoubleClick = (idx: number) => {
    setEditingColorIdx(idx)
    setTimeout(() => colorInputRef.current?.click(), 0)
  }

  const handleColorChange = (idx: number, color: string) => {
    if (!activePreset) return
    const colors = [...activePreset.colors]
    colors[idx] = color
    updatePreset(activePreset.id, { colors })
    refreshPresets()
  }

  const handleAddColor = () => {
    if (!activePreset || activePreset.colors.length >= MAX_COLORS) return
    const colors = [...activePreset.colors, '#888888']
    updatePreset(activePreset.id, { colors })
    refreshPresets()
  }

  const handleRemoveColor = (idx: number) => {
    if (!activePreset || activePreset.colors.length <= MIN_COLORS) return
    const colors = activePreset.colors.filter((_, i) => i !== idx)
    updatePreset(activePreset.id, { colors })
    refreshPresets()
  }

  // --- Fonts ---

  const handleFontChange = (idx: number, fontName: string) => {
    if (!activePreset) return
    const fonts = [...activePreset.fonts]
    fonts[idx] = fontName
    updatePreset(activePreset.id, { fonts })
    refreshPresets()
  }

  const handleFontApply = (font: string) => {
    if (!selectedId || !selectedEl) return
    if (selectedEl.type === 'text') {
      updateElement(selectedId, { fontFamily: font })
    }
  }

  // --- Logo ---

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activePreset) return
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      updatePreset(activePreset.id, { logo: ev.target?.result as string })
      refreshPresets()
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleRemoveLogo = () => {
    if (!activePreset) return
    updatePreset(activePreset.id, { logo: null })
    refreshPresets()
  }

  const handleAddLogoToCanvas = () => {
    if (!activePreset?.logo) return
    addElement({
      type: 'image',
      x: 150,
      y: 150,
      width: 120,
      height: 120,
      rotation: 0,
      opacity: 1,
      locked: false,
      visible: true,
      src: activePreset.logo,
      objectFit: 'contain',
      borderRadius: 0,
      filter: '',
    })
  }

  // --- Apply brand ---

  const handleApplyToAll = () => {
    if (!activePreset || elements.length === 0) return
    applyBrandToAll(activePreset.colors[0], activePreset.colors[1], activePreset.fonts[0])
  }

  // --- Import / Export ---

  const handleExport = () => {
    exportPresetsToJSON(presets)
  }

  const handleImport = async () => {
    const imported = await importPresetsFromJSON()
    if (imported && imported.length > 0) {
      const fresh = refreshPresets()
      setActiveId(imported[0].id)
      setActivePresetId(imported[0].id)
      void fresh
    }
  }

  if (!activePreset) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* ── Preset Selector ── */}
      <div>
        <div style={sectionLabel}>Preset da Marca</div>
        <select
          value={activePreset.id}
          onChange={(e) => handleSelectPreset(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            fontSize: 12,
            fontWeight: 500,
            cursor: 'pointer',
            outline: 'none',
            marginBottom: 8,
          }}
        >
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={handleCreatePreset} style={smallBtn} title="Novo preset">
            <Plus size={12} />
            Novo
          </button>
          <button onClick={handleDuplicatePreset} style={smallBtn} title="Duplicar preset">
            <Copy size={12} />
            Duplicar
          </button>
          {presets.length > 1 && (
            <button
              onClick={handleDeletePreset}
              style={confirmDelete ? { ...dangerBtn, background: 'var(--danger)', color: '#fff' } : dangerBtn}
              title={confirmDelete ? 'Clique novamente para confirmar' : 'Excluir preset'}
            >
              {confirmDelete ? <Check size={12} /> : <Trash2 size={12} />}
              {confirmDelete ? 'Confirmar' : 'Excluir'}
            </button>
          )}
          {confirmDelete && (
            <button
              onClick={() => setConfirmDelete(false)}
              style={smallBtn}
              title="Cancelar exclusao"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* ── Preset Name (inline editable) ── */}
      <div>
        <div style={sectionLabel}>Nome do Preset</div>
        {editingName ? (
          <div style={{ display: 'flex', gap: 4 }}>
            <input
              ref={nameInputRef}
              type="text"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveName()
                if (e.key === 'Escape') setEditingName(false)
              }}
              onBlur={saveName}
              autoFocus
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--accent)',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 500,
                outline: 'none',
              }}
            />
            <button onClick={saveName} style={smallBtn} title="Salvar">
              <Check size={12} />
            </button>
          </div>
        ) : (
          <button
            onClick={startEditingName}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              color: 'var(--text-primary)',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'border-color var(--transition-fast)',
            }}
          >
            <span>{activePreset.name}</span>
            <Pencil size={12} style={{ color: 'var(--text-tertiary)' }} />
          </button>
        )}
      </div>

      {/* ── Colors ── */}
      <div>
        <div style={sectionLabel}>Cores da Marca</div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 6,
          }}
        >
          {activePreset.colors.map((color, i) => (
            <div
              key={i}
              style={{ position: 'relative' }}
              onMouseEnter={() => setHoveredColorIdx(i)}
              onMouseLeave={() => setHoveredColorIdx(null)}
            >
              <button
                onClick={() => handleColorClick(color)}
                onDoubleClick={() => handleColorDoubleClick(i)}
                title={`${color} — Clique para aplicar, duplo-clique para editar`}
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid var(--border-secondary)',
                  background: color,
                  cursor: 'pointer',
                  transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
                  transform: hoveredColorIdx === i ? 'scale(1.1)' : 'scale(1)',
                  boxShadow: hoveredColorIdx === i ? `0 2px 8px ${color}44` : 'none',
                }}
              />
              {/* Remove button on hover */}
              {hoveredColorIdx === i && activePreset.colors.length > MIN_COLORS && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemoveColor(i)
                  }}
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 16,
                    height: 16,
                    borderRadius: 'var(--radius-full)',
                    border: 'none',
                    background: 'var(--danger)',
                    color: '#fff',
                    fontSize: 10,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                    padding: 0,
                    lineHeight: 1,
                  }}
                  title="Remover cor"
                >
                  <X size={10} />
                </button>
              )}
              {/* Native color picker (hidden, triggered by double-click) */}
              {editingColorIdx === i && (
                <input
                  ref={colorInputRef}
                  type="color"
                  value={color}
                  onChange={(e) => handleColorChange(i, e.target.value)}
                  onBlur={() => setEditingColorIdx(null)}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    width: 0,
                    height: 0,
                    padding: 0,
                    border: 'none',
                    opacity: 0,
                    pointerEvents: 'none',
                  }}
                />
              )}
            </div>
          ))}
        </div>
        {activePreset.colors.length < MAX_COLORS && (
          <button
            onClick={handleAddColor}
            style={{
              ...smallBtn,
              width: '100%',
              marginTop: 8,
              justifyContent: 'center',
            }}
          >
            <Plus size={12} />
            Adicionar cor
          </button>
        )}
      </div>

      {/* ── Fonts ── */}
      <div>
        <div style={sectionLabel}>Fontes da Marca</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {activePreset.fonts.map((font, i) => (
            <div key={i}>
              <div
                style={{
                  fontSize: 10,
                  color: 'var(--text-tertiary)',
                  marginBottom: 3,
                  fontWeight: 500,
                }}
              >
                {FONT_LABELS[i]}
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <select
                  value={font}
                  onChange={(e) => handleFontChange(i, e.target.value)}
                  style={{
                    flex: 1,
                    padding: '7px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-primary)',
                    background: 'var(--bg-tertiary)',
                    color: 'var(--text-primary)',
                    fontSize: 12,
                    fontFamily: font,
                    cursor: 'pointer',
                    outline: 'none',
                  }}
                >
                  {FONTS.map((f) => (
                    <option key={f.name} value={f.name} style={{ fontFamily: f.name }}>
                      {f.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => handleFontApply(font)}
                  title={`Aplicar "${font}" ao elemento selecionado`}
                  style={{
                    ...smallBtn,
                    padding: '5px 8px',
                    fontSize: 10,
                  }}
                >
                  Aplicar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Logo ── */}
      <div>
        <div style={sectionLabel}>Logo da Marca</div>
        {activePreset.logo ? (
          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              padding: 12,
              textAlign: 'center',
            }}
          >
            <img
              src={activePreset.logo}
              alt="Logo"
              style={{
                maxWidth: '100%',
                maxHeight: 80,
                objectFit: 'contain',
                borderRadius: 'var(--radius-sm)',
              }}
            />
            <div style={{ display: 'flex', gap: 6, marginTop: 8, justifyContent: 'center' }}>
              <button onClick={handleAddLogoToCanvas} style={smallBtn} title="Adicionar logo ao canvas">
                <Plus size={12} />
                Adicionar ao canvas
              </button>
              <button onClick={handleRemoveLogo} style={dangerBtn} title="Remover logo">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ) : (
          <label
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: 20,
              borderRadius: 'var(--radius-md)',
              border: '2px dashed var(--border-secondary)',
              background: 'var(--bg-tertiary)',
              cursor: 'pointer',
              fontSize: 11,
              color: 'var(--text-tertiary)',
              transition: 'all var(--transition-fast)',
            }}
          >
            <Upload size={20} style={{ opacity: 0.5 }} />
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              style={{ display: 'none' }}
            />
            Clique para enviar logo
          </label>
        )}
      </div>

      {/* ── Apply Brand ── */}
      <div>
        <button
          onClick={handleApplyToAll}
          disabled={elements.length === 0}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background:
              elements.length > 0
                ? 'linear-gradient(135deg, var(--accent), #5E5CE6)'
                : 'var(--bg-tertiary)',
            color: elements.length > 0 ? '#fff' : 'var(--text-tertiary)',
            fontSize: 13,
            fontWeight: 600,
            cursor: elements.length > 0 ? 'pointer' : 'default',
            transition: 'opacity var(--transition-fast)',
            boxShadow: elements.length > 0 ? '0 2px 12px var(--accent-shadow)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Palette size={14} />
          Aplicar Marca ao Canvas
        </button>
        <div
          style={{
            fontSize: 10,
            color: 'var(--text-tertiary)',
            marginTop: 6,
            lineHeight: 1.5,
          }}
        >
          Aplica Cor 1 nos textos, Cor 2 nas formas, e Fonte Principal em todos os textos.
        </div>
      </div>

      {/* ── Import / Export ── */}
      <div>
        <div style={sectionLabel}>Importar / Exportar</div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={handleExport} style={{ ...smallBtn, flex: 1, justifyContent: 'center' }}>
            <Download size={12} />
            Exportar Presets
          </button>
          <button onClick={handleImport} style={{ ...smallBtn, flex: 1, justifyContent: 'center' }}>
            <Upload size={12} />
            Importar Presets
          </button>
        </div>
      </div>

      {/* ── Hint ── */}
      <div
        style={{
          fontSize: 10,
          color: 'var(--text-tertiary)',
          lineHeight: 1.5,
          padding: '8px 10px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-tertiary)',
        }}
      >
        Selecione um elemento e clique em uma cor ou fonte para aplicar individualmente.
        Duplo-clique na cor para editar.
      </div>
    </div>
  )
}
