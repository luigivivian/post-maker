import {
  Palette,
  Type,
  ALargeSmall,
  Shapes,
  Smile,
  Image,
  Layers,
  LayoutTemplate,
  Brush,
  FolderArchive,
  Wand2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Tooltip } from '@/components/ui'

const TABS = [
  { id: 'templates', icon: LayoutTemplate, label: 'Templates' },
  { id: 'bg', icon: Palette, label: 'Fundo' },
  { id: 'text', icon: Type, label: 'Texto' },
  { id: 'fonts', icon: ALargeSmall, label: 'Fontes' },
  { id: 'shapes', icon: Shapes, label: 'Formas' },
  { id: 'stickers', icon: Smile, label: 'Stickers' },
  { id: 'image', icon: Image, label: 'Imagens' },
  { id: 'layers', icon: Layers, label: 'Camadas' },
  { id: 'brandkit', icon: Brush, label: 'Brand Kit' },
  { id: 'projects', icon: FolderArchive, label: 'Meus Projetos' },
  { id: 'magic', icon: Wand2, label: 'Pincel Magico' },
] as const

export type PanelId = typeof TABS[number]['id']

interface SidebarProps {
  activePanel: PanelId
  onPanelChange: (panel: PanelId) => void
}

export function Sidebar({ activePanel, onPanelChange }: SidebarProps) {
  return (
    <div
      style={{
        width: 64,
        background: 'rgba(255,255,255,0.04)',
        borderRight: '1px solid var(--border-primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 12,
        gap: 2,
        flexShrink: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: 12, padding: '4px 0' }}>
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
          <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0A84FF" />
              <stop offset="100%" stopColor="#5E5CE6" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="url(#logo-grad)" />
          <path d="M8 12h8M12 8v8" stroke="url(#logo-grad)" strokeLinecap="round" />
        </svg>
      </div>

      {TABS.map((tab, i) => {
        const Icon = tab.icon
        const isActive = activePanel === tab.id
        // Separators: after "Camadas" (index 7) and before "Brand Kit" (index 8)
        const showSeparator = i === 7 || i === 8
        return (
          <div key={tab.id}>
            {showSeparator && (
              <div style={{ width: 28, height: 1, background: 'var(--border-primary)', margin: '6px auto' }} />
            )}
            <Tooltip content={tab.label} position="right">
              <div style={{ position: 'relative' }}>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    style={{
                      position: 'absolute',
                      left: -10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 3,
                      height: 20,
                      borderRadius: 2,
                      background: 'var(--accent)',
                    }}
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <button
                  onClick={() => onPanelChange(tab.id)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    border: 'none',
                    cursor: 'pointer',
                    background: isActive ? 'var(--accent-bg)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'rgba(255,255,255,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all var(--transition-normal)',
                    padding: 0,
                  }}
                >
                  <Icon size={18} />
                </button>
              </div>
            </Tooltip>
          </div>
        )
      })}
    </div>
  )
}
