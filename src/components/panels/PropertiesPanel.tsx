import { useState, useEffect, useRef, type ReactNode } from 'react'
import {
  Trash2, ChevronUp, ChevronDown, Copy, RotateCcw, ChevronRight,
  AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  AlignHorizontalSpaceBetween, AlignVerticalSpaceBetween,
  Lock, LockOpen, CopyPlus,
} from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { FONTS, IMAGE_FILTERS, TEXT_EFFECTS } from '@/constants/editor'
import { Label, IconButton, ToggleButton, Slider, ColorInput } from '@/components/ui'
import type { CanvasElement, TextElement, ShapeElement, ImageElement, StickerElement } from '@/types/editor'

/* ─── Collapsible Section ─── */

function Section({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div style={{ borderTop: '1px solid var(--border-primary)' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '12px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-secondary)',
        }}
      >
        <ChevronRight
          size={14}
          style={{
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
          }}
        />
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
          {title}
        </span>
      </button>
      <div style={{ display: open ? 'flex' : 'none', flexDirection: 'column', gap: 12, paddingBottom: 14 }}>
        {children}
      </div>
    </div>
  )
}

/* ─── Font Preview Dropdown ─── */

function FontDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const currentFont = FONTS.find((f) => f.name === value)

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          padding: '7px 10px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-primary)',
          background: 'var(--bg-elevated)',
          color: '#fff',
          fontSize: 13,
          fontFamily: value,
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span>{currentFont?.label || value}</span>
        <ChevronRight
          size={12}
          style={{
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
            flexShrink: 0,
          }}
        />
      </button>
      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 9999,
            marginTop: 4,
            maxHeight: 240,
            overflowY: 'auto',
            background: 'rgba(30,30,35,0.98)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          }}
        >
          {FONTS.map((f) => (
            <button
              key={f.name}
              onClick={() => { onChange(f.name); setOpen(false) }}
              style={{
                width: '100%',
                padding: '8px 10px',
                background: f.name === value ? 'var(--accent-bg)' : 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--border-primary)',
                color: f.name === value ? 'var(--accent)' : '#fff',
                fontFamily: f.name,
                fontSize: 14,
                cursor: 'pointer',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.background = f.name === value ? 'var(--accent-bg)' : 'var(--bg-tertiary)' }}
              onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.background = f.name === value ? 'var(--accent-bg)' : 'transparent' }}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── Batch Properties Panel ─── */

function commonValue<T>(els: CanvasElement[], key: string): T | 'mixed' {
  const values = els.map(e => (e as unknown as Record<string, unknown>)[key])
  const unique = [...new Set(values.map(v => JSON.stringify(v)))]
  return unique.length === 1 ? values[0] as T : 'mixed'
}

