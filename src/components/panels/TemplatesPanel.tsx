import { useState, useMemo, useCallback } from 'react'
import { Search, ArrowLeft } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { TEMPLATES, TEMPLATE_CATEGORIES } from '@/constants/templates'
import { CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'
import { ColorInput } from '@/components/ui/ColorInput'
import { ShapeRenderer } from '@/components/canvas/ShapeRenderer'
import type { Template, GradientPreset, CanvasElementWithoutId, Background, FormatKey } from '@/types/editor'

interface ColorPalette {
  name: string
  primary: string
  secondary: string
  accent: string
  category: string
}

const PALETTE_CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'flat-ui', label: 'Flat UI' },
  { id: 'social', label: 'Social Media' },
  { id: 'pets', label: 'Pets' },
  { id: 'vendas', label: 'Vendas' },
  { id: 'moda', label: 'Moda' },
  { id: 'digital', label: 'Digital' },
  { id: 'abstrato', label: 'Abstrato' },
  { id: 'design', label: 'Design' },
  { id: 'saude', label: 'Saúde' },
  { id: 'food', label: 'Gastronomia' },
  { id: 'edu', label: 'Educação' },
  { id: 'nature', label: 'Natureza' },
  { id: 'tech', label: 'Tecnologia' },
  { id: 'luxury', label: 'Luxo' },
  { id: 'minimal', label: 'Minimalista' },
]

