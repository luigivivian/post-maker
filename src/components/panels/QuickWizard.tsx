import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, SkipForward } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { FORMATS, GRADIENTS } from '@/constants/editor'
import { TEMPLATES } from '@/constants/templates'
import type { FormatKey, Background, GradientPreset } from '@/types/editor'

type WizardStep = 'format' | 'template' | 'colors' | 'text' | 'done'
const STEPS: WizardStep[] = ['format', 'template', 'colors', 'text', 'done']
const STEP_LABELS = ['Formato', 'Template', 'Cores', 'Texto', 'Concluido']

interface QuickWizardProps {
  onClose: () => void
}

export function QuickWizard({ onClose }: QuickWizardProps) {
  const [stepIdx, setStepIdx] = useState(0)
  const [selectedFormat, setSelectedFormat] = useState<FormatKey>('square')
  const [headline, setHeadline] = useState('')
  const [subtitle, setSubtitle] = useState('')

  const { setFormat, setBackground, loadTemplate, addElement } = useEditorStore()

  const step = STEPS[stepIdx]

  const handleNext = () => {
    if (step === 'format') {
      setFormat(selectedFormat)
    }
    if (step === 'text') {
      if (headline) {
        addElement({
          type: 'text', text: headline,
          x: 50, y: 120, width: 400, height: 80,
          fontSize: 42, fontFamily: 'Inter', color: '#ffffff',
          bold: true, italic: false, underline: false,
          align: 'center', shadow: false,
          letterSpacing: 0, lineHeight: 1.2,
          rotation: 0, opacity: 1, locked: false, visible: true,
          strokeColor: 'transparent', strokeWidth: 0,
        })
      }
      if (subtitle) {
        addElement({
          type: 'text', text: subtitle,
          x: 80, y: 220, width: 340, height: 50,
          fontSize: 20, fontFamily: 'Inter', color: 'rgba(255,255,255,0.8)',
          bold: false, italic: false, underline: false,
          align: 'center', shadow: false,
          letterSpacing: 0, lineHeight: 1.4,
          rotation: 0, opacity: 1, locked: false, visible: true,
          strokeColor: 'transparent', strokeWidth: 0,
        })
      }
    }
    if (stepIdx < STEPS.length - 1) {
      setStepIdx(stepIdx + 1)
    }
  }

  const handleBack = () => {
    if (stepIdx > 0) setStepIdx(stepIdx - 1)
  }

  const filteredTemplates = TEMPLATES.filter((t) => t.format === selectedFormat).slice(0, 12)

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(8px)',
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
          width: 600, maxHeight: '80vh',
          background: 'rgba(25,25,30,0.98)',
          border: '1px solid var(--border-primary)',
          borderRadius: 16,
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px', borderBottom: '1px solid var(--border-primary)',
        }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>Assistente de Criacao</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 4, padding: '12px 20px' }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i <= stepIdx ? 'var(--accent)' : 'var(--bg-tertiary)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
        <div style={{ padding: '0 20px 8px', fontSize: 12, color: 'var(--text-tertiary)' }}>
          Passo {stepIdx + 1} de {STEPS.length}: {STEP_LABELS[stepIdx]}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '8px 20px 20px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {step === 'format' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {(Object.entries(FORMATS) as [FormatKey, typeof FORMATS[FormatKey]][]).map(([key, f]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedFormat(key)}
                      style={{
                        padding: '20px 12px', borderRadius: 10,
                        border: `2px solid ${selectedFormat === key ? 'var(--accent)' : 'var(--border-primary)'}`,
                        background: selectedFormat === key ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                        color: 'var(--text-primary)', cursor: 'pointer',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                      }}
                    >
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{f.label}</span>
                      <span style={{ fontSize: 11, opacity: 0.5 }}>{f.desc}</span>
                    </button>
                  ))}
                </div>
              )}

              {step === 'template' && (
                <div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                    Escolha um template ou pule para comecar do zero.
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {filteredTemplates.map((tpl) => {
                      const bg = tpl.background
                      let bgStyle = 'var(--bg-tertiary)'
                      if (bg.type === 'gradient') {
                        const g = bg.value as GradientPreset
                        bgStyle = `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})`
                      } else if (bg.type === 'solid') {
                        bgStyle = bg.value as string
                      }
                      return (
                        <button
                          key={tpl.id}
                          onClick={() => {
                            setFormat(tpl.format)
                            loadTemplate(tpl.background, tpl.elements)
                            setStepIdx(STEPS.length - 1) // Go to done
                          }}
                          style={{
                            aspectRatio: '1', borderRadius: 8,
                            border: '1px solid var(--border-primary)',
                            background: bgStyle, cursor: 'pointer',
                            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                            padding: 6, position: 'relative', overflow: 'hidden',
                          }}
                        >
                          <span style={{
                            fontSize: 10, color: '#fff', background: 'rgba(0,0,0,0.5)',
                            padding: '2px 6px', borderRadius: 4, textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                          }}>
                            {tpl.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {step === 'colors' && (
                <div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
                    Escolha uma cor de fundo para seu post.
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
                    {GRADIENTS.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => setBackground({ type: 'gradient', value: g } as Background)}
                        style={{
                          aspectRatio: '1', borderRadius: 8,
                          background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})`,
                          border: '2px solid transparent', cursor: 'pointer',
                        }}
                        title={g.label}
                      />
                    ))}
                  </div>
                </div>
              )}

              {step === 'text' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 4, display: 'block' }}>
                      Titulo Principal
                    </label>
                    <input
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="Ex: Oferta Imperdivel!"
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: 8,
                        border: '1px solid var(--border-secondary)',
                        background: 'var(--bg-tertiary)', color: 'var(--text-primary)',
                        fontSize: 14, outline: 'none', boxSizing: 'border-box',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 4, display: 'block' }}>
                      Subtitulo (opcional)
                    </label>
                    <input
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="Ex: Ate 50% de desconto"
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: 8,
                        border: '1px solid var(--border-secondary)',
                        background: 'var(--bg-tertiary)', color: 'var(--text-primary)',
                        fontSize: 14, outline: 'none', boxSizing: 'border-box',
                      }}
                    />
                  </div>
                </div>
              )}

              {step === 'done' && (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>&#10003;</div>
                  <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>Pronto!</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    Seu post foi criado. Agora personalize como quiser.
                  </p>
                  <button
                    onClick={onClose}
                    style={{
                      marginTop: 20, padding: '10px 24px', borderRadius: 'var(--radius-full)',
                      border: 'none', background: 'linear-gradient(135deg, #0A84FF, #5E5CE6)',
                      color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                    }}
                  >
                    Comecar a Editar
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        {step !== 'done' && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 20px', borderTop: '1px solid var(--border-primary)',
          }}>
            <button
              onClick={handleBack}
              disabled={stepIdx === 0}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '8px 14px', borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-secondary)',
                background: 'transparent', color: 'var(--text-secondary)',
                fontSize: 13, cursor: stepIdx === 0 ? 'default' : 'pointer',
                opacity: stepIdx === 0 ? 0.4 : 1,
              }}
            >
              <ChevronLeft size={14} /> Voltar
            </button>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => setStepIdx(stepIdx + 1)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  padding: '8px 14px', borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-secondary)',
                  background: 'transparent', color: 'var(--text-tertiary)',
                  fontSize: 13, cursor: 'pointer',
                }}
              >
                <SkipForward size={12} /> Pular
              </button>
              <button
                onClick={handleNext}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  padding: '8px 18px', borderRadius: 'var(--radius-full)',
                  border: 'none', background: 'linear-gradient(135deg, #0A84FF, #5E5CE6)',
                  color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                }}
              >
                Proximo <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
