import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Download, Loader2 } from 'lucide-react'
import { useBatchExport } from '@/hooks/useBatchExport'
import { FORMATS } from '@/constants/editor'
import type { FormatKey } from '@/types/editor'

interface BatchExportModalProps {
  onClose: () => void
}

export function BatchExportModal({ onClose }: BatchExportModalProps) {
  const [selectedFormats, setSelectedFormats] = useState<FormatKey[]>(['square'])
  const [fileFormat, setFileFormat] = useState<'png' | 'jpg'>('png')
  const [quality, setQuality] = useState(2)
  const { exportBatch, exporting, progress } = useBatchExport()

  const toggleFormat = (fmt: FormatKey) => {
    setSelectedFormats((prev) =>
      prev.includes(fmt) ? prev.filter((f) => f !== fmt) : [...prev, fmt]
    )
  }

  const handleExport = async () => {
    await exportBatch({ formats: selectedFormats, fileFormat, quality })
    onClose()
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 420, background: 'rgba(25,25,30,0.98)',
          border: '1px solid var(--border-primary)',
          borderRadius: 14, overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 18px', borderBottom: '1px solid var(--border-primary)',
        }}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>Exportar em Lote</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Format checkboxes */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Formatos</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(Object.entries(FORMATS) as [FormatKey, typeof FORMATS[FormatKey]][]).map(([key, f]) => (
                <label
                  key={key}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '8px 10px', borderRadius: 6,
                    border: `1px solid ${selectedFormats.includes(key) ? 'var(--accent)' : 'var(--border-primary)'}`,
                    background: selectedFormats.includes(key) ? 'var(--accent-bg)' : 'transparent',
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedFormats.includes(key)}
                    onChange={() => toggleFormat(key)}
                    style={{ accentColor: 'var(--accent)' }}
                  />
                  <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{f.label}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-tertiary)', marginLeft: 'auto' }}>{f.desc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* File format */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Tipo de Arquivo</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['png', 'jpg'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setFileFormat(fmt)}
                  style={{
                    padding: '6px 16px', borderRadius: 'var(--radius-full)',
                    border: `1px solid ${fileFormat === fmt ? 'var(--accent)' : 'var(--border-secondary)'}`,
                    background: fileFormat === fmt ? 'var(--accent-bg)' : 'transparent',
                    color: fileFormat === fmt ? 'var(--accent)' : 'var(--text-secondary)',
                    fontSize: 13, fontWeight: 500, cursor: 'pointer',
                    textTransform: 'uppercase',
                  }}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Quality */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>Qualidade</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3].map((q) => (
                <button
                  key={q}
                  onClick={() => setQuality(q)}
                  style={{
                    padding: '6px 16px', borderRadius: 'var(--radius-full)',
                    border: `1px solid ${quality === q ? 'var(--accent)' : 'var(--border-secondary)'}`,
                    background: quality === q ? 'var(--accent-bg)' : 'transparent',
                    color: quality === q ? 'var(--accent)' : 'var(--text-secondary)',
                    fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  }}
                >
                  {q}x
                </button>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          {exporting && (
            <div style={{ width: '100%', height: 4, borderRadius: 2, background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
              <div style={{
                width: `${progress}%`, height: '100%',
                background: 'var(--accent)', borderRadius: 2,
                transition: 'width 0.3s',
              }} />
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: 8,
          padding: '12px 18px', borderTop: '1px solid var(--border-primary)',
        }}>
          <button
            onClick={onClose}
            disabled={exporting}
            style={{
              padding: '8px 16px', borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-secondary)',
              background: 'transparent', color: 'var(--text-secondary)',
              fontSize: 13, cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleExport}
            disabled={exporting || selectedFormats.length === 0}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 18px', borderRadius: 'var(--radius-full)',
              border: 'none', background: 'linear-gradient(135deg, #0A84FF, #5E5CE6)',
              color: '#fff', fontSize: 13, fontWeight: 600,
              cursor: exporting ? 'wait' : 'pointer',
              opacity: selectedFormats.length === 0 ? 0.5 : 1,
            }}
          >
            {exporting ? <Loader2 size={14} className="spin" /> : <Download size={14} />}
            Exportar {selectedFormats.length > 0 ? `(${selectedFormats.length})` : ''}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