function BatchPropertiesPanel() {
  const {
    elements, selectedIds,
    batchUpdateElements, alignElements, distributeElements,
    deleteSelected, duplicateSelected, lockSelected, groupSelected,
  } = useEditorStore()

  const selectedEls = elements.filter(e => selectedIds.includes(e.id))
  const allText = selectedEls.every(e => e.type === 'text')
  const allShapes = selectedEls.every(e => e.type === 'shape')

  const opacityValue = commonValue<number>(selectedEls, 'opacity')
  const colorValue = commonValue<string>(selectedEls, 'color')
  const fontFamilyValue = commonValue<string>(selectedEls, 'fontFamily')
  const fontSizeValue = commonValue<number>(selectedEls, 'fontSize')
  const boldValue = commonValue<boolean>(selectedEls, 'bold')
  const italicValue = commonValue<boolean>(selectedEls, 'italic')
  const alignValue = commonValue<string>(selectedEls, 'align')
  const allLocked = selectedEls.every(e => e.locked)

  const alignBtnStyle = {
    width: 32,
    height: 32,
    border: '1px solid var(--border-primary)',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, overflow: 'auto', height: '100%', minWidth: 0 }}>
      {/* Header */}
      <div style={{
        background: 'var(--accent-bg)',
        borderBottom: '1px solid var(--border-secondary)',
        padding: '8px 16px',
      }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
          {selectedIds.length} elementos selecionados
        </span>
      </div>

      <div style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 0 }}>
        {/* Visual section */}
        <Section title="Visual" defaultOpen>
          {opacityValue !== 'mixed' ? (
            <Slider
              label="Opacidade"
              value={opacityValue as number}
              min={0}
              max={1}
              step={0.05}
              onChange={(v) => batchUpdateElements(selectedIds, { opacity: v })}
              formatValue={(v) => `${Math.round(v * 100)}%`}
            />
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Label>Opacidade</Label>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
            </div>
          )}
          {allShapes && (
            colorValue !== 'mixed' ? (
              <ColorInput
                label="Cor"
                value={colorValue as string}
                onChange={(c) => batchUpdateElements(selectedIds, { color: c })}
              />
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Label>Cor</Label>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
              </div>
            )
          )}
        </Section>

        {/* Texto section (only when all selected are text) */}
        {allText && (
          <Section title="Texto" defaultOpen>
            <div>
              <Label>Fonte</Label>
              <FontDropdown
                value={fontFamilyValue !== 'mixed' ? fontFamilyValue as string : 'Inter'}
                onChange={(v) => batchUpdateElements(selectedIds, { fontFamily: v })}
              />
            </div>
            {fontSizeValue !== 'mixed' ? (
              <Slider
                label="Tamanho"
                value={fontSizeValue as number}
                min={8}
                max={120}
                onChange={(v) => batchUpdateElements(selectedIds, { fontSize: v })}
                formatValue={(v) => `${v}px`}
              />
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Label>Tamanho</Label>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>—</span>
              </div>
            )}
            <div style={{ display: 'flex', gap: 4 }}>
              <ToggleButton
                active={boldValue !== 'mixed' && boldValue === true}
                onClick={() => batchUpdateElements(selectedIds, { bold: boldValue === true ? false : true })}
                label="B"
                bold
              />
              <ToggleButton
                active={italicValue !== 'mixed' && italicValue === true}
                onClick={() => batchUpdateElements(selectedIds, { italic: italicValue === true ? false : true })}
                label="I"
                italic
              />
            </div>
            <div>
              <Label>Alinhamento</Label>
              <div style={{ display: 'flex', gap: 4 }}>
                {(['left', 'center', 'right'] as const).map((a) => (
                  <ToggleButton
                    key={a}
                    active={alignValue === a}
                    onClick={() => batchUpdateElements(selectedIds, { align: a })}
                    label={a === 'left' ? '◁' : a === 'center' ? '◈' : '▷'}
                  />
                ))}
              </div>
            </div>
          </Section>
        )}

        {/* Posicao e Tamanho section */}
        <Section title="Posicao e Tamanho" defaultOpen>
          <div>
            <Label>Alinhar</Label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 32px)', gap: 4 }}>
              <button
                style={alignBtnStyle}
                title="Alinhar a esquerda"
                onClick={() => alignElements('left')}
              >
                <AlignStartHorizontal size={14} />
              </button>
              <button
                style={alignBtnStyle}
                title="Centralizar horizontalmente"
                onClick={() => alignElements('centerH')}
              >
                <AlignCenterHorizontal size={14} />
              </button>
              <button
                style={alignBtnStyle}
                title="Alinhar a direita"
                onClick={() => alignElements('right')}
              >
                <AlignEndHorizontal size={14} />
              </button>
              <button
                style={alignBtnStyle}
                title="Alinhar ao topo"
                onClick={() => alignElements('top')}
              >
                <AlignStartVertical size={14} />
              </button>
              <button
                style={alignBtnStyle}
                title="Centralizar verticalmente"
                onClick={() => alignElements('centerV')}
              >
                <AlignCenterVertical size={14} />
              </button>
              <button
                style={alignBtnStyle}
                title="Alinhar a base"
                onClick={() => alignElements('bottom')}
              >
                <AlignEndVertical size={14} />
              </button>
            </div>
          </div>
          {selectedIds.length >= 3 && (
            <div>
              <Label>Distribuir</Label>
              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  style={alignBtnStyle}
                  title="Distribuir horizontalmente"
                  onClick={() => distributeElements('horizontal')}
                >
                  <AlignHorizontalSpaceBetween size={14} />
                </button>
                <button
                  style={alignBtnStyle}
                  title="Distribuir verticalmente"
                  onClick={() => distributeElements('vertical')}
                >
                  <AlignVerticalSpaceBetween size={14} />
                </button>
              </div>
            </div>
          )}
        </Section>

        {/* Acoes em Grupo section */}
        <Section title="Acoes em Grupo" defaultOpen>
          <button
            onClick={deleteSelected}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--danger)',
              background: 'transparent',
              color: 'var(--danger)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Trash2 size={13} />
            Deletar {selectedIds.length} elementos
          </button>
          <button
            onClick={duplicateSelected}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <CopyPlus size={13} />
            Duplicar grupo
          </button>
          <button
            onClick={lockSelected}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            {allLocked ? <LockOpen size={13} /> : <Lock size={13} />}
            {allLocked ? 'Desbloquear grupo' : 'Bloquear grupo'}
          </button>
          <button
            onClick={groupSelected}
            style={{
              width: '100%',
              padding: '7px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            Agrupar selecionados
          </button>
        </Section>
      </div>
    </div>
  )
}

