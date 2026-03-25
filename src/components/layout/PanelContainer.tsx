import { AnimatePresence, motion } from 'framer-motion'
import type { PanelId } from './Sidebar'
import { BackgroundPanel } from '@/components/panels/BackgroundPanel'
import { TextPanel } from '@/components/panels/TextPanel'
import { ShapesPanel } from '@/components/panels/ShapesPanel'
import { StickersPanel } from '@/components/panels/StickersPanel'
import { ImagePanel } from '@/components/panels/ImagePanel'
import { LayersPanel } from '@/components/panels/LayersPanel'
import { TemplatesPanel } from '@/components/panels/TemplatesPanel'
import { BrandKitPanel } from '@/components/panels/BrandKitPanel'
import { FontsPanel } from '@/components/panels/FontsPanel'
import { ProjectGalleryPanel } from '@/components/panels/ProjectGalleryPanel'
import { MagicBrushPanel } from '@/components/panels/MagicBrushPanel'

const PANEL_TITLES: Record<PanelId, string> = {
  templates: 'Templates',
  bg: 'Plano de Fundo',
  text: 'Texto',
  fonts: 'Fontes',
  shapes: 'Formas',
  stickers: 'Stickers',
  image: 'Imagens',
  layers: 'Camadas',
  brandkit: 'Brand Kit',
  projects: 'Meus Projetos',
  magic: 'Pincel Magico',
}

interface PanelContainerProps {
  activePanel: PanelId
}

export function PanelContainer({ activePanel }: PanelContainerProps) {
  return (
    <div
      style={{
        width: 280,
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-primary)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          padding: '16px 16px 8px',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: 'var(--text-tertiary)',
          textTransform: 'uppercase',
        }}
      >
        {PANEL_TITLES[activePanel]}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activePanel}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          style={{ flex: 1, overflowY: 'auto', padding: '0 10px 16px' }}
        >
          {activePanel === 'fonts' && <FontsPanel />}
          {activePanel === 'templates' && <TemplatesPanel />}
          {activePanel === 'bg' && <BackgroundPanel />}
          {activePanel === 'text' && <TextPanel />}
          {activePanel === 'shapes' && <ShapesPanel />}
          {activePanel === 'stickers' && <StickersPanel />}
          {activePanel === 'image' && <ImagePanel />}
          {activePanel === 'layers' && <LayersPanel />}
          {activePanel === 'brandkit' && <BrandKitPanel />}
          {activePanel === 'projects' && <ProjectGalleryPanel />}
          {activePanel === 'magic' && <MagicBrushPanel />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
