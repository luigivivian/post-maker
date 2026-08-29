import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface ShortcutsModalProps {
  onClose: () => void
}

const shortcutGroups = [
  {
    title: 'Geral',
    shortcuts: [
      { keys: 'Ctrl+Z', description: 'Desfazer' },
      { keys: 'Ctrl+Y', description: 'Refazer' },
      { keys: 'Ctrl+A', description: 'Selecionar Tudo' },
      { keys: 'Delete', description: 'Excluir' },
    ],
  },
  {
    title: 'Edicao',
    shortcuts: [
      { keys: 'Ctrl+C', description: 'Copiar' },
      { keys: 'Ctrl+V', description: 'Colar' },
      { keys: 'Ctrl+D', description: 'Duplicar' },
      { keys: 'Ctrl+G', description: 'Agrupar' },
      { keys: 'Ctrl+Shift+G', description: 'Desagrupar' },
    ],
  },
  {
    title: 'Camadas',
    shortcuts: [
      { keys: '[', description: 'Mover atras' },
      { keys: ']', description: 'Mover frente' },
      { keys: 'Setas', description: 'Mover 1px' },
      { keys: 'Shift+Setas', description: 'Mover 10px' },
    ],
  },
  {
    title: 'Zoom',
    shortcuts: [
      { keys: 'Ctrl++', description: 'Aumentar' },
      { keys: 'Ctrl+-', description: 'Diminuir' },
      { keys: 'Ctrl+0', description: 'Ajustar' },
    ],
  },
]

const kbdStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '2px 8px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-secondary)',
  background: 'rgba(255,255,255,0.06)',
  color: 'var(--text-secondary)',
  fontSize: 11,
  fontFamily: 'var(--font-mono, monospace)',
  fontWeight: 500,
  lineHeight: '20px',
}

export function ShortcutsModal({ onClose }: ShortcutsModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-primary)',
            padding: 24,
            maxWidth: 480,
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
              Atalhos de Teclado
            </h2>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-tertiary)',
                cursor: 'pointer',
                padding: 4,
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.15s',
              }}
              title="Fechar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Groups */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {shortcutGroups.map((group) => (
              <div key={group.title}>
                <div style={{
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--text-tertiary)',
                  marginBottom: 8,
                }}>
                  {group.title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {group.shortcuts.map((shortcut) => (
                    <div
                      key={shortcut.keys}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 8px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255,255,255,0.02)',
                      }}
                    >
                      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                        {shortcut.description}
                      </span>
                      <span style={kbdStyle}>
                        {shortcut.keys}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