/* ─── Properties Panel ─── */

export function PropertiesPanel() {
  const { elements, selectedId, selectedIds, updateElement, deleteElement, moveElementUp, moveElementDown, duplicateElement } = useEditorStore()
  const el = elements.find((e) => e.id === selectedId)

  const [localText, setLocalText] = useState('')

  useEffect(() => {
    if (el?.type === 'text') setLocalText((el as TextElement).text)
  }, [el?.id])

  const isBatchMode = selectedIds.length > 1
  if (isBatchMode) return <BatchPropertiesPanel />

  if (!el) return null

  const update = (updates: Record<string, unknown>) => {
    updateElement(el.id, updates)
  }

  return (
    <div style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 0, overflow: 'auto', height: '100%', minWidth: 0 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
          {el.type === 'text' ? 'Texto' : el.type === 'shape' ? 'Forma' : el.type === 'image' ? 'Imagem' : 'Sticker'}
        </span>
        <IconButton
          icon={<Trash2 size={13} />}
          danger
          onClick={() => deleteElement(el.id)}
          title="Excluir"
        />
      </div>

      {/* ── TEXT properties ── */}
      {el.type === 'text' && (() => {
        const t = el as TextElement
        return (
          <>
            {/* Tipografia */}
            <Section title="Tipografia" defaultOpen>
              <div>
                <Label>Texto</Label>
                <textarea
                  value={localText}
                  onChange={(e) => { setLocalText(e.target.value); update({ text: e.target.value }) }}
                  rows={3}
                  style={{
                    width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-primary)',
                    background: 'var(--bg-tertiary)', color: 'var(--text-primary)',
                    fontSize: 13, resize: 'vertical', fontFamily: 'inherit',
                  }}
                />
              </div>
              <div>
                <Label>Fonte</Label>
                <FontDropdown value={t.fontFamily} onChange={(v) => update({ fontFamily: v })} />
              </div>
              <Slider label="Tamanho" value={t.fontSize} min={10} max={120} onChange={(v) => update({ fontSize: v })} formatValue={(v) => `${v}px`} />
              <ColorInput label="Cor" value={t.color} onChange={(c) => update({ color: c })} />
              <div style={{ display: 'flex', gap: 4 }}>
                <ToggleButton active={t.bold} onClick={() => update({ bold: !t.bold })} label="B" bold />
                <ToggleButton active={t.italic} onClick={() => update({ italic: !t.italic })} label="I" italic />
                <ToggleButton active={t.underline} onClick={() => update({ underline: !t.underline })} label="U" />
                <ToggleButton active={t.shadow} onClick={() => update({ shadow: !t.shadow })} label="S" />
              </div>
              <div>
                <Label>Alinhamento</Label>
                <div style={{ display: 'flex', gap: 4 }}>
                  {(['left', 'center', 'right'] as const).map((a) => (
                    <ToggleButton
                      key={a}
                      active={t.align === a}
                      onClick={() => update({ align: a })}
                      label={a === 'left' ? '◁' : a === 'center' ? '◈' : '▷'}
                    />
                  ))}
                </div>
              </div>
            </Section>

            {/* Efeitos */}
            <Section title="Efeitos" defaultOpen>
              <div>
                <Label>Efeito de Texto</Label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
                  {TEXT_EFFECTS.map((fx) => (
                    <button
                      key={fx.id}
                      onClick={() => update({ textEffect: fx.id })}
                      style={{
                        padding: '6px 4px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: (t.textEffect || 'none') === fx.id ? 'var(--accent)' : 'var(--border-primary)',
                        background: (t.textEffect || 'none') === fx.id ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                        color: (t.textEffect || 'none') === fx.id ? 'var(--accent)' : 'var(--text-secondary)',
                        fontSize: 9,
                        cursor: 'pointer',
                        textAlign: 'center',
                        lineHeight: 1.3,
                      }}
                    >
                      <div style={{ fontSize: 14 }}>{fx.icon}</div>
                      {fx.label}
                    </button>
                  ))}
                </div>
              </div>

              {(t.textEffect === 'gradient') && (
                <>
                  <ColorInput label="Gradiente 1" value={t.textGradient?.[0] || '#667eea'} onChange={(c) => update({ textGradient: [c, t.textGradient?.[1] || '#764ba2'] })} />
                  <ColorInput label="Gradiente 2" value={t.textGradient?.[1] || '#764ba2'} onChange={(c) => update({ textGradient: [t.textGradient?.[0] || '#667eea', c] })} />
                </>
              )}

              <ColorInput label="Fundo do texto" value={t.textBackground || 'transparent'} onChange={(c) => update({ textBackground: c })} />
            </Section>

            {/* Espacamento */}
            <Section title="Espacamento" defaultOpen={false}>
              <Slider label="Espacamento" value={t.letterSpacing} min={-4} max={20} onChange={(v) => update({ letterSpacing: v })} formatValue={(v) => `${v}px`} />
              <Slider label="Altura da linha" value={t.lineHeight} min={0.8} max={3} step={0.1} onChange={(v) => update({ lineHeight: v })} formatValue={(v) => v.toFixed(1)} />
              <ColorInput label="Cor do contorno" value={t.strokeColor === 'transparent' ? '#000000' : t.strokeColor} onChange={(c) => update({ strokeColor: c })} />
              <Slider label="Contorno" value={t.strokeWidth} min={0} max={5} step={0.5} onChange={(v) => update({ strokeWidth: v })} formatValue={(v) => `${v}px`} />
            </Section>
          </>
        )
      })()}

      {/* ── SHAPE properties ── */}
      {el.type === 'shape' && (() => {
        const s = el as ShapeElement
        return (
          <Section title="Preenchimento" defaultOpen>
            <div>
              <Label>Preenchimento</Label>
              <div style={{ display: 'flex', gap: 4 }}>
                <ToggleButton active={(s.fillType || 'solid') === 'solid'} onClick={() => update({ fillType: 'solid' })} label="Solido" />
                <ToggleButton active={s.fillType === 'gradient'} onClick={() => update({ fillType: 'gradient' })} label="Gradiente" />
              </div>
            </div>

            {(s.fillType || 'solid') === 'solid' ? (
              <ColorInput label="Cor de preenchimento" value={s.color} onChange={(c) => update({ color: c })} />
            ) : (
              <>
                <ColorInput label="Cor 1" value={s.gradientColors?.[0] || '#667eea'} onChange={(c) => update({ gradientColors: [c, s.gradientColors?.[1] || '#764ba2'] })} />
                <ColorInput label="Cor 2" value={s.gradientColors?.[1] || '#764ba2'} onChange={(c) => update({ gradientColors: [s.gradientColors?.[0] || '#667eea', c] })} />
              </>
            )}

            <ColorInput label="Cor da borda" value={s.borderColor === 'transparent' ? '#ffffff' : s.borderColor} onChange={(c) => update({ borderColor: c })} />
            <Slider label="Borda" value={s.borderWidth} min={0} max={10} onChange={(v) => update({ borderWidth: v })} formatValue={(v) => `${v}px`} />

            {(s.shape === 'roundedRect' || s.shape === 'rect') && (
              <Slider label="Arredondamento" value={s.cornerRadius ?? 0} min={0} max={50} onChange={(v) => update({ cornerRadius: v })} formatValue={(v) => `${v}px`} />
            )}
          </Section>
        )
      })()}

      {/* ── IMAGE properties ── */}
      {el.type === 'image' && (() => {
        const img = el as ImageElement
        const filters = img.filters || { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0 }
        return (
          <>
            {/* Ajuste */}
            <Section title="Ajuste" defaultOpen>
              <div>
                <Label>Ajuste</Label>
                <select
                  value={img.objectFit}
                  onChange={(e) => update({ objectFit: e.target.value })}
                  style={{
                    width: '100%', padding: '7px 8px', borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-primary)',
                    background: 'var(--bg-elevated)', color: '#fff', fontSize: 12,
                  }}
                >
                  <option value="cover">Preencher</option>
                  <option value="contain">Conter</option>
                  <option value="fill">Esticar</option>
                </select>
              </div>
              <Slider label="Arredondamento" value={img.borderRadius} min={0} max={50} onChange={(v) => update({ borderRadius: v })} formatValue={(v) => `${v}px`} />
            </Section>

            {/* Filtros */}
            <Section title="Filtros" defaultOpen>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                {IMAGE_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => update({ filter: f.value, filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0 } })}
                    style={{
                      padding: '5px 8px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: img.filter === f.value ? 'var(--accent)' : 'var(--border-primary)',
                      background: img.filter === f.value ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                      color: img.filter === f.value ? 'var(--accent)' : 'var(--text-secondary)',
                      fontSize: 10,
                      cursor: 'pointer',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Section>

            {/* Ajustes Finos */}
            <Section title="Ajustes Finos" defaultOpen={false}>
              <Slider label="Brilho" value={filters.brightness} min={0} max={200} onChange={(v) => update({ filters: { ...filters, brightness: v }, filter: 'none' })} formatValue={(v) => `${v}%`} />
              <Slider label="Contraste" value={filters.contrast} min={0} max={200} onChange={(v) => update({ filters: { ...filters, contrast: v }, filter: 'none' })} formatValue={(v) => `${v}%`} />
              <Slider label="Saturacao" value={filters.saturation} min={0} max={200} onChange={(v) => update({ filters: { ...filters, saturation: v }, filter: 'none' })} formatValue={(v) => `${v}%`} />
              <Slider label="Matiz" value={filters.hue} min={0} max={360} onChange={(v) => update({ filters: { ...filters, hue: v }, filter: 'none' })} formatValue={(v) => `${v}°`} />
              <Slider label="Desfoque" value={filters.blur} min={0} max={10} step={0.5} onChange={(v) => update({ filters: { ...filters, blur: v }, filter: 'none' })} formatValue={(v) => `${v}px`} />
            </Section>
          </>
        )
      })()}

      {/* ── STICKER properties ── */}
      {el.type === 'sticker' && (() => {
        const st = el as StickerElement
        return (
          <>
            <Section title="Tamanho" defaultOpen>
              <Slider
                label="Tamanho"
                value={st.width}
                min={30}
                max={200}
                onChange={(v) => update({ width: v, height: v })}
                formatValue={(v) => `${v}px`}
              />
            </Section>
            {st.stickerType === 'svg' && (
              <Section title="Cor" defaultOpen>
                <ColorInput label="Cor do icone" value={st.color || '#ffffff'} onChange={(c) => update({ color: c })} />
              </Section>
            )}
          </>
        )
      })()}

      {/* ── Common: Aparencia ── */}
      <Section title="Aparencia" defaultOpen>
        <Slider label="Opacidade" value={el.opacity} min={0} max={1} step={0.05} onChange={(v) => update({ opacity: v })} formatValue={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Rotacao" value={el.rotation} min={-180} max={180} onChange={(v) => update({ rotation: v })} formatValue={(v) => `${v}°`} />
      </Section>

      {/* ── Common: Posicao ── */}
      <Section title="Posicao" defaultOpen={false}>
        <div style={{ display: 'flex', gap: 4 }}>
          <div style={{ flex: 1 }}>
            <Label>X</Label>
            <input type="number" value={Math.round(el.x)} onChange={(e) => update({ x: Number(e.target.value) })}
              style={{ width: '100%', padding: '5px 6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontSize: 11 }} />
          </div>
          <div style={{ flex: 1 }}>
            <Label>Y</Label>
            <input type="number" value={Math.round(el.y)} onChange={(e) => update({ y: Number(e.target.value) })}
              style={{ width: '100%', padding: '5px 6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontSize: 11 }} />
          </div>
          <div style={{ flex: 1 }}>
            <Label>W</Label>
            <input type="number" value={Math.round(el.width)} onChange={(e) => update({ width: Number(e.target.value) })}
              style={{ width: '100%', padding: '5px 6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontSize: 11 }} />
          </div>
          <div style={{ flex: 1 }}>
            <Label>H</Label>
            <input type="number" value={Math.round(el.height)} onChange={(e) => update({ height: Number(e.target.value) })}
              style={{ width: '100%', padding: '5px 6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontSize: 11 }} />
          </div>
        </div>
      </Section>

      {/* ── Common: Camada ── */}
      <Section title="Camada" defaultOpen>
        <div style={{ display: 'flex', gap: 4 }}>
          <button onClick={() => moveElementUp(el.id)} style={{ flex: 1, padding: '6px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <ChevronUp size={12} /> Frente
          </button>
          <button onClick={() => moveElementDown(el.id)} style={{ flex: 1, padding: '6px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <ChevronDown size={12} /> Atras
          </button>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button onClick={() => duplicateElement(el.id)} style={{ flex: 1, padding: '6px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <Copy size={12} /> Duplicar
          </button>
          <button onClick={() => update({ rotation: 0 })} style={{ flex: 1, padding: '6px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </Section>
    </div>
  )
}
