import { useState } from 'react'
import { Undo2, Redo2, Download, ZoomIn, ZoomOut, Loader2, Save, FolderOpen, Trash2, Grid3x3, Wand2, Layers, Clock, HelpCircle } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { ShortcutsModal } from '@/components/panels/ShortcutsModal'
import { useEditorStore } from '@/store/useEditorStore'
import { useExport } from '@/hooks/useExport'
import { IconButton } from '@/components/ui'
import { FORMATS } from '@/constants/editor'
import { HistoryPanel } from '@/components/panels/HistoryPanel'
import { saveProjectToFile, loadProjectFromFile, generateThumbnail } from '@/services/projectStorage'
import type { ProjectData } from '@/services/projectStorage'
import { nanoid } from 'nanoid'
import type { FormatKey } from '@/types/editor'

interface ToolbarProps {
  onOpenWizard?: () => void
  onOpenBatchExport?: () => void
}

export function Toolbar({ onOpenWizard, onOpenBatchExport }: ToolbarProps) {
  const { format, setFormat, background, elements, history, historyIndex, undo, redo, zoom, setZoom, loadTemplate, setBackground, clearCanvas, showGrid, setShowGrid, gridSize, setGridSize } = useEditorStore()
  const { exportCanvas, exporting } = useExport()
  const [showHistory, setShowHistory] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)

  const canUndo = historyIndex >= 0
  const canRedo = historyIndex < history.length - 1

  const handleSave = async () => {
    const thumbnail = await generateThumbnail()
    const now = new Date().toISOString()
    const project: ProjectData = {
      version: 2,
      id: nanoid(),
      name: `Post ${new Date().toLocaleDateString('pt-BR')}`,
      format,
      background,
      elements,
      thumbnail,
      createdAt: now,
      updatedAt: now,
      savedAt: now,
    }
    saveProjectToFile(project)
  }

  const handleLoad = async () => {
    const data = await loadProjectFromFile()
    if (data) {
      if (data.format) setFormat(data.format)
      if (data.background) setBackground(data.background)
      if (data.elements) loadTemplate(data.background, data.elements)
    }
  }

  return (
    <div
      style={{
        height: 52,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        borderBottom: '1px solid var(--border-primary)',
        background: 'rgba(255,255,255,0.02)',
        flexShrink: 0,
      }}
    >
      {/* Format selector */}
      <div style={{ display: 'flex', gap: 6 }}>
        {(Object.entries(FORMATS) as [FormatKey, typeof FORMATS[FormatKey]][]).map(([key, f]) => (
          <button
            key={key}
            className={format === key ? '' : 'pill-btn'}
            onClick={() => setFormat(key)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid',
              borderColor: format === key ? 'var(--accent)' : 'var(--border-primary)',
              background: format === key ? 'var(--accent-bg)' : 'transparent',
              color: format === key ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all var(--transition-normal)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              boxShadow: format === key ? '0 0 0 1px var(--accent), 0 2px 8px rgba(10,132,255,0.25)' : 'none',
            }}
          >
            {f.label}
            <span style={{ opacity: 0.5, fontSize: 11 }}>{f.desc}</span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {/* Wizard */}
        {onOpenWizard && (
          <IconButton
            icon={<Wand2 size={14} />}
            title="Assistente de criacao"
            onClick={onOpenWizard}
          />
        )}

        {/* Save / Load / Clear */}
        <IconButton icon={<Save size={14} />} title="Salvar projeto (JSON)" onClick={handleSave} />
        <IconButton icon={<FolderOpen size={14} />} title="Abrir projeto" onClick={handleLoad} />
        <IconButton icon={<Trash2 size={14} />} title="Limpar canvas" onClick={clearCanvas} danger />

        <div style={{ width: 1, height: 20, background: 'var(--border-primary)', margin: '0 4px' }} />

        {/* Grid toggle */}
        <IconButton
          icon={<Grid3x3 size={14} />}
          title={showGrid ? 'Ocultar grade' : 'Mostrar grade'}
          onClick={() => setShowGrid(!showGrid)}
          active={showGrid}
        />
        {/* Grid size dropdown (per D-11) */}
        <select
          value={gridSize}
          onChange={(e) => setGridSize(Number(e.target.value))}
          title="Tamanho da grade"
          style={{
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-primary)',
            fontSize: 11,
            borderRadius: 'var(--radius-sm)',
            padding: '2px 4px',
            cursor: showGrid ? 'pointer' : 'default',
            opacity: showGrid ? 1 : 0.4,
            pointerEvents: showGrid ? 'auto' : 'none',
          }}
        >
          <option value={8}>8px</option>
          <option value={16}>16px</option>
          <option value={32}>32px</option>
          <option value={64}>64px</option>
        </select>

        <div style={{ width: 1, height: 20, background: 'var(--border-primary)', margin: '0 4px' }} />

        {/* Zoom */}
        <IconButton
          icon={<ZoomOut size={14} />}
          title="Diminuir zoom (Ctrl+-)"
          onClick={() => setZoom(zoom - 0.1)}
          disabled={zoom <= 0.1}
        />
        <input
          type="range"
          min={10}
          max={500}
          step={10}
          value={Math.round(zoom * 100)}
          onChange={(e) => setZoom(Number(e.target.value) / 100)}
          title={`${Math.round(zoom * 100)}%`}
          style={{ width: 60, height: 4, accentColor: 'var(--accent)', cursor: 'pointer' }}
        />
        <span style={{ fontSize: 11, color: 'var(--text-tertiary)', minWidth: 36, textAlign: 'center' }}>
          {Math.round(zoom * 100)}%
        </span>
        <IconButton
          icon={<ZoomIn size={14} />}
          title="Aumentar zoom (Ctrl+=)"
          onClick={() => setZoom(zoom + 0.1)}
          disabled={zoom >= 5}
        />

        <div style={{ width: 1, height: 20, background: 'var(--border-primary)', margin: '0 4px' }} />

        {/* Undo/Redo */}
        <IconButton icon={<Undo2 size={15} />} title="Desfazer (Ctrl+Z)" onClick={undo} disabled={!canUndo} />
        <IconButton icon={<Redo2 size={15} />} title="Refazer (Ctrl+Y)" onClick={redo} disabled={!canRedo} />

        {/* History dropdown */}
        <div style={{ position: 'relative' }}>
          <IconButton
            icon={<Clock size={14} />}
            title="Historico"
            onClick={() => setShowHistory(!showHistory)}
            active={showHistory}
          />
          {showHistory && <HistoryPanel onClose={() => setShowHistory(false)} />}
        </div>

        {/* Shortcuts */}
        <IconButton
          icon={<HelpCircle size={14} />}
          title="Atalhos de teclado (?)"
          onClick={() => setShowShortcuts(!showShortcuts)}
          active={showShortcuts}
        />
        <AnimatePresence>
          {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
        </AnimatePresence>

        <div style={{ width: 1, height: 20, background: 'var(--border-primary)', margin: '0 4px' }} />

        {/* Export */}
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            onClick={() => exportCanvas('png')}
            disabled={exporting}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: 'linear-gradient(135deg, #0A84FF, #5E5CE6)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 600,
              cursor: exporting ? 'wait' : 'pointer',
              boxShadow: '0 2px 12px var(--accent-shadow)',
              opacity: exporting ? 0.7 : 1,
              transition: 'opacity var(--transition-fast)',
            }}
          >
            {exporting ? <Loader2 size={14} className="spin" /> : <Download size={14} />}
            PNG
          </button>
          <button
            onClick={() => exportCanvas('jpg')}
            disabled={exporting}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-secondary)',
              background: 'transparent',
              color: 'var(--text-secondary)',
              fontSize: 12,
              fontWeight: 500,
              cursor: exporting ? 'wait' : 'pointer',
            }}
          >
            JPG
          </button>
          {/* Batch export */}
          {onOpenBatchExport && (
            <button
              onClick={onOpenBatchExport}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-secondary)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
              }}
              title="Exportar em lote"
            >
              <Layers size={12} />
              Lote
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
