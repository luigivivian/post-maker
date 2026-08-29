import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Sidebar, Toolbar, PanelContainer, type PanelId } from '@/components/layout'
import { Canvas } from '@/components/canvas'
import { PropertiesPanel } from '@/components/panels/PropertiesPanel'
import { QuickWizard } from '@/components/panels/QuickWizard'
import { BatchExportModal } from '@/components/panels/BatchExportModal'
import { useEditorStore } from '@/store/useEditorStore'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { useExport } from '@/hooks/useExport'

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>('templates')
  const [showWizard, setShowWizard] = useState(false)
  const [showBatchExport, setShowBatchExport] = useState(false)
  const selectedId = useEditorStore((s) => s.selectedId)
  const elements = useEditorStore((s) => s.elements)
  const selectedEl = elements.find((e) => e.id === selectedId)
  const { showToast } = useExport()

  useKeyboardShortcuts()

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        background: 'var(--bg-primary)',
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Left Sidebar Icons */}
      <Sidebar activePanel={activePanel} onPanelChange={setActivePanel} />

      {/* Panel Content */}
      <PanelContainer activePanel={activePanel} />

      {/* Canvas Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Toolbar
          onOpenWizard={() => setShowWizard(true)}
          onOpenBatchExport={() => setShowBatchExport(true)}
        />
        <Canvas onSetPanel={(p) => setActivePanel(p as PanelId)} />
      </div>

      {/* Right Properties Panel — always visible */}
      <div
        style={{
          width: 260,
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-primary)',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {selectedEl ? (
          <PropertiesPanel />
        ) : (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: 20,
            color: 'var(--text-tertiary)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: 28, opacity: 0.3 }}>🖱️</div>
            <span style={{ fontSize: 12, lineHeight: 1.5 }}>
              Selecione um elemento no canvas para editar suas propriedades
            </span>
          </div>
        )}
      </div>

      {/* Quick Wizard Modal */}
      <AnimatePresence>
        {showWizard && <QuickWizard onClose={() => setShowWizard(false)} />}
      </AnimatePresence>

      {/* Batch Export Modal */}
      <AnimatePresence>
        {showBatchExport && <BatchExportModal onClose={() => setShowBatchExport(false)} />}
      </AnimatePresence>

      {/* Export Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            style={{
              position: 'fixed',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(10,132,255,0.95)',
              backdropFilter: 'blur(20px)',
              color: '#fff',
              padding: '12px 24px',
              borderRadius: 'var(--radius-full)',
              fontSize: 14,
              fontWeight: 500,
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              zIndex: 10000,
            }}
          >
            <Check size={16} />
            Exportado com sucesso!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
