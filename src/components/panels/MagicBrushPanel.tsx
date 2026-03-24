import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Wand2, Sparkles, RefreshCw, Palette } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { generateMagicPost } from '@/services/magicBrush'
import type { MagicTheme, MagicStyle } from '@/services/magicBrush'
import { getPresets, getActivePresetId } from '@/services/brandPresets'
import { FORMATS } from '@/constants/editor'
import type { FormatKey } from '@/types/editor'

const THEME_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'visual', label: 'Visual' },
  { id: 'profissional', label: 'Profissional' },
  { id: 'sazonal', label: 'Sazonais' },
  { id: 'nicho', label: 'Nicho' },
]

const THEME_CATEGORY_MAP: Record<string, string> = {
  promo: 'marketing',
  launch: 'marketing',
  engagement: 'marketing',
  announcement: 'marketing',
  motivational: 'visual',
  educational: 'visual',
  retro: 'visual',
  gradient_art: 'visual',
  corporate: 'profissional',
  branding: 'profissional',
  luxury: 'profissional',
  real_estate: 'profissional',
  event: 'sazonal',
  festive: 'sazonal',
  holiday: 'sazonal',
  tips: 'nicho',
  testimonial: 'nicho',
  food: 'nicho',
  beauty: 'nicho',
  fitness: 'nicho',
}

const THEMES: { id: MagicTheme; icon: string; label: string; desc: string }[] = [
  { id: 'promo', icon: '◆', label: 'Promocao', desc: 'Ofertas e descontos' },
  { id: 'motivational', icon: '▲', label: 'Motivacional', desc: 'Frases inspiradoras' },
  { id: 'educational', icon: '●', label: 'Educativo', desc: 'Dicas e tutoriais' },
  { id: 'launch', icon: '◇', label: 'Lancamento', desc: 'Novos produtos' },
  { id: 'testimonial', icon: '■', label: 'Depoimento', desc: 'Avaliacoes de clientes' },
  { id: 'event', icon: '⬡', label: 'Evento', desc: 'Datas e convites' },
  { id: 'branding', icon: '◎', label: 'Branding', desc: 'Identidade visual' },
  { id: 'engagement', icon: '◈', label: 'Engajamento', desc: 'Interacao com publico' },
  { id: 'tips', icon: '▣', label: 'Dicas', desc: 'Conteudo util' },
  { id: 'announcement', icon: '⬢', label: 'Comunicado', desc: 'Avisos importantes' },
  { id: 'retro' as MagicTheme, icon: '◐', label: 'Retro', desc: 'Estetica vintage anos 80-90' },
  { id: 'gradient_art' as MagicTheme, icon: '◕', label: 'Colorido', desc: 'Gradientes vibrantes artisticos' },
  { id: 'corporate' as MagicTheme, icon: '▬', label: 'Corporativo', desc: 'Sobrio e institucional' },
  { id: 'luxury' as MagicTheme, icon: '◆', label: 'Luxo', desc: 'Dourado, elegancia premium' },
  { id: 'festive' as MagicTheme, icon: '✦', label: 'Festivo', desc: 'Festas e celebracoes' },
  { id: 'holiday' as MagicTheme, icon: '❋', label: 'Datas Especiais', desc: 'Natal, Pascoa, Dia das Maes' },
  { id: 'food' as MagicTheme, icon: '●', label: 'Gastronomia', desc: 'Restaurantes e receitas' },
  { id: 'beauty' as MagicTheme, icon: '◇', label: 'Beleza', desc: 'Salao, cosmeticos, moda' },
  { id: 'fitness' as MagicTheme, icon: '▲', label: 'Fitness', desc: 'Academia e bem-estar' },
  { id: 'real_estate' as MagicTheme, icon: '■', label: 'Imoveis', desc: 'Venda e aluguel' },
]

const STYLES: { id: MagicStyle; label: string }[] = [
  { id: 'minimal', label: 'Minimalista' },
  { id: 'bold', label: 'Impactante' },
  { id: 'elegant', label: 'Elegante' },
  { id: 'neon', label: 'Neon' },
  { id: 'clean', label: 'Limpo' },
  { id: 'dark', label: 'Escuro' },
  { id: 'retro' as MagicStyle, label: 'Retro' },
  { id: 'gradient' as MagicStyle, label: 'Gradiente' },
  { id: 'corporate' as MagicStyle, label: 'Corporativo' },
  { id: 'playful' as MagicStyle, label: 'Ludico' },
  { id: 'brutalist' as MagicStyle, label: 'Brutalista' },
  { id: 'soft' as MagicStyle, label: 'Suave' },
]

