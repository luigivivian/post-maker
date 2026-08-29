import {
  AlignLeft, AlignCenter, AlignRight,
  AlignStartVertical, AlignCenterVertical, AlignEndVertical,
  ArrowRightLeft, ArrowUpDown,
} from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'

export function AlignToolbar() {
  const selectedIds = useEditorStore((s) => s.selectedIds)
  const alignElements = useEditorStore((s) => s.alignElements)
  const distributeElements = useEditorStore((s) => s.distributeElements)

  if (selectedIds.length < 2) return null

  const buttons = [
    { icon: <AlignLeft size={14} />, action: () => alignElements('left'), title: 'Alinhar à esquerda' },
    { icon: <AlignCenter size={14} />, action: () => alignElements('centerH'), title: 'Centralizar horizontalmente' },
    { icon: <AlignRight size={14} />, action: () => alignElements('right'), title: 'Alinhar à direita' },
    { icon: <AlignStartVertical size={14} />, action: () => alignElements('top'), title: 'Alinhar ao topo' },
    { icon: <AlignCenterVertical size={14} />, action: () => alignElements('centerV'), title: 'Centralizar verticalmente' },
    { icon: <AlignEndVertical size={14} />, action: () => alignElements('bottom'), title: 'Alinhar à base' },
    null, // separator
    { icon: <ArrowRightLeft size={14} />, action: () => distributeElements('horizontal'), title: 'Distribuir horizontalmente', disabled: selectedIds.length < 3 },
    { icon: <ArrowUpDown size={14} />, action: () => distributeElements('vertical'), title: 'Distribuir verticalmente', disabled: selectedIds.length < 3 },
  ]

  return (
    <div
      style={{
        position: 'absolute',
        top: -44,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 2,
        padding: '4px 6px',
        background: 'rgba(30,30,40,0.95)',
        border: '1px solid var(--border-primary)',
        borderRadius: 8,
        backdropFilter: 'blur(12px)',
        zIndex: 9999,
      }}
    >
      {buttons.map((btn, i) => {
        if (!btn) {
          return (
            <div
              key={`sep-${i}`}
              style={{ width: 1, height: 20, background: 'var(--border-primary)', margin: '0 2px', alignSelf: 'center' }}
            />
          )
        }
        return (
          <button
            key={i}
            onClick={btn.action}
            title={btn.title}
            disabled={btn.disabled}
            style={{
              width: 28,
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              background: 'transparent',
              color: btn.disabled ? 'var(--text-tertiary)' : 'var(--text-secondary)',
              borderRadius: 4,
              cursor: btn.disabled ? 'default' : 'pointer',
              opacity: btn.disabled ? 0.4 : 1,
              transition: 'all 0.1s',
            }}
            onMouseEnter={(e) => {
              if (!btn.disabled) {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'
                ;(e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'transparent'
              ;(e.currentTarget as HTMLElement).style.color = btn.disabled ? 'var(--text-tertiary)' : 'var(--text-secondary)'
            }}
          >
            {btn.icon}
          </button>
        )
      })}
    </div>
  )
}