const COLOR_PRESETS: ColorPalette[] = [
  // ── Flat UI Colors ──
  { name: 'Turquoise Night', primary: '#1abc9c', secondary: '#ecf0f1', accent: '#16a085', category: 'flat-ui' },
  { name: 'Emerald Classic', primary: '#2ecc71', secondary: '#ffffff', accent: '#27ae60', category: 'flat-ui' },
  { name: 'Peter River', primary: '#3498db', secondary: '#ecf0f1', accent: '#2980b9', category: 'flat-ui' },
  { name: 'Amethyst Dream', primary: '#9b59b6', secondary: '#ecf0f1', accent: '#8e44ad', category: 'flat-ui' },
  { name: 'Wet Asphalt', primary: '#34495e', secondary: '#ecf0f1', accent: '#2c3e50', category: 'flat-ui' },
  { name: 'Sunflower Fields', primary: '#f1c40f', secondary: '#2c3e50', accent: '#f39c12', category: 'flat-ui' },
  { name: 'Carrot Pop', primary: '#e67e22', secondary: '#ffffff', accent: '#d35400', category: 'flat-ui' },
  { name: 'Alizarin Fire', primary: '#e74c3c', secondary: '#ecf0f1', accent: '#c0392b', category: 'flat-ui' },
  { name: 'Pomegranate', primary: '#c0392b', secondary: '#f5e6ca', accent: '#e74c3c', category: 'flat-ui' },
  { name: 'Wisteria', primary: '#8e44ad', secondary: '#fef9ef', accent: '#9b59b6', category: 'flat-ui' },
  { name: 'Belize Hole', primary: '#2980b9', secondary: '#ffffff', accent: '#3498db', category: 'flat-ui' },
  { name: 'Nephritis', primary: '#27ae60', secondary: '#1a1a2e', accent: '#2ecc71', category: 'flat-ui' },
  // Flat UI AU
  { name: 'Pure Apple', primary: '#6ab04c', secondary: '#ffffff', accent: '#badc58', category: 'flat-ui' },
  { name: 'Bright Yarrow', primary: '#f9ca24', secondary: '#30336b', accent: '#f6e58d', category: 'flat-ui' },
  { name: 'Spiced Nectarine', primary: '#ffbe76', secondary: '#130f40', accent: '#f0932b', category: 'flat-ui' },
  // Flat UI US
  { name: 'Mint Leaf', primary: '#00b894', secondary: '#dfe6e9', accent: '#55efc4', category: 'flat-ui' },
  { name: 'Electron Blue', primary: '#0984e3', secondary: '#dfe6e9', accent: '#74b9ff', category: 'flat-ui' },
  { name: 'Exodus Fruit', primary: '#6c5ce7', secondary: '#dfe6e9', accent: '#a29bfe', category: 'flat-ui' },
  { name: 'Shy Moment', primary: '#a29bfe', secondary: '#2d3436', accent: '#6c5ce7', category: 'flat-ui' },
  { name: 'Chi-Gong', primary: '#d63031', secondary: '#ffeaa7', accent: '#ff7675', category: 'flat-ui' },

  // ── Social Media ──
  { name: 'Instagram Gradient', primary: '#833AB4', secondary: '#ffffff', accent: '#FD1D1D', category: 'social' },
  { name: 'Instagram Sunset', primary: '#F77737', secondary: '#fcfcfc', accent: '#FCAF45', category: 'social' },
  { name: 'TikTok Vibe', primary: '#010101', secondary: '#ffffff', accent: '#00f2ea', category: 'social' },
  { name: 'TikTok Neon', primary: '#ff0050', secondary: '#000000', accent: '#00f2ea', category: 'social' },
  { name: 'YouTube Bold', primary: '#FF0000', secondary: '#ffffff', accent: '#282828', category: 'social' },
  { name: 'LinkedIn Pro', primary: '#0077B5', secondary: '#ffffff', accent: '#00a0dc', category: 'social' },
  { name: 'Twitter/X Dark', primary: '#14171A', secondary: '#ffffff', accent: '#1DA1F2', category: 'social' },
  { name: 'Spotify Pulse', primary: '#1DB954', secondary: '#191414', accent: '#1ed760', category: 'social' },
  { name: 'Pinterest Rose', primary: '#E60023', secondary: '#ffffff', accent: '#bd081c', category: 'social' },
  { name: 'Twitch Purple', primary: '#6441a5', secondary: '#f0f0ff', accent: '#9146ff', category: 'social' },

  // ── Pets ──
  { name: 'Pet Shop Pastel', primary: '#fdcb6e', secondary: '#ffffff', accent: '#fab1a0', category: 'pets' },
  { name: 'Vet Care', primary: '#00b894', secondary: '#ffffff', accent: '#55efc4', category: 'pets' },
  { name: 'Aquário Tropical', primary: '#0652DD', secondary: '#dff9fb', accent: '#1B9CFC', category: 'pets' },
  { name: 'Pet Gold', primary: '#cc8e35', secondary: '#fdf5e6', accent: '#f8c471', category: 'pets' },
  { name: 'Dog Park', primary: '#6d4c41', secondary: '#efebe9', accent: '#a1887f', category: 'pets' },
  { name: 'Cat Lover', primary: '#8e44ad', secondary: '#fef9ef', accent: '#d2b4de', category: 'pets' },
  { name: 'Patinhas', primary: '#e17055', secondary: '#ffecd2', accent: '#fab1a0', category: 'pets' },

  // ── Vendas ──
  { name: 'Black Friday', primary: '#000000', secondary: '#f1c40f', accent: '#e74c3c', category: 'vendas' },
  { name: 'Flash Sale', primary: '#e74c3c', secondary: '#ffffff', accent: '#f39c12', category: 'vendas' },
  { name: 'Promo Quente', primary: '#ff5722', secondary: '#fff3e0', accent: '#ff9800', category: 'vendas' },
  { name: 'Mega Oferta', primary: '#1a237e', secondary: '#ffeb3b', accent: '#e53935', category: 'vendas' },
  { name: 'Liquidação', primary: '#d50000', secondary: '#ffffff', accent: '#ff1744', category: 'vendas' },
  { name: 'Desconto VIP', primary: '#4a148c', secondary: '#ffd600', accent: '#ea80fc', category: 'vendas' },

  // ── Moda / Roupa ──
  { name: 'Haute Couture', primary: '#1a1a1a', secondary: '#f5f5f5', accent: '#c4a35a', category: 'moda' },
  { name: 'Street Style', primary: '#212121', secondary: '#fafafa', accent: '#ff6d00', category: 'moda' },
  { name: 'Pastel Chic', primary: '#f8bbd0', secondary: '#f3e5f5', accent: '#ce93d8', category: 'moda' },
  { name: 'Bohemian', primary: '#8d6e63', secondary: '#fff8e1', accent: '#d4a574', category: 'moda' },
  { name: 'Athleisure', primary: '#263238', secondary: '#e0f7fa', accent: '#00e676', category: 'moda' },
  { name: 'Denim', primary: '#1565c0', secondary: '#e3f2fd', accent: '#90caf9', category: 'moda' },

  // ── Digital / Marketing ──
  { name: 'Startup Tech', primary: '#6c5ce7', secondary: '#dfe6e9', accent: '#00cec9', category: 'digital' },
  { name: 'Growth Hack', primary: '#00b894', secondary: '#2d3436', accent: '#55efc4', category: 'digital' },
  { name: 'Analytics Blue', primary: '#0984e3', secondary: '#f5f6fa', accent: '#74b9ff', category: 'digital' },
  { name: 'SaaS Purple', primary: '#7f5af0', secondary: '#16161a', accent: '#2cb67d', category: 'digital' },
  { name: 'Digital Agency', primary: '#e84393', secondary: '#2d3436', accent: '#fd79a8', category: 'digital' },
  { name: 'Creator Studio', primary: '#fdcb6e', secondary: '#2d3436', accent: '#e17055', category: 'digital' },

  // ── Abstrato ──
  { name: 'Cyberpunk', primary: '#f706cf', secondary: '#0a0a0a', accent: '#00fff0', category: 'abstrato' },
  { name: 'Vaporwave', primary: '#ff71ce', secondary: '#01cdfe', accent: '#b967ff', category: 'abstrato' },
  { name: 'Cósmico', primary: '#0c0c2e', secondary: '#e0aaff', accent: '#7b2ff7', category: 'abstrato' },
  { name: 'Pop Art', primary: '#ff3f34', secondary: '#fff200', accent: '#3c40c6', category: 'abstrato' },
  { name: 'Geométrico', primary: '#e55039', secondary: '#f5f6fa', accent: '#4a69bd', category: 'abstrato' },
  { name: 'Synthwave', primary: '#ff2975', secondary: '#0d0221', accent: '#f222ff', category: 'abstrato' },
  { name: 'Aurora', primary: '#43cea2', secondary: '#0f0c29', accent: '#185a9d', category: 'abstrato' },

  // ── Design ──
  { name: 'Bauhaus', primary: '#d92525', secondary: '#f2e8cf', accent: '#1a56db', category: 'design' },
  { name: 'Memphis', primary: '#ff6f91', secondary: '#f9f871', accent: '#00c9a7', category: 'design' },
  { name: 'Swiss Style', primary: '#e60012', secondary: '#ffffff', accent: '#1a1a1a', category: 'design' },
  { name: 'Material Design', primary: '#6200ea', secondary: '#ffffff', accent: '#03dac6', category: 'design' },
  { name: 'Glassmorphism', primary: 'rgba(255,255,255,0.25)', secondary: '#1a1a2e', accent: '#667eea', category: 'design' },
  { name: 'Brutalist', primary: '#000000', secondary: '#ffffff', accent: '#ff0000', category: 'design' },

  // ── Saúde / Médico ──
  { name: 'Hospital Clean', primary: '#0097a7', secondary: '#e0f7fa', accent: '#4dd0e1', category: 'saude' },
  { name: 'Farmácia', primary: '#43a047', secondary: '#e8f5e9', accent: '#66bb6a', category: 'saude' },
  { name: 'Odonto Fresh', primary: '#00acc1', secondary: '#ffffff', accent: '#80deea', category: 'saude' },
  { name: 'Psicologia', primary: '#7e57c2', secondary: '#f3e5f5', accent: '#b39ddb', category: 'saude' },
  { name: 'Wellness Spa', primary: '#66bb6a', secondary: '#fafafa', accent: '#a5d6a7', category: 'saude' },
  { name: 'Cardiologia', primary: '#e53935', secondary: '#ffebee', accent: '#ef5350', category: 'saude' },
  { name: 'Nutricionista', primary: '#8bc34a', secondary: '#ffffff', accent: '#cddc39', category: 'saude' },

  // ── Gastronomia ──
  { name: 'Café Gourmet', primary: '#4e342e', secondary: '#efebe9', accent: '#8d6e63', category: 'food' },
  { name: 'Pizzaria', primary: '#d32f2f', secondary: '#fff8e1', accent: '#ff8f00', category: 'food' },
  { name: 'Confeitaria', primary: '#f48fb1', secondary: '#fce4ec', accent: '#f8bbd0', category: 'food' },
  { name: 'Saudável', primary: '#43a047', secondary: '#f1f8e9', accent: '#aed581', category: 'food' },
  { name: 'Burger House', primary: '#e65100', secondary: '#1b1b1b', accent: '#ffab00', category: 'food' },
  { name: 'Sushi Bar', primary: '#263238', secondary: '#fafafa', accent: '#d32f2f', category: 'food' },

  // ── Educação ──
  { name: 'Escola', primary: '#1565c0', secondary: '#e3f2fd', accent: '#42a5f5', category: 'edu' },
  { name: 'Universidade', primary: '#1b3a4b', secondary: '#e8eaf6', accent: '#c62828', category: 'edu' },
  { name: 'Curso Online', primary: '#6200ea', secondary: '#f5f5f5', accent: '#00bfa5', category: 'edu' },
  { name: 'Kids Fun', primary: '#ff6f00', secondary: '#e3f2fd', accent: '#00c853', category: 'edu' },

  // ── Natureza ──
  { name: 'Tropical', primary: '#00bfa5', secondary: '#004d40', accent: '#64ffda', category: 'nature' },
  { name: 'Outono', primary: '#bf360c', secondary: '#fff3e0', accent: '#e64a19', category: 'nature' },
  { name: 'Aurora Boreal', primary: '#004d40', secondary: '#e0f2f1', accent: '#1de9b6', category: 'nature' },
  { name: 'Deserto', primary: '#d2691e', secondary: '#fdf5e6', accent: '#f4a460', category: 'nature' },
  { name: 'Oceano', primary: '#01579b', secondary: '#e1f5fe', accent: '#0288d1', category: 'nature' },
  { name: 'Floresta', primary: '#1b5e20', secondary: '#f1f8e9', accent: '#4caf50', category: 'nature' },

  // ── Tecnologia ──
  { name: 'Hacker', primary: '#00ff41', secondary: '#0d0208', accent: '#008f11', category: 'tech' },
  { name: 'AI Purple', primary: '#7f5af0', secondary: '#16161a', accent: '#e2b714', category: 'tech' },
  { name: 'Blockchain', primary: '#f7931a', secondary: '#1a1a2e', accent: '#627eea', category: 'tech' },
  { name: 'DevOps', primary: '#0db7ed', secondary: '#24292e', accent: '#2eca6a', category: 'tech' },
  { name: 'Cloud', primary: '#4285f4', secondary: '#f8f9fa', accent: '#34a853', category: 'tech' },

  // ── Luxo ──
  { name: 'Gold Premium', primary: '#d4af37', secondary: '#0b0b0b', accent: '#f0d98d', category: 'luxury' },
  { name: 'Rose Gold', primary: '#b76e79', secondary: '#1a1a1a', accent: '#e8c4c8', category: 'luxury' },
  { name: 'Marble Elegance', primary: '#2c2c2c', secondary: '#f5f5f5', accent: '#c9b99a', category: 'luxury' },
  { name: 'Champagne', primary: '#f7e7ce', secondary: '#1a1a1a', accent: '#d4a853', category: 'luxury' },
  { name: 'Black Diamond', primary: '#0d0d0d', secondary: '#ffffff', accent: '#b8860b', category: 'luxury' },

  // ── Minimalista ──
  { name: 'Clean White', primary: '#f8f9fa', secondary: '#212529', accent: '#adb5bd', category: 'minimal' },
  { name: 'Dark Mode', primary: '#121212', secondary: '#e0e0e0', accent: '#bb86fc', category: 'minimal' },
  { name: 'Greyscale', primary: '#424242', secondary: '#fafafa', accent: '#9e9e9e', category: 'minimal' },
  { name: 'Scandinavian', primary: '#f5f0eb', secondary: '#3d3d3d', accent: '#c4a882', category: 'minimal' },
  { name: 'Mono Blue', primary: '#e3f2fd', secondary: '#0d47a1', accent: '#90caf9', category: 'minimal' },
  { name: 'Ink', primary: '#1a1a2e', secondary: '#e0e0e0', accent: '#0f3460', category: 'minimal' },
]