const PROMPT_PLACEHOLDERS: Record<string, string> = {
  promo: 'Ex: 50% off em todos os produtos este fim de semana',
  motivational: 'Ex: Acredite no seu potencial e conquiste seus sonhos',
  educational: 'Ex: 5 dicas para melhorar sua produtividade',
  launch: 'Ex: Novo produto exclusivo chegando em breve',
  testimonial: 'Ex: Esse produto mudou minha vida! - Maria S.',
  event: 'Ex: Workshop gratuito dia 15 de marco',
  branding: 'Ex: Construindo uma marca forte e autentica',
  engagement: 'Ex: Qual e o seu favorito? Comente aqui!',
  tips: 'Ex: Dica do dia: como economizar tempo no trabalho',
  announcement: 'Ex: Comunicado importante para nossos clientes',
  retro: 'Ex: Classico nunca sai de moda',
  gradient_art: 'Ex: Arte colorida para seu feed',
  corporate: 'Ex: Solucoes profissionais para sua empresa',
  luxury: 'Ex: Experiencia premium exclusiva',
  festive: 'Ex: Festa de aniversario no sabado!',
  holiday: 'Ex: Feliz Natal para toda a familia',
  food: 'Ex: Pizza artesanal feita com ingredientes frescos',
  beauty: 'Ex: Promocao de inverno em todos os tratamentos',
  fitness: 'Ex: Desafio 30 dias para transformar seu corpo',
  real_estate: 'Ex: Apartamento 3 quartos no centro da cidade',
}