function recolorTemplate(
  template: Template,
  palette: ColorPalette,
): { background: Background; elements: CanvasElementWithoutId[] } {
  const background: Background = JSON.parse(JSON.stringify(template.background))

  if (background.type === 'gradient') {
    const g = background.value as GradientPreset
    g.colors = [palette.primary, palette.accent]
  } else if (background.type === 'solid') {
    background.value = palette.primary
  }

  const elements: CanvasElementWithoutId[] = JSON.parse(JSON.stringify(template.elements))

  elements.forEach((el) => {
    if (el.type === 'text') {
      if (el.fontSize >= 28) {
        el.color = palette.secondary
      } else {
        el.color = palette.accent
      }
      if (el.strokeWidth > 0) {
        el.strokeColor = palette.primary
      }
    } else if (el.type === 'shape') {
      el.color = palette.accent
      if (el.borderWidth > 0) {
        el.borderColor = palette.secondary
      }
      if (el.fillType === 'gradient' && el.gradientColors) {
        el.gradientColors = [palette.primary, palette.accent]
      }
    }
  })

  return { background, elements }
}

function getCanvasSize(format: FormatKey) {
  const f = FORMATS[format]
  return { w: CANVAS_BASE_SIZE, h: CANVAS_BASE_SIZE * (f.h / f.w) }
}