export function MagicBrushPanel() {
  const { format, setFormat, loadTemplate } = useEditorStore()

  const [prompt, setPrompt] = useState('')
  const [selectedTheme, setSelectedTheme] = useState<MagicTheme>('promo')
  const [selectedStyle, setSelectedStyle] = useState<MagicStyle>('bold')
  const [selectedFormat, setSelectedFormat] = useState<FormatKey>(format)
  const [useBrand, setUseBrand] = useState(false)
  const [generated, setGenerated] = useState(false)
  const [activeThemeCategory, setActiveThemeCategory] = useState('all')

  const presets = getPresets()
  const activePresetId = getActivePresetId()
  const activeBrand = presets.find((p) => p.id === activePresetId) ?? null

  const filteredThemes = useMemo(
    () =>
      THEMES.filter(
        (t) => activeThemeCategory === 'all' || THEME_CATEGORY_MAP[t.id] === activeThemeCategory,
      ),
    [activeThemeCategory],
  )

  const handleGenerate = () => {
    const config = {
      theme: selectedTheme,
      style: selectedStyle,
      format: selectedFormat,
      prompt: prompt.trim() || undefined,
      brand: useBrand && activeBrand ? activeBrand : undefined,
    }

    const result = generateMagicPost(config)
    setFormat(config.format)
    loadTemplate(result.background, result.elements)
    setGenerated(true)
    setTimeout(() => setGenerated(false), 600)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, var(--accent), #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Wand2 size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
            Pincel Magico
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 1 }}>
            Crie posts incriveis com um clique
          </div>
        </div>
      </div>

      {/* Prompt input with dynamic placeholder */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Sparkles size={12} />
          Descricao (opcional)
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={PROMPT_PLACEHOLDERS[selectedTheme] || 'Descreva o que deseja no post...'}
          style={{
            width: '100%',
            minHeight: 80,
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            fontSize: 13,
            resize: 'vertical',
            fontFamily: 'var(--font-sans)',
            outline: 'none',
            transition: 'border-color var(--transition-fast)',
            boxSizing: 'border-box',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-primary)'
          }}
        />
      </div>

      {/* Theme section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Palette size={12} />
          Tema
        </label>

        {/* Category filter pills */}
        <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 2 }}>
          {THEME_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveThemeCategory(cat.id)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                background:
                  activeThemeCategory === cat.id ? 'var(--accent)' : 'var(--bg-tertiary)',
                color: activeThemeCategory === cat.id ? '#fff' : 'var(--text-secondary)',
                transition: 'background 0.15s ease, color 0.15s ease',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Theme cards grid */}
        <div
          key={activeThemeCategory}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 8,
            animation: 'fadeIn 0.15s ease',
          }}
        >
          {filteredThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              style={{
                padding: 12,
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${selectedTheme === theme.id ? 'var(--accent)' : 'var(--border-primary)'}`,
                background:
                  selectedTheme === theme.id ? 'var(--accent-bg)' : 'var(--bg-tertiary)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease, background 0.15s ease',
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  color:
                    selectedTheme === theme.id ? 'var(--accent)' : 'var(--text-secondary)',
                  marginBottom: 4,
                }}
              >
                {theme.icon}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                {theme.label}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                {theme.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Style chips */}
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-tertiary)',
            marginBottom: 8,
            display: 'block',
          }}
        >
          Estilo Visual
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {STYLES.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              style={{
                padding: '4px 8px',
                borderRadius: 'var(--radius-full)',
                border: `1px solid ${selectedStyle === style.id ? 'var(--accent)' : 'var(--border-primary)'}`,
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
                background: selectedStyle === style.id ? 'var(--accent)' : 'var(--bg-tertiary)',
                color: selectedStyle === style.id ? '#fff' : 'var(--text-secondary)',
                transition: 'all 0.15s ease',
              }}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      {/* Format selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>
          Formato
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {(Object.entries(FORMATS) as [FormatKey, (typeof FORMATS)[FormatKey]][]).map(
            ([key, fmt]) => {
              const isActive = selectedFormat === key
              return (
                <button
                  key={key}
                  onClick={() => setSelectedFormat(key)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--accent)' : 'var(--border-primary)',
                    background: isActive ? 'var(--accent-bg)' : 'transparent',
                    color: isActive ? 'var(--accent)' : 'var(--text-tertiary)',
                    fontSize: 10,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {fmt.label} {fmt.desc}
                </button>
              )
            },
          )}
        </div>
      </div>

      {/* Brand toggle */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={useBrand}
            onChange={(e) => setUseBrand(e.target.checked)}
            style={{ accentColor: 'var(--accent)' }}
          />
          Usar cores da marca
        </label>
        {useBrand && activeBrand && (
          <div
            style={{
              fontSize: 11,
              color: 'var(--text-tertiary)',
              paddingLeft: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 2,
              }}
            >
              {activeBrand.colors.slice(0, 4).map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: c,
                    display: 'inline-block',
                    border: '1px solid var(--border-primary)',
                  }}
                />
              ))}
            </div>
            {activeBrand.name}
          </div>
        )}
        {useBrand && !activeBrand && (
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', paddingLeft: 24 }}>
            Nenhum preset de marca ativo
          </div>
        )}
      </div>

      {/* Generate button */}
      <motion.button
        onClick={handleGenerate}
        animate={generated ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: 'var(--radius-lg)',
          border: 'none',
          background: 'linear-gradient(135deg, var(--accent), #a855f7)',
          color: '#fff',
          fontSize: 14,
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          boxShadow: '0 4px 16px rgba(168, 85, 247, 0.3)',
          transition: 'box-shadow var(--transition-fast)',
        }}
        whileHover={{ boxShadow: '0 6px 24px rgba(168, 85, 247, 0.45)' }}
        whileTap={{ scale: 0.97 }}
      >
        <Sparkles size={16} />
        Gerar Post Magico
      </motion.button>

      {/* Variation button */}
      <button
        onClick={handleGenerate}
        style={{
          width: '100%',
          padding: '8px 12px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-primary)',
          background: 'var(--bg-tertiary)',
          color: 'var(--text-secondary)',
          fontSize: 12,
          fontWeight: 500,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          transition: 'all var(--transition-fast)',
        }}
      >
        <RefreshCw size={13} />
        Gerar Outra Variacao
      </button>

      {/* Hint */}
      <div
        style={{
          fontSize: 10,
          color: 'var(--text-tertiary)',
          textAlign: 'center',
          fontStyle: 'italic',
        }}
      >
        Cada clique gera um layout diferente!
      </div>
    </div>
  )
}