function getPreviewBg(background: Background) {
  if (background.type === 'gradient') {
    const g = background.value as GradientPreset
    return `linear-gradient(${g.angle ?? 135}deg, ${g.colors[0]}, ${g.colors[1]})`
  }
  if (background.type === 'solid') return background.value as string
  return '#1a1a2e'
}

/** Renders a scaled-down faithful preview of a template inside a container */
function TemplateMiniature({
  background,
  elements,
  format,
  containerW,
  containerH,
}: {
  background: Background
  elements: CanvasElementWithoutId[]
  format: FormatKey
  containerW: number
  containerH: number
}) {
  const canvas = getCanvasSize(format)
  const scale = Math.min(containerW / canvas.w, containerH / canvas.h)
  const scaledW = canvas.w * scale
  const scaledH = canvas.h * scale

  return (
    <div
      style={{
        width: containerW,
        height: containerH,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-secondary)',
      }}
    >
      <div
        style={{
          width: scaledW,
          height: scaledH,
          background: getPreviewBg(background),
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 3,
          boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
          flexShrink: 0,
        }}
      >
        {elements.map((el, i) => {
          const left = el.x * scale
          const top = el.y * scale
          const w = el.width * scale
          const h = el.height * scale

          let content: React.ReactNode = null

          if (el.type === 'text') {
            const fontSize = Math.max(el.fontSize * scale, 2)
            content = (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: el.align === 'left' ? 'flex-start' : el.align === 'right' ? 'flex-end' : 'center',
                  fontSize,
                  fontFamily: el.fontFamily,
                  color: el.color,
                  fontWeight: el.bold ? 'bold' : 'normal',
                  fontStyle: el.italic ? 'italic' : 'normal',
                  textAlign: el.align,
                  lineHeight: el.lineHeight || 1.3,
                  letterSpacing: el.letterSpacing ? `${el.letterSpacing * scale}px` : 'normal',
                  overflow: 'hidden',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  padding: `${2 * scale}px ${4 * scale}px`,
                  boxSizing: 'border-box',
                  WebkitTextStroke: el.strokeWidth > 0 ? `${Math.max(el.strokeWidth * scale, 0.3)}px ${el.strokeColor}` : 'unset',
                  textShadow: el.shadow ? `0 ${1 * scale}px ${2 * scale}px rgba(0,0,0,0.5)` : 'none',
                }}
              >
                {el.text || 'Texto'}
              </div>
            )
          } else if (el.type === 'shape') {
            content = (
              <ShapeRenderer
                shape={el.shape}
                color={el.color}
                borderColor={el.borderColor}
                borderWidth={el.borderWidth * scale}
                fillType={el.fillType}
                gradientColors={el.gradientColors}
                cornerRadius={el.cornerRadius}
              />
            )
          } else if (el.type === 'sticker') {
            const emojiSize = Math.min(w, h) * 0.7
            content = (
              <div style={{ fontSize: emojiSize, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
                {el.emoji}
              </div>
            )
          } else if (el.type === 'image') {
            content = (
              <div style={{ width: '100%', height: '100%', background: 'rgba(255,255,255,0.12)', borderRadius: (el.borderRadius || 0) * scale, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            )
          }

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left,
                top,
                width: w,
                height: h,
                opacity: el.opacity ?? 1,
                transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
                overflow: 'hidden',
                pointerEvents: 'none',
              }}
            >
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function TemplatesPanel() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [selectedPalette, setSelectedPalette] = useState<ColorPalette>(COLOR_PRESETS[0])
  const [customPrimary, setCustomPrimary] = useState('#4facfe')
  const [customSecondary, setCustomSecondary] = useState('#ffffff')
  const [customAccent, setCustomAccent] = useState('#7eb8da')
  const [useCustom, setUseCustom] = useState(false)
  const [activePaletteCategory, setActivePaletteCategory] = useState('all')
  const { loadTemplate, setFormat } = useEditorStore()

  const filteredPalettes = useMemo(() =>
    COLOR_PRESETS.filter(p => activePaletteCategory === 'all' || p.category === activePaletteCategory),
    [activePaletteCategory]
  )

  const filtered = TEMPLATES.filter((t) => {
    const matchesCategory = activeCategory === 'all' || t.category === activeCategory
    const matchesSearch = search === '' || t.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const activePalette: ColorPalette = useMemo(() => {
    if (useCustom) {
      return {
        name: 'Personalizado',
        primary: customPrimary,
        secondary: customSecondary,
        accent: customAccent,
        category: 'custom',
      }
    }
    return selectedPalette
  }, [useCustom, customPrimary, customSecondary, customAccent, selectedPalette])

  const previewData = useMemo(() => {
    if (!selectedTemplate) return null
    return recolorTemplate(selectedTemplate, activePalette)
  }, [selectedTemplate, activePalette])

  /** Recolor cache for the grid — keyed by palette name to avoid recalculating every render */
  const recoloredGrid = useMemo(() => {
    return filtered.map((t) => ({
      template: t,
      recolored: recolorTemplate(t, activePalette),
    }))
  }, [filtered, activePalette])

  const applyTemplate = useCallback(() => {
    if (!selectedTemplate || !previewData) return
    setFormat(selectedTemplate.format)
    loadTemplate(previewData.background, previewData.elements)
    setSelectedTemplate(null)
  }, [selectedTemplate, previewData, setFormat, loadTemplate])

  // Customization view
  if (selectedTemplate && previewData) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Back button */}
        <button
          onClick={() => {
            setSelectedTemplate(null)
            setUseCustom(false)
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 10px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'transparent',
            color: 'var(--text-secondary)',
            fontSize: 12,
            cursor: 'pointer',
            width: 'fit-content',
            transition: 'all var(--transition-fast)',
          }}
        >
          <ArrowLeft size={14} />
          Voltar
        </button>

        {/* Template name */}
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
          {selectedTemplate.name}
        </span>

        {/* Preview */}
        <div
          style={{
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border-primary)',
          }}
        >
          <div style={{ position: 'relative' }}>
            <TemplateMiniature
              background={previewData.background}
              elements={previewData.elements}
              format={selectedTemplate.format}
              containerW={280}
              containerH={180}
            />
            <span
              style={{
                position: 'absolute',
                bottom: 6,
                right: 8,
                fontSize: 9,
                color: 'rgba(255,255,255,0.6)',
                background: 'rgba(0,0,0,0.4)',
                padding: '2px 6px',
                borderRadius: 4,
                zIndex: 1,
              }}
            >
              {selectedTemplate.format.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Color Presets section */}
        <div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Paletas de cores
          </span>

          {/* Palette category filter */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 8 }}>
            {PALETTE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActivePaletteCategory(cat.id)}
                style={{
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: activePaletteCategory === cat.id ? 'var(--accent)' : 'var(--border-primary)',
                  background: activePaletteCategory === cat.id ? 'var(--accent-bg)' : 'transparent',
                  color: activePaletteCategory === cat.id ? 'var(--accent)' : 'var(--text-tertiary)',
                  fontSize: 9,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 6,
              marginTop: 8,
              maxHeight: 220,
              overflowY: 'auto',
            }}
          >
            {filteredPalettes.map((preset) => {
              const isActive = !useCustom && selectedPalette.name === preset.name
              return (
                <button
                  key={preset.name}
                  onClick={() => {
                    setSelectedPalette(preset)
                    setUseCustom(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 8px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--accent)' : 'var(--border-primary)',
                    background: isActive ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: preset.primary,
                        border: '1px solid rgba(255,255,255,0.15)',
                      }}
                    />
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: preset.secondary,
                        border: '1px solid rgba(255,255,255,0.15)',
                      }}
                    />
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: preset.accent,
                        border: '1px solid rgba(255,255,255,0.15)',
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      color: isActive ? 'var(--accent)' : 'var(--text-tertiary)',
                      fontWeight: isActive ? 600 : 400,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {preset.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Custom Colors section */}
        <div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Cores personalizadas
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            <ColorInput
              label="Cor primária"
              value={customPrimary}
              onChange={(c) => {
                setCustomPrimary(c)
                setUseCustom(true)
              }}
            />
            <ColorInput
              label="Cor secundária"
              value={customSecondary}
              onChange={(c) => {
                setCustomSecondary(c)
                setUseCustom(true)
              }}
            />
            <ColorInput
              label="Cor de destaque"
              value={customAccent}
              onChange={(c) => {
                setCustomAccent(c)
                setUseCustom(true)
              }}
            />
          </div>
        </div>

        {/* Apply button */}
        <button
          onClick={applyTemplate}
          style={{
            padding: '10px 0',
            borderRadius: 'var(--radius-md)',
            border: 'none',
            background: 'var(--accent)',
            color: '#fff',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
            width: '100%',
          }}
        >
          Aplicar
        </button>

        {/* Apply with original colors button */}
        <button
          onClick={() => {
            if (!selectedTemplate) return
            setFormat(selectedTemplate.format)
            loadTemplate(selectedTemplate.background, selectedTemplate.elements)
            setSelectedTemplate(null)
          }}
          style={{
            padding: '8px 0',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'transparent',
            color: 'var(--text-secondary)',
            fontSize: 12,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Usar cores originais
        </button>
      </div>
    )
  }

  // Template selection view
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Search input */}
      <div style={{ position: 'relative' }}>
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-tertiary)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Buscar templates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 10px 6px 28px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            fontSize: 12,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Result count */}
      <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
        {filtered.length} {filtered.length === 1 ? 'template encontrado' : 'templates encontrados'}
      </span>

      {/* Category filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {TEMPLATE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid',
              borderColor: activeCategory === cat.id ? 'var(--accent)' : 'var(--border-primary)',
              background: activeCategory === cat.id ? 'var(--accent-bg)' : 'transparent',
              color: activeCategory === cat.id ? 'var(--accent)' : 'var(--text-tertiary)',
              fontSize: 10,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Palette selector for grid preview */}
      <div>
        <span style={{ fontSize: 10, color: 'var(--text-tertiary)', marginBottom: 4, display: 'block' }}>
          Pré-visualizar com paleta:
        </span>
        {/* Palette category pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: 6 }}>
          {PALETTE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActivePaletteCategory(cat.id)}
              style={{
                padding: '2px 7px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid',
                borderColor: activePaletteCategory === cat.id ? 'var(--accent)' : 'var(--border-primary)',
                background: activePaletteCategory === cat.id ? 'var(--accent-bg)' : 'transparent',
                color: activePaletteCategory === cat.id ? 'var(--accent)' : 'var(--text-tertiary)',
                fontSize: 9,
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
        {/* Palette color dots */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', maxHeight: 80, overflowY: 'auto' }}>
          {filteredPalettes.map((preset) => {
            const isActive = !useCustom && selectedPalette.name === preset.name
            return (
              <button
                key={preset.name}
                title={preset.name}
                onClick={() => {
                  setSelectedPalette(preset)
                  setUseCustom(false)
                }}
                style={{
                  display: 'flex',
                  gap: 1,
                  padding: 3,
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid',
                  borderColor: isActive ? 'var(--accent)' : 'transparent',
                  background: isActive ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {[preset.primary, preset.secondary, preset.accent].map((c, ci) => (
                  <div
                    key={ci}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: c,
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                ))}
              </button>
            )
          })}
        </div>
      </div>

      {/* Template cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {recoloredGrid.map(({ template, recolored }) => {
          const isHovered = hoveredId === template.id
          const elementCount = template.elements.length

          return (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              onMouseEnter={() => setHoveredId(template.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                border: '1px solid',
                borderColor: isHovered ? 'var(--accent)' : 'var(--border-primary)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                cursor: 'pointer',
                background: 'var(--bg-tertiary)',
                transition: 'all var(--transition-fast)',
                transform: isHovered ? 'translateY(-1px)' : undefined,
                boxShadow: isHovered ? '0 4px 12px rgba(0,0,0,0.2)' : undefined,
              }}
            >
              {/* Preview */}
              <div style={{ position: 'relative' }}>
                <TemplateMiniature
                  background={recolored.background}
                  elements={recolored.elements}
                  format={template.format}
                  containerW={140}
                  containerH={110}
                />

                {/* Format badge */}
                <span style={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  fontSize: 8,
                  color: 'rgba(255,255,255,0.6)',
                  background: 'rgba(0,0,0,0.4)',
                  padding: '1px 5px',
                  borderRadius: 3,
                  zIndex: 1,
                }}>
                  {template.format.toUpperCase()}
                </span>
              </div>

              {/* Info */}
              <div style={{ padding: '6px 8px' }}>
                <span style={{
                  fontSize: 10,
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  display: 'block',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {template.name}
                </span>
                <span style={{
                  fontSize: 9,
                  color: 'var(--text-tertiary)',
                }}>
                  {elementCount} {elementCount === 1 ? 'elemento' : 'elementos'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
