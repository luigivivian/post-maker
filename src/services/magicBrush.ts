import type {
  FormatKey,
  Background,
  GradientPreset,
  CanvasElementWithoutId,
  BrandPreset,
  TextEffect,
  ShapeType,
} from '@/types/editor'
import { CANVAS_BASE_SIZE, FORMATS, GRADIENTS } from '@/constants/editor'

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export type MagicTheme =
  | 'promo'
  | 'motivational'
  | 'educational'
  | 'launch'
  | 'testimonial'
  | 'event'
  | 'branding'
  | 'engagement'
  | 'tips'
  | 'announcement'
  | 'retro'
  | 'gradient_art'
  | 'corporate'
  | 'luxury'
  | 'festive'
  | 'holiday'
  | 'food'
  | 'beauty'
  | 'fitness'
  | 'real_estate'

export type MagicStyle =
  | 'minimal'
  | 'bold'
  | 'elegant'
  | 'neon'
  | 'clean'
  | 'dark'
  | 'retro'
  | 'gradient'
  | 'corporate'
  | 'playful'
  | 'brutalist'
  | 'soft'

export interface MagicBrushConfig {
  theme: MagicTheme
  style: MagicStyle
  format: FormatKey
  prompt?: string
  brand?: BrandPreset
}

export interface MagicResult {
  background: Background
  elements: CanvasElementWithoutId[]
  label: string
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Seeded-ish random helpers (plain Math.random for variation) */
const rand = (min: number, max: number) => Math.random() * (max - min) + min
const randInt = (min: number, max: number) => Math.floor(rand(min, max + 1))
const pick = <T>(arr: readonly T[]): T => arr[randInt(0, arr.length - 1)]
const jitter = (base: number, amount: number) =>
  Math.round(base + rand(-amount, amount))

// ---------------------------------------------------------------------------
// Theme color palettes (used when no brand is provided)
// ---------------------------------------------------------------------------

interface Palette {
  primary: string[]
  accent: string[]
  text: string
  textSecondary: string
}

const THEME_PALETTES: Record<MagicTheme, Palette[]> = {
  promo: [
    { primary: ['#ff6b6b', '#ee5a24'], accent: ['#fdcb6e', '#e17055'], text: '#ffffff', textSecondary: '#fff3e0' },
    { primary: ['#ff4757', '#ff6348'], accent: ['#ffa502', '#ff6b81'], text: '#ffffff', textSecondary: '#ffe0e0' },
    { primary: ['#e74c3c', '#c0392b'], accent: ['#f39c12', '#e67e22'], text: '#ffffff', textSecondary: '#fdebd0' },
  ],
  motivational: [
    { primary: ['#667eea', '#764ba2'], accent: ['#a18cd1', '#fbc2eb'], text: '#ffffff', textSecondary: '#e8daef' },
    { primary: ['#0f0c29', '#302b63'], accent: ['#6c5ce7', '#a29bfe'], text: '#ffffff', textSecondary: '#d2d3f8' },
    { primary: ['#2c3e50', '#4a69bd'], accent: ['#9b59b6', '#8e44ad'], text: '#ffffff', textSecondary: '#d7bde2' },
  ],
  educational: [
    { primary: ['#4facfe', '#00f2fe'], accent: ['#43e97b', '#38f9d7'], text: '#ffffff', textSecondary: '#d5f5e3' },
    { primary: ['#0984e3', '#74b9ff'], accent: ['#00b894', '#55efc4'], text: '#ffffff', textSecondary: '#dfeafb' },
    { primary: ['#2980b9', '#3498db'], accent: ['#1abc9c', '#16a085'], text: '#ffffff', textSecondary: '#d1f2eb' },
  ],
  launch: [
    { primary: ['#f093fb', '#f5576c'], accent: ['#4facfe', '#00f2fe'], text: '#ffffff', textSecondary: '#fce4ec' },
    { primary: ['#fa709a', '#fee140'], accent: ['#667eea', '#764ba2'], text: '#ffffff', textSecondary: '#fff9c4' },
    { primary: ['#a18cd1', '#fbc2eb'], accent: ['#43e97b', '#38f9d7'], text: '#ffffff', textSecondary: '#f3e5f5' },
  ],
  testimonial: [
    { primary: ['#ffecd2', '#fcb69f'], accent: ['#e0c3fc', '#8ec5fc'], text: '#2d3436', textSecondary: '#636e72' },
    { primary: ['#dfe6e9', '#b2bec3'], accent: ['#a18cd1', '#fbc2eb'], text: '#2d3436', textSecondary: '#636e72' },
    { primary: ['#f5f5f5', '#e0e0e0'], accent: ['#ffeaa7', '#fdcb6e'], text: '#2d3436', textSecondary: '#757575' },
  ],
  event: [
    { primary: ['#fa709a', '#fee140'], accent: ['#f093fb', '#f5576c'], text: '#ffffff', textSecondary: '#fff9c4' },
    { primary: ['#ff6b6b', '#feca57'], accent: ['#ff9ff3', '#f368e0'], text: '#ffffff', textSecondary: '#ffeaa7' },
    { primary: ['#6c5ce7', '#fd79a8'], accent: ['#fdcb6e', '#e17055'], text: '#ffffff', textSecondary: '#e8daef' },
  ],
  branding: [
    { primary: ['#2d3436', '#636e72'], accent: ['#dfe6e9', '#b2bec3'], text: '#ffffff', textSecondary: '#b2bec3' },
    { primary: ['#1e272e', '#485460'], accent: ['#f5f6fa', '#dcdde1'], text: '#ffffff', textSecondary: '#d2dae2' },
    { primary: ['#353b48', '#2f3640'], accent: ['#f7f1e3', '#aaa69d'], text: '#ffffff', textSecondary: '#d1ccc0' },
  ],
  engagement: [
    { primary: ['#ff6b6b', '#ee5a24'], accent: ['#00b894', '#00cec9'], text: '#ffffff', textSecondary: '#dfe6e9' },
    { primary: ['#e74c3c', '#fd79a8'], accent: ['#6c5ce7', '#a29bfe'], text: '#ffffff', textSecondary: '#fce4ec' },
    { primary: ['#f39c12', '#e67e22'], accent: ['#0984e3', '#74b9ff'], text: '#ffffff', textSecondary: '#fdebd0' },
  ],
  tips: [
    { primary: ['#00b894', '#00cec9'], accent: ['#43e97b', '#38f9d7'], text: '#ffffff', textSecondary: '#d5f5e3' },
    { primary: ['#1abc9c', '#16a085'], accent: ['#2ecc71', '#27ae60'], text: '#ffffff', textSecondary: '#d1f2eb' },
    { primary: ['#00b894', '#55efc4'], accent: ['#81ecec', '#74b9ff'], text: '#ffffff', textSecondary: '#d5f5e3' },
  ],
  announcement: [
    { primary: ['#6c5ce7', '#a29bfe'], accent: ['#fd79a8', '#e84393'], text: '#ffffff', textSecondary: '#e8daef' },
    { primary: ['#e74c3c', '#c0392b'], accent: ['#f39c12', '#f1c40f'], text: '#ffffff', textSecondary: '#fdebd0' },
    { primary: ['#2d3436', '#636e72'], accent: ['#fdcb6e', '#e17055'], text: '#ffffff', textSecondary: '#ffeaa7' },
  ],
  retro: [
    { primary: ['#F5E6D3', '#E8A87C'], accent: ['#D27D2D', '#85603F'], text: '#3D2914', textSecondary: '#6B4226' },
    { primary: ['#E8C99A', '#C4956A'], accent: ['#8B5E3C', '#5C3317'], text: '#2D1E0F', textSecondary: '#5C3D1E' },
    { primary: ['#F2D9BB', '#DBA679'], accent: ['#A0522D', '#704214'], text: '#3D2005', textSecondary: '#6B3A1F' },
  ],
  gradient_art: [
    { primary: ['#667eea', '#764ba2'], accent: ['#f093fb', '#f5576c'], text: '#ffffff', textSecondary: '#e0d4f7' },
    { primary: ['#4facfe', '#00f2fe'], accent: ['#43e97b', '#38f9d7'], text: '#ffffff', textSecondary: '#d4f5ff' },
    { primary: ['#fa709a', '#fee140'], accent: ['#a18cd1', '#fbc2eb'], text: '#ffffff', textSecondary: '#fff9c4' },
  ],
  corporate: [
    { primary: ['#1a365d', '#2d3748'], accent: ['#3182ce', '#63b3ed'], text: '#ffffff', textSecondary: '#bee3f8' },
    { primary: ['#2a4365', '#2c5282'], accent: ['#4299e1', '#90cdf4'], text: '#ffffff', textSecondary: '#ebf8ff' },
    { primary: ['#1A202C', '#2D3748'], accent: ['#4A5568', '#CBD5E0'], text: '#ffffff', textSecondary: '#E2E8F0' },
  ],
  luxury: [
    { primary: ['#1a1a2e', '#16213e'], accent: ['#D4AF37', '#FFD700'], text: '#D4AF37', textSecondary: '#B8963E' },
    { primary: ['#0d0d0d', '#1a1a1a'], accent: ['#c9a96e', '#f0d9b5'], text: '#f0d9b5', textSecondary: '#c9a96e' },
    { primary: ['#1c1c1c', '#2c2c2c'], accent: ['#e8c56e', '#ffd700'], text: '#ffd700', textSecondary: '#c8a84b' },
  ],
  festive: [
    { primary: ['#FF6B6B', '#FFE66D'], accent: ['#4ECDC4', '#45B7AA'], text: '#2C3E50', textSecondary: '#34495e' },
    { primary: ['#ff6b6b', '#feca57'], accent: ['#ff9ff3', '#f368e0'], text: '#ffffff', textSecondary: '#fff9e6' },
    { primary: ['#fd79a8', '#fdcb6e'], accent: ['#6c5ce7', '#a29bfe'], text: '#ffffff', textSecondary: '#fce4ec' },
  ],
  holiday: [
    { primary: ['#c0392b', '#27ae60'], accent: ['#f1c40f', '#e74c3c'], text: '#ffffff', textSecondary: '#ffeaa7' },
    { primary: ['#e74c3c', '#2ecc71'], accent: ['#f39c12', '#27ae60'], text: '#ffffff', textSecondary: '#fdfefe' },
    { primary: ['#a93226', '#1e8449'], accent: ['#f4d03f', '#a93226'], text: '#ffffff', textSecondary: '#fef9e7' },
  ],
  food: [
    { primary: ['#F39C12', '#E74C3C'], accent: ['#2ECC71', '#27AE60'], text: '#ffffff', textSecondary: '#fdebd0' },
    { primary: ['#e67e22', '#e74c3c'], accent: ['#f1c40f', '#f39c12'], text: '#ffffff', textSecondary: '#fef9e7' },
    { primary: ['#D35400', '#C0392B'], accent: ['#F39C12', '#27AE60'], text: '#ffffff', textSecondary: '#fdfefe' },
  ],
  beauty: [
    { primary: ['#FDE8F0', '#E8B4CB'], accent: ['#C99DB3', '#D4A5BD'], text: '#5D3A4B', textSecondary: '#8B5A6E' },
    { primary: ['#f8bbd0', '#f48fb1'], accent: ['#e91e63', '#c2185b'], text: '#4a0e2a', textSecondary: '#880e4f' },
    { primary: ['#fce4ec', '#f8bbd0'], accent: ['#e91e63', '#ad1457'], text: '#3e0020', textSecondary: '#880e4f' },
  ],
  fitness: [
    { primary: ['#00B894', '#00CEC9'], accent: ['#FDCB6E', '#E17055'], text: '#ffffff', textSecondary: '#d5f5e3' },
    { primary: ['#00b894', '#55efc4'], accent: ['#fdcb6e', '#fd79a8'], text: '#ffffff', textSecondary: '#b2dfdb' },
    { primary: ['#009688', '#00796B'], accent: ['#FF5722', '#F44336'], text: '#ffffff', textSecondary: '#e0f2f1' },
  ],
  real_estate: [
    { primary: ['#2C3E50', '#3498DB'], accent: ['#E74C3C', '#C0392B'], text: '#ffffff', textSecondary: '#d6eaf8' },
    { primary: ['#1a252f', '#2e4057'], accent: ['#3498db', '#5dade2'], text: '#ffffff', textSecondary: '#aed6f1' },
    { primary: ['#2980b9', '#1a5276'], accent: ['#e74c3c', '#922b21'], text: '#ffffff', textSecondary: '#d6eaf8' },
  ],
}

// ---------------------------------------------------------------------------
// Theme placeholder texts (Portuguese)
// ---------------------------------------------------------------------------

const THEME_HEADINGS: Record<MagicTheme, string[]> = {
  promo: ['OFERTA ESPECIAL', 'DESCONTO IMPERDIVEL', 'SUPER PROMO', 'SO HOJE', 'QUEIMA DE ESTOQUE'],
  motivational: ['ACREDITE NO SEU POTENCIAL', 'FOCO NO OBJETIVO', 'NUNCA DESISTA', 'VOCE CONSEGUE', 'TRANSFORME SEUS SONHOS'],
  educational: ['VOCE SABIA?', 'APRENDA AGORA', 'DICA IMPORTANTE', 'DESCUBRA COMO', 'ENTENDA MELHOR'],
  launch: ['NOVIDADE!', 'LANCAMENTO', 'CHEGOU!', 'NOVO PRODUTO', 'PREPARE-SE'],
  testimonial: ['O que nossos clientes dizem', 'DEPOIMENTO REAL', 'RESULTADO COMPROVADO', 'EXPERIENCIA DO CLIENTE'],
  event: ['SAVE THE DATE', 'EVENTO ESPECIAL', 'PARTICIPE!', 'ESTA CHEGANDO', 'MARQUE NA AGENDA'],
  branding: ['SUA MARCA', 'NOSSA MISSAO', 'QUEM SOMOS', 'CONSTRUINDO VALOR', 'NOSSA ESSENCIA'],
  engagement: ['CONCORDA?', 'DEIXE SEU LIKE', 'COMENTA AI', 'MARCA UM AMIGO', 'QUAL SUA OPINIAO?'],
  tips: ['DICA DO DIA', 'DICA RAPIDA', 'ANOTA ESSA', 'TRUQUE SIMPLES', 'SEGREDO REVELADO'],
  announcement: ['COMUNICADO IMPORTANTE', 'ATENCAO!', 'NOVIDADE ESPECIAL', 'AVISO IMPORTANTE', 'GRANDE NOTICIA'],
  retro: ['CLASSICO ETERNO', 'ESTILO ATEMPORAL', 'VINTAGE STYLE', 'BACK TO BASICS', 'OLD SCHOOL COOL'],
  gradient_art: ['ARTE EM CORES', 'CORES QUE INSPIRAM', 'CRIATIVIDADE SEM LIMITES', 'ARTE VIVA', 'VISUAL IMPACTANTE'],
  corporate: ['SOLUCOES PROFISSIONAIS', 'EXCELENCIA EM SERVICOS', 'INOVACAO E QUALIDADE', 'RESULTADOS REAIS', 'PARCEIROS DE SUCESSO'],
  luxury: ['EXCLUSIVIDADE', 'EXPERIENCIA PREMIUM', 'LUXO E SOFISTICACAO', 'APENAS O MELHOR', 'CLASSE INCOMPARAVEL'],
  festive: ['HORA DE CELEBRAR!', 'VAMOS FESTEJAR!', 'E HORA DA FESTA!', 'COMEMORACAO ESPECIAL', 'ALEGRIA E FESTA'],
  holiday: ['BOAS FESTAS!', 'FELIZ NATAL!', 'FELIZES FESTAS', 'TEMPORADA DE LUZ', 'MOMENTOS ESPECIAIS'],
  food: ['SABOR IRRESISTIVEL', 'FEITO COM AMOR', 'SABORES INCRIVEIS', 'GASTRONOMIA DE QUALIDADE', 'UMA VIAGEM DE SABORES'],
  beauty: ['REALCE SUA BELEZA', 'CUIDE-SE BEM', 'BELEZA QUE TRANSFORMA', 'SEU BRILHO UNICO', 'ELEGANCIA E ESTILO'],
  fitness: ['SUPERE SEUS LIMITES', 'CORPO E MENTE EM FORMA', 'FORCA INTERIOR', 'TRANSFORME SEU CORPO', 'TREINO DE ELITE'],
  real_estate: ['SEU NOVO LAR', 'INVISTA NO SEU FUTURO', 'O IMOVEL DOS SEUS SONHOS', 'NOVA FASE DA VIDA', 'ONDE A VIDA ACONTECE'],
}

const THEME_SUBTEXTS: Record<MagicTheme, string[]> = {
  promo: ['Aproveite antes que acabe', 'Tempo limitado', 'Nao perca essa oportunidade', 'Desconto exclusivo para voce'],
  motivational: ['O sucesso esta ao seu alcance', 'Cada passo conta', 'Sua jornada comeca agora', 'Inspire-se e conquiste'],
  educational: ['Confira essa informacao', 'Conhecimento que transforma', 'Compartilhe com quem precisa', 'Salve para consultar depois'],
  launch: ['Algo incrivel esta chegando', 'Fique por dentro de tudo', 'Seja o primeiro a saber', 'Uma nova experiencia'],
  testimonial: ['"A melhor decisao que tomei"', '"Superou todas as expectativas"', '"Recomendo de olhos fechados"', '"Resultado incrivel"'],
  event: ['Garanta sua presenca', 'Inscreva-se agora', 'Vagas limitadas', 'Um encontro imperdivel'],
  branding: ['Qualidade e confianca', 'Comprometidos com voce', 'Excelencia em cada detalhe', 'Transformando experiencias'],
  engagement: ['Deixe nos comentarios!', 'Compartilhe com seus amigos', 'Queremos saber sua opiniao', 'Interaja conosco'],
  tips: ['Aplique hoje mesmo', 'Simples e eficiente', 'Mude sua rotina agora', 'Testado e aprovado'],
  announcement: ['Fique atento a esta novidade', 'Acompanhe os proximos passos', 'Saiba mais detalhes abaixo', 'Novidades incriveis para voce'],
  retro: ['Classico nunca sai de moda', 'Estilo atemporal que inspira', 'Volta as origens', 'Uma homenagem ao passado'],
  gradient_art: ['Arte colorida para seu feed', 'Cores que falam por si', 'Expressao visual unica', 'Criatividade em cada pixel'],
  corporate: ['Solucoes para o seu negocio', 'Qualidade e profissionalismo', 'Compromisso com resultados', 'Confie em quem entende'],
  luxury: ['Uma experiencia exclusiva aguarda', 'Apenas para quem merece o melhor', 'Qualidade incomparavel', 'O refinamento em cada detalhe'],
  festive: ['Compartilhe momentos incriveis', 'A festa vai comecar!', 'Juntos em grande estilo', 'Cada momento e unico'],
  holiday: ['Que essa data seja especial', 'Com amor e carinho para voce', 'Celebrando juntos', 'Momentos que ficam na memoria'],
  food: ['Ingredientes frescos e selecionados', 'Uma experiencia gastro inovadora', 'Delicie-se com o melhor', 'Sabor que conquista'],
  beauty: ['Porque voce merece o melhor', 'Realce a sua beleza natural', 'Tratamentos exclusivos para voce', 'Cuidado e carinho em cada detalhe'],
  fitness: ['Cada treino e um passo a frente', 'Saude e bem-estar para sua vida', 'Conquiste seu melhor desempenho', 'Resultados que aparecem'],
  real_estate: ['O lugar perfeito para sua familia', 'Localizacao privilegiada', 'Qualidade de vida em primeiro lugar', 'Investimento seguro e valorizado'],
}

const THEME_CTAS: Record<string, string[]> = {
  promo: ['Compre agora', 'Garanta o seu', 'Aproveite ja', 'Use o cupom'],
  launch: ['Saiba mais', 'Conheca agora', 'Confira', 'Pre-venda aberta'],
  event: ['Inscreva-se', 'Garanta sua vaga', 'Reserve agora', 'Saiba mais'],
}

// ---------------------------------------------------------------------------
// Font selection per style
// ---------------------------------------------------------------------------

const STYLE_FONTS: Record<MagicStyle, { heading: string[]; body: string[] }> = {
  minimal: { heading: ['Montserrat', 'Inter', 'Poppins', 'Raleway'], body: ['Inter', 'Lato', 'Raleway'] },
  bold: { heading: ['Impact', 'Archivo Black', 'Bebas Neue', 'Oswald'], body: ['Inter', 'Poppins', 'Montserrat'] },
  elegant: { heading: ['Playfair Display', 'Georgia', 'Abril Fatface'], body: ['Georgia', 'Lato', 'Raleway'] },
  neon: { heading: ['Bebas Neue', 'Righteous', 'Oswald', 'Archivo Black'], body: ['Inter', 'Poppins', 'Montserrat'] },
  clean: { heading: ['Poppins', 'Inter', 'Montserrat', 'Comfortaa'], body: ['Inter', 'Lato', 'Poppins'] },
  dark: { heading: ['Oswald', 'Montserrat', 'Bebas Neue', 'Archivo Black'], body: ['Inter', 'Poppins', 'Lato'] },
  retro: { heading: ['Playfair Display', 'Georgia', 'Abril Fatface'], body: ['Lato', 'Georgia', 'Raleway'] },
  gradient: { heading: ['Archivo Black', 'Poppins', 'Montserrat', 'Raleway'], body: ['Poppins', 'Inter', 'Lato'] },
  corporate: { heading: ['Montserrat', 'Inter', 'Poppins', 'Raleway'], body: ['Inter', 'Lato', 'Montserrat'] },
  playful: { heading: ['Comfortaa', 'Poppins', 'Raleway', 'Nunito'], body: ['Comfortaa', 'Poppins', 'Lato'] },
  brutalist: { heading: ['Bebas Neue', 'Impact', 'Archivo Black', 'Oswald'], body: ['Inter', 'Montserrat', 'Poppins'] },
  soft: { heading: ['Lato', 'Raleway', 'Poppins', 'Comfortaa'], body: ['Lato', 'Inter', 'Raleway'] },
}

// ---------------------------------------------------------------------------
// Style parameters
// ---------------------------------------------------------------------------

interface StyleParams {
  headingSize: [number, number] // min, max
  subSize: [number, number]
  ctaSize: [number, number]
  headingBold: boolean
  textEffect: TextEffect
  decorCount: [number, number]
  stickerChance: number // 0-1
  shapeOpacity: number
  headingLetterSpacing: number
}

const STYLE_PARAMS: Record<MagicStyle, StyleParams> = {
  minimal: {
    headingSize: [32, 40], subSize: [16, 20], ctaSize: [14, 16],
    headingBold: false, textEffect: 'none', decorCount: [1, 2],
    stickerChance: 0.3, shapeOpacity: 0.15, headingLetterSpacing: 2,
  },
  bold: {
    headingSize: [44, 56], subSize: [20, 26], ctaSize: [16, 20],
    headingBold: true, textEffect: 'none', decorCount: [3, 5],
    stickerChance: 0.7, shapeOpacity: 0.35, headingLetterSpacing: 1,
  },
  elegant: {
    headingSize: [36, 46], subSize: [18, 22], ctaSize: [14, 18],
    headingBold: false, textEffect: 'none', decorCount: [2, 4],
    stickerChance: 0.2, shapeOpacity: 0.2, headingLetterSpacing: 4,
  },
  neon: {
    headingSize: [40, 52], subSize: [18, 24], ctaSize: [16, 18],
    headingBold: true, textEffect: 'neon', decorCount: [2, 4],
    stickerChance: 0.5, shapeOpacity: 0.25, headingLetterSpacing: 3,
  },
  clean: {
    headingSize: [34, 44], subSize: [16, 22], ctaSize: [14, 16],
    headingBold: true, textEffect: 'none', decorCount: [1, 3],
    stickerChance: 0.4, shapeOpacity: 0.1, headingLetterSpacing: 1,
  },
  dark: {
    headingSize: [38, 50], subSize: [18, 24], ctaSize: [14, 18],
    headingBold: true, textEffect: 'shadow-depth', decorCount: [2, 4],
    stickerChance: 0.5, shapeOpacity: 0.3, headingLetterSpacing: 2,
  },
  retro: {
    headingSize: [34, 44], subSize: [16, 22], ctaSize: [14, 16],
    headingBold: false, textEffect: 'none', decorCount: [2, 4],
    stickerChance: 0.3, shapeOpacity: 0.2, headingLetterSpacing: 3,
  },
  gradient: {
    headingSize: [40, 52], subSize: [18, 24], ctaSize: [14, 18],
    headingBold: true, textEffect: 'none', decorCount: [2, 4],
    stickerChance: 0.5, shapeOpacity: 0.2, headingLetterSpacing: 1,
  },
  corporate: {
    headingSize: [32, 42], subSize: [16, 20], ctaSize: [14, 16],
    headingBold: true, textEffect: 'none', decorCount: [1, 3],
    stickerChance: 0.2, shapeOpacity: 0.1, headingLetterSpacing: 2,
  },
  playful: {
    headingSize: [38, 50], subSize: [18, 24], ctaSize: [16, 20],
    headingBold: true, textEffect: 'none', decorCount: [3, 5],
    stickerChance: 0.8, shapeOpacity: 0.3, headingLetterSpacing: 0,
  },
  brutalist: {
    headingSize: [50, 64], subSize: [20, 28], ctaSize: [16, 20],
    headingBold: true, textEffect: 'none', decorCount: [1, 2],
    stickerChance: 0.2, shapeOpacity: 0.5, headingLetterSpacing: 0,
  },
  soft: {
    headingSize: [30, 40], subSize: [15, 20], ctaSize: [12, 15],
    headingBold: false, textEffect: 'none', decorCount: [2, 3],
    stickerChance: 0.4, shapeOpacity: 0.12, headingLetterSpacing: 1,
  },
}

// ---------------------------------------------------------------------------
// Core generator
// ---------------------------------------------------------------------------

export function generateMagicPost(config: MagicBrushConfig): MagicResult {
  const { theme, style, format, prompt, brand } = config

  const fmt = FORMATS[format]
  const canvasW = CANVAS_BASE_SIZE
  const canvasH = CANVAS_BASE_SIZE * (fmt.h / fmt.w)

  // Resolve palette ----------------------------------------------------------
  const palette = resolvePalette(theme, style, brand)
  const sp = STYLE_PARAMS[style]

  // Resolve fonts ------------------------------------------------------------
  const headingFont = brand?.fonts[0] ?? pick(STYLE_FONTS[style].heading)
  const bodyFont = brand?.fonts[1] ?? brand?.fonts[0] ?? pick(STYLE_FONTS[style].body)

  // Background ---------------------------------------------------------------
  const background = generateBackground(style, palette)

  // Elements -----------------------------------------------------------------
  const elements: CanvasElementWithoutId[] = []

  // Parse prompt into heading / sub if provided
  const promptLines = prompt ? splitPrompt(prompt) : null

  // -- Decorative shapes (behind text) ----------------------------------------
  const decorCount = randInt(sp.decorCount[0], sp.decorCount[1])
  for (let i = 0; i < decorCount; i++) {
    const shape = generateDecorativeShape(style, palette, canvasW, canvasH, i, decorCount)
    if (shape) elements.push(shape)
  }

  // -- Top banner for promotional themes ----------------------------------------
  const bannerThemes: MagicTheme[] = ['promo', 'event', 'announcement', 'launch']
  if (bannerThemes.includes(theme) && style !== 'minimal' && style !== 'elegant') {
    elements.push(makeShape({
      shape: 'rect',
      x: 0,
      y: 0,
      width: canvasW,
      height: randInt(50, 80),
      color: pick(palette.accent),
      opacity: style === 'neon' ? 0.15 : 0.85,
      borderColor: '',
      borderWidth: 0,
    }))
  }

  // -- Side accent stripe -------------------------------------------------------
  if (Math.random() > 0.6 && style !== 'minimal') {
    const stripeW = randInt(4, 12)
    const side = Math.random() > 0.5 ? 0 : canvasW - stripeW
    elements.push(makeShape({
      shape: 'rect',
      x: side,
      y: 0,
      width: stripeW,
      height: canvasH,
      color: pick(palette.accent),
      opacity: style === 'neon' ? 0.2 : 0.5,
      borderColor: '',
      borderWidth: 0,
    }))
  }

  // -- Main heading -----------------------------------------------------------
  const headingSize = randInt(sp.headingSize[0], sp.headingSize[1])
  const headingText = promptLines?.heading ?? pick(THEME_HEADINGS[theme])
  const headingY = computeHeadingY(canvasH, style, !!promptLines?.sub)

  elements.push(makeText({
    text: headingText,
    x: jitter(canvasW * 0.1, 8),
    y: headingY,
    width: Math.round(canvasW * 0.8),
    height: Math.round(headingSize * 2.2),
    fontSize: headingSize,
    fontFamily: headingFont,
    color: palette.text,
    bold: sp.headingBold,
    align: 'center',
    letterSpacing: sp.headingLetterSpacing,
    lineHeight: 1.2,
    textEffect: sp.textEffect,
    shadow: style === 'dark' || style === 'bold',
  }))

  // -- Subtitle / body --------------------------------------------------------
  const subText = promptLines?.sub ?? pick(THEME_SUBTEXTS[theme])
  const subSize = randInt(sp.subSize[0], sp.subSize[1])
  const subY = headingY + headingSize * 2.2 + jitter(16, 6)

  elements.push(makeText({
    text: subText,
    x: jitter(canvasW * 0.1, 8),
    y: Math.min(subY, canvasH - 100),
    width: Math.round(canvasW * 0.8),
    height: Math.round(subSize * 3),
    fontSize: subSize,
    fontFamily: bodyFont,
    color: palette.textSecondary,
    bold: false,
    italic: style === 'elegant',
    align: 'center',
    letterSpacing: 0,
    lineHeight: 1.5,
    textEffect: 'none',
    shadow: false,
  }))

  // -- Bottom decorative separator -----------------------------------------------
  if (Math.random() > 0.4) {
    const sepY = canvasH - jitter(120, 15)
    const sepStyle = pick(['line', 'dots', 'diamond'] as const)
    if (sepStyle === 'line') {
      elements.push(makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.15), y: sepY,
        width: Math.round(canvasW * 0.7), height: 1,
        color: palette.textSecondary,
        opacity: 0.3,
        borderColor: '', borderWidth: 0,
      }))
    } else if (sepStyle === 'dots') {
      for (let d = 0; d < 3; d++) {
        elements.push(makeShape({
          shape: 'circle',
          x: Math.round(canvasW * 0.42 + d * 16), y: sepY,
          width: 4, height: 4,
          color: palette.textSecondary,
          opacity: 0.4,
          borderColor: '', borderWidth: 0,
        }))
      }
    } else {
      elements.push(makeShape({
        shape: 'diamond',
        x: Math.round(canvasW * 0.5 - 6), y: sepY - 6,
        width: 12, height: 12,
        color: palette.textSecondary,
        opacity: 0.3,
        borderColor: '', borderWidth: 0,
      }))
    }
  }

  // -- CTA (for certain themes) -----------------------------------------------
  const ctaThemes: MagicTheme[] = ['promo', 'launch', 'event']
  if (ctaThemes.includes(theme)) {
    const ctaTexts = THEME_CTAS[theme] ?? ['Saiba mais']
    const ctaSize = randInt(sp.ctaSize[0], sp.ctaSize[1])
    const ctaY = canvasH - jitter(80, 15)

    // Optional CTA background shape
    if (Math.random() > 0.4) {
      elements.push(makeShape({
        shape: pick(['rect', 'roundedRect'] as const),
        x: Math.round(canvasW * 0.2),
        y: ctaY - 8,
        width: Math.round(canvasW * 0.6),
        height: ctaSize + 24,
        color: palette.accent[0],
        opacity: 0.9,
        borderColor: '',
        borderWidth: 0,
        cornerRadius: style === 'bold' ? 0 : 20,
      }))
    }

    elements.push(makeText({
      text: pick(ctaTexts),
      x: Math.round(canvasW * 0.2),
      y: ctaY,
      width: Math.round(canvasW * 0.6),
      height: ctaSize + 16,
      fontSize: ctaSize,
      fontFamily: bodyFont,
      color: style === 'clean' ? palette.primary[0] : '#ffffff',
      bold: true,
      underline: Math.random() > 0.5,
      align: 'center',
      letterSpacing: 1,
      lineHeight: 1.4,
      textEffect: 'none',
      shadow: false,
    }))
  }

  // -- Accent geometric shape ---------------------------------------------------
  if (Math.random() < sp.stickerChance) {
    const shapeType = pick(['circle', 'diamond', 'hexagon', 'star', 'triangle'] as const)
    const shapeSize = randInt(30, 60)
    const positions = [
      { x: jitter(canvasW - 80, 20), y: jitter(20, 15) },
      { x: jitter(20, 15), y: jitter(20, 15) },
      { x: jitter(canvasW * 0.5 - 30, 20), y: jitter(canvasH - 90, 15) },
      { x: jitter(canvasW - 80, 15), y: jitter(canvasH - 90, 15) },
    ]
    const pos = pick(positions)

    elements.push(makeShape({
      shape: shapeType,
      x: Math.max(5, Math.min(pos.x, canvasW - shapeSize)),
      y: Math.max(5, Math.min(pos.y, canvasH - shapeSize)),
      width: shapeSize,
      height: shapeSize,
      color: pick(palette.accent),
      opacity: sp.shapeOpacity + 0.15,
      borderColor: palette.text,
      borderWidth: Math.random() > 0.5 ? 1 : 0,
    }))
  }

  // -- Second accent shape for bold/neon styles --------------------------------
  if ((style === 'bold' || style === 'neon') && Math.random() > 0.5) {
    const sz = randInt(20, 40)
    elements.push(makeShape({
      shape: pick(['circle', 'diamond', 'hexagon'] as const),
      x: jitter(20, 15),
      y: jitter(canvasH * 0.4, 30),
      width: sz,
      height: sz,
      color: pick(palette.accent),
      opacity: sp.shapeOpacity + 0.1,
      borderColor: '',
      borderWidth: 0,
    }))
  }

  // Label --------------------------------------------------------------------
  const label = buildLabel(theme, style, format)

  return { background, elements, label }
}

// ---------------------------------------------------------------------------
// Palette resolution
// ---------------------------------------------------------------------------

function resolvePalette(theme: MagicTheme, style: MagicStyle, brand?: BrandPreset): Palette {
  if (brand && brand.colors.length >= 2) {
    return {
      primary: [brand.colors[0], brand.colors[1]],
      accent: brand.colors.length >= 3
        ? [brand.colors[2], brand.colors[1]]
        : [brand.colors[1], brand.colors[0]],
      text: isLight(brand.colors[0]) ? '#1a1a2e' : '#ffffff',
      textSecondary: isLight(brand.colors[0]) ? '#4a4a6a' : '#d0d0e0',
    }
  }

  const palette = pick(THEME_PALETTES[theme])

  // Style overrides
  if (style === 'dark') {
    return { ...palette, text: '#ffffff', textSecondary: '#b0b0c0' }
  }
  if (style === 'clean') {
    return { ...palette, text: '#1a1a2e', textSecondary: '#4a4a6a' }
  }
  if (style === 'elegant') {
    return {
      ...palette,
      text: '#f0d9b5',
      textSecondary: '#d4b896',
      accent: ['#c9a96e', '#f0d9b5'],
    }
  }
  if (style === 'neon') {
    return {
      ...palette,
      primary: ['#0a0a1a', '#1a0a2e'],
      text: pick(['#00ff88', '#00e5ff', '#ff00e5', '#ffff00']),
      textSecondary: '#a0a0c0',
    }
  }
  if (style === 'retro') {
    return {
      ...palette,
      text: palette.text,
      textSecondary: palette.textSecondary,
    }
  }
  if (style === 'gradient') {
    return { ...palette, text: '#ffffff', textSecondary: 'rgba(255,255,255,0.85)' }
  }
  if (style === 'corporate') {
    return { ...palette, text: '#ffffff', textSecondary: '#bee3f8' }
  }
  if (style === 'playful') {
    return { ...palette }
  }
  if (style === 'brutalist') {
    return {
      ...palette,
      primary: ['#000000', '#111111'],
      text: '#ffffff',
      textSecondary: '#cccccc',
    }
  }
  if (style === 'soft') {
    return {
      ...palette,
      text: isLight(palette.primary[0]) ? '#3a3a5c' : '#ffffff',
      textSecondary: isLight(palette.primary[0]) ? '#6a6a9c' : '#d0d0e8',
    }
  }

  return palette
}

/** Simple perceived-brightness check */
function isLight(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 150
}

// ---------------------------------------------------------------------------
// Background generation
// ---------------------------------------------------------------------------

function generateBackground(style: MagicStyle, palette: Palette): Background {
  if (style === 'dark') {
    // Pick between solid dark or dark gradient
    if (Math.random() > 0.5) {
      return { type: 'solid', value: pick(['#0a0a0a', '#1a1a2e', '#121212', '#1e1e2e', '#0d0d0d']) }
    }
    const darkGradient = pick(GRADIENTS.filter(g => {
      const avg = averageBrightness(g.colors[0], g.colors[1])
      return avg < 80
    })) ?? GRADIENTS.find(g => g.id === 'g17')!
    return { type: 'gradient', value: darkGradient }
  }

  if (style === 'clean') {
    if (Math.random() > 0.4) {
      return { type: 'solid', value: pick(['#ffffff', '#f8f9fa', '#f5f5f5', '#fafafa', '#f0f0f0']) }
    }
    const lightGradient = pick(GRADIENTS.filter(g => {
      const avg = averageBrightness(g.colors[0], g.colors[1])
      return avg > 200
    })) ?? GRADIENTS.find(g => g.id === 'g12')!
    return { type: 'gradient', value: lightGradient }
  }

  if (style === 'neon') {
    const neonGrad: GradientPreset = {
      id: 'magic-neon',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Neon',
      angle: randInt(120, 200),
    }
    return { type: 'gradient', value: neonGrad }
  }

  if (style === 'retro') {
    if (Math.random() > 0.4) {
      return { type: 'solid', value: pick(['#F5E6D3', '#E8C99A', '#F2D9BB', '#FDF0E0', '#EDD5B3']) }
    }
    const retroGrad: GradientPreset = {
      id: 'magic-retro',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Retro',
      angle: pick([135, 150, 45]),
    }
    return { type: 'gradient', value: retroGrad }
  }

  if (style === 'gradient') {
    const gradGrad: GradientPreset = {
      id: 'magic-gradient',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Gradient',
      angle: randInt(0, 360),
    }
    return { type: 'gradient', value: gradGrad }
  }

  if (style === 'corporate') {
    if (Math.random() > 0.5) {
      return { type: 'solid', value: pick(['#1a365d', '#2a4365', '#1A202C', '#2C3E50']) }
    }
    const corpGrad: GradientPreset = {
      id: 'magic-corporate',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Corporate',
      angle: 135,
    }
    return { type: 'gradient', value: corpGrad }
  }

  if (style === 'brutalist') {
    return { type: 'solid', value: pick(['#000000', '#111111', '#ffffff', '#f5f5f5']) }
  }

  if (style === 'soft') {
    if (Math.random() > 0.3) {
      return { type: 'solid', value: pick(['#fce4ec', '#f3e5f5', '#e8eaf6', '#e0f2f1', '#fff3e0']) }
    }
    const softGrad: GradientPreset = {
      id: 'magic-soft',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Soft',
      angle: pick([135, 180, 90]),
    }
    return { type: 'gradient', value: softGrad }
  }

  if (style === 'playful') {
    const playGrad: GradientPreset = {
      id: 'magic-playful',
      colors: [palette.primary[0], palette.primary[1]],
      label: 'Magic Playful',
      angle: randInt(45, 180),
    }
    return { type: 'gradient', value: playGrad }
  }

  // Try to find a matching GRADIENT preset
  const matchingGrad = GRADIENTS.find(g =>
    g.colors[0] === palette.primary[0] || g.colors[1] === palette.primary[1]
  )

  if (matchingGrad && Math.random() > 0.3) {
    return { type: 'gradient', value: matchingGrad }
  }

  // Custom gradient from palette
  const customGrad: GradientPreset = {
    id: 'magic-custom',
    colors: [palette.primary[0], palette.primary[1]],
    label: 'Magic Custom',
    angle: pick([135, 150, 180, 45, 90]),
  }
  return { type: 'gradient', value: customGrad }
}

function averageBrightness(hex1: string, hex2: string): number {
  const b1 = hexBrightness(hex1)
  const b2 = hexBrightness(hex2)
  return (b1 + b2) / 2
}

function hexBrightness(hex: string): number {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000
}

// ---------------------------------------------------------------------------
// Decorative shape generation
// ---------------------------------------------------------------------------

function generateDecorativeShape(
  style: MagicStyle,
  palette: Palette,
  canvasW: number,
  canvasH: number,
  index: number,
  _total: number,
): CanvasElementWithoutId | null {
  const sp = STYLE_PARAMS[style]
  const accentColor = pick(palette.accent)

  // Layout composition patterns per style
  if (style === 'minimal') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      // Thin horizontal divider
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.2),
        y: jitter(canvasH * 0.48, 10),
        width: Math.round(canvasW * 0.6),
        height: 1,
        color: palette.textSecondary,
        opacity: 0.3,
        borderColor: '', borderWidth: 0,
      }),
      // Corner accent dot top-left
      () => makeShape({
        shape: 'circle',
        x: jitter(30, 5), y: jitter(30, 5),
        width: 6, height: 6,
        color: accentColor,
        opacity: 0.25,
        borderColor: '', borderWidth: 0,
      }),
      // Corner accent dot bottom-right
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW - 36, 5), y: jitter(canvasH - 36, 5),
        width: 6, height: 6,
        color: accentColor,
        opacity: 0.25,
        borderColor: '', borderWidth: 0,
      }),
      // Vertical line accent
      () => makeShape({
        shape: 'rect',
        x: jitter(canvasW * 0.08, 5), y: Math.round(canvasH * 0.3),
        width: 1, height: Math.round(canvasH * 0.4),
        color: palette.textSecondary,
        opacity: 0.15,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'bold') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      // Large background circle
      () => makeShape({
        shape: 'circle',
        x: jitter(-60, 30), y: jitter(-60, 30),
        width: randInt(180, 280), height: randInt(180, 280),
        color: accentColor,
        opacity: sp.shapeOpacity,
        borderColor: '', borderWidth: 0,
      }),
      // Bottom-right accent block
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.65), y: Math.round(canvasH * 0.75),
        width: Math.round(canvasW * 0.4), height: Math.round(canvasH * 0.3),
        color: palette.accent[1] || accentColor,
        opacity: sp.shapeOpacity * 0.8,
        borderColor: '', borderWidth: 0,
      }),
      // Top accent bar
      () => makeShape({
        shape: 'rect',
        x: 0, y: 0,
        width: canvasW, height: randInt(6, 14),
        color: accentColor,
        opacity: 0.8,
        borderColor: '', borderWidth: 0,
      }),
      // Mid-left hexagon
      () => makeShape({
        shape: 'hexagon',
        x: jitter(canvasW * 0.05, 15), y: jitter(canvasH * 0.5, 30),
        width: randInt(50, 90), height: randInt(50, 90),
        color: accentColor,
        opacity: sp.shapeOpacity * 0.6,
        borderColor: '', borderWidth: 0,
      }),
      // Small diamond cluster
      () => makeShape({
        shape: 'diamond',
        x: jitter(canvasW * 0.8, 20), y: jitter(canvasH * 0.15, 20),
        width: randInt(20, 35), height: randInt(20, 35),
        color: palette.text,
        opacity: 0.15,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'elegant') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      // Thin border frame
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.06), y: Math.round(canvasH * 0.06),
        width: Math.round(canvasW * 0.88), height: Math.round(canvasH * 0.88),
        color: 'transparent',
        opacity: 1,
        borderColor: palette.accent[0], borderWidth: 1,
      }),
      // Center diamond accent
      () => makeShape({
        shape: 'diamond',
        x: Math.round(canvasW * 0.5 - 8), y: jitter(canvasH * 0.47, 8),
        width: 16, height: 16,
        color: palette.accent[0],
        opacity: 0.5,
        borderColor: '', borderWidth: 0,
      }),
      // Top decorative line
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.3), y: Math.round(canvasH * 0.12),
        width: Math.round(canvasW * 0.4), height: 1,
        color: palette.accent[0],
        opacity: 0.35,
        borderColor: '', borderWidth: 0,
      }),
      // Corner flourish circle
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.85, 10), y: jitter(canvasH * 0.85, 10),
        width: 30, height: 30,
        color: 'transparent',
        opacity: 1,
        borderColor: palette.accent[0], borderWidth: 1,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'neon') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      // Large glowing circle
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.65, 30), y: jitter(canvasH * 0.05, 20),
        width: randInt(80, 160), height: randInt(80, 160),
        color: palette.text,
        opacity: 0.08,
        borderColor: palette.text, borderWidth: 2,
      }),
      // Small hexagon
      () => makeShape({
        shape: 'hexagon',
        x: jitter(canvasW * 0.05, 20), y: jitter(canvasH * 0.7, 30),
        width: randInt(40, 70), height: randInt(40, 70),
        color: palette.text,
        opacity: 0.06,
        borderColor: palette.text, borderWidth: 1,
      }),
      // Horizontal glow bar
      () => makeShape({
        shape: 'rect',
        x: 0, y: jitter(canvasH * 0.85, 15),
        width: canvasW, height: 2,
        color: palette.text,
        opacity: 0.3,
        borderColor: '', borderWidth: 0,
      }),
      // Floating diamond
      () => makeShape({
        shape: 'diamond',
        x: jitter(canvasW * 0.85, 15), y: jitter(canvasH * 0.4, 25),
        width: randInt(18, 30), height: randInt(18, 30),
        color: palette.text,
        opacity: 0.15,
        borderColor: palette.text, borderWidth: 1,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'dark') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      // Large subtle circle
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.6, 40), y: jitter(-canvasH * 0.1, 30),
        width: randInt(160, 280), height: randInt(160, 280),
        color: accentColor,
        opacity: sp.shapeOpacity * 0.7,
        borderColor: '', borderWidth: 0,
      }),
      // Bottom accent bar
      () => makeShape({
        shape: 'rect',
        x: 0, y: canvasH - randInt(4, 8),
        width: canvasW, height: randInt(4, 8),
        color: accentColor,
        opacity: 0.6,
        borderColor: '', borderWidth: 0,
      }),
      // Corner triangle
      () => makeShape({
        shape: 'triangle',
        x: jitter(-20, 10), y: jitter(canvasH * 0.7, 20),
        width: randInt(80, 140), height: randInt(80, 140),
        color: accentColor,
        opacity: sp.shapeOpacity * 0.5,
        borderColor: '', borderWidth: 0,
      }),
      // Small accent hexagon
      () => makeShape({
        shape: 'hexagon',
        x: jitter(canvasW * 0.8, 20), y: jitter(canvasH * 0.15, 15),
        width: randInt(30, 50), height: randInt(30, 50),
        color: accentColor,
        opacity: sp.shapeOpacity * 0.8,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'retro') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.1), y: Math.round(canvasH * 0.1),
        width: Math.round(canvasW * 0.8), height: Math.round(canvasH * 0.8),
        color: 'transparent',
        opacity: 1,
        borderColor: accentColor, borderWidth: 2,
      }),
      () => makeShape({
        shape: 'diamond',
        x: Math.round(canvasW * 0.5 - 10), y: jitter(canvasH * 0.45, 10),
        width: 20, height: 20,
        color: accentColor,
        opacity: 0.4,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.2), y: Math.round(canvasH * 0.48),
        width: Math.round(canvasW * 0.6), height: 2,
        color: accentColor,
        opacity: 0.35,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'gradient') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.7, 30), y: jitter(-40, 20),
        width: randInt(150, 240), height: randInt(150, 240),
        color: accentColor,
        opacity: 0.15,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'circle',
        x: jitter(-40, 20), y: jitter(canvasH * 0.6, 30),
        width: randInt(100, 180), height: randInt(100, 180),
        color: palette.text,
        opacity: 0.1,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'corporate') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      () => makeShape({
        shape: 'rect',
        x: 0, y: 0,
        width: canvasW, height: randInt(6, 10),
        color: accentColor,
        opacity: 0.9,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'rect',
        x: 0, y: canvasH - randInt(6, 10),
        width: canvasW, height: randInt(6, 10),
        color: accentColor,
        opacity: 0.9,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.1), y: Math.round(canvasH * 0.48),
        width: Math.round(canvasW * 0.8), height: 1,
        color: accentColor,
        opacity: 0.3,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'playful') {
    const shapes = ['circle', 'star', 'hexagon', 'diamond'] as const
    const sz = randInt(20, 50)
    return makeShape({
      shape: pick(shapes),
      x: jitter(canvasW * (index % 2 === 0 ? 0.1 : 0.8), 20),
      y: jitter(canvasH * (index % 2 === 0 ? 0.1 : 0.8), 20),
      width: sz, height: sz,
      color: accentColor,
      opacity: 0.4,
      borderColor: '', borderWidth: 0,
    })
  }

  if (style === 'brutalist') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      () => makeShape({
        shape: 'rect',
        x: 0, y: 0,
        width: canvasW, height: randInt(8, 16),
        color: accentColor,
        opacity: 1,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'rect',
        x: 0, y: canvasH - randInt(8, 16),
        width: canvasW, height: randInt(8, 16),
        color: accentColor,
        opacity: 1,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  if (style === 'soft') {
    const patterns: (() => CanvasElementWithoutId)[] = [
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.8, 15), y: jitter(canvasH * 0.1, 15),
        width: randInt(40, 70), height: randInt(40, 70),
        color: accentColor,
        opacity: 0.15,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'circle',
        x: jitter(canvasW * 0.1, 15), y: jitter(canvasH * 0.8, 15),
        width: randInt(30, 50), height: randInt(30, 50),
        color: accentColor,
        opacity: 0.12,
        borderColor: '', borderWidth: 0,
      }),
      () => makeShape({
        shape: 'rect',
        x: Math.round(canvasW * 0.25), y: jitter(canvasH * 0.48, 8),
        width: Math.round(canvasW * 0.5), height: 1,
        color: accentColor,
        opacity: 0.2,
        borderColor: '', borderWidth: 0,
      }),
    ]
    return patterns[index % patterns.length]()
  }

  // clean style
  const patterns: (() => CanvasElementWithoutId)[] = [
    // Subtle top accent line
    () => makeShape({
      shape: 'rect',
      x: Math.round(canvasW * 0.3), y: jitter(canvasH * 0.47, 10),
      width: Math.round(canvasW * 0.4), height: 2,
      color: accentColor,
      opacity: 0.4,
      borderColor: '', borderWidth: 0,
    }),
    // Small accent circle
    () => makeShape({
      shape: 'circle',
      x: jitter(canvasW * 0.82, 15), y: jitter(canvasH * 0.12, 15),
      width: randInt(16, 30), height: randInt(16, 30),
      color: accentColor,
      opacity: 0.12,
      borderColor: '', borderWidth: 0,
    }),
    // Side stripe
    () => makeShape({
      shape: 'rect',
      x: 0, y: 0,
      width: 4, height: canvasH,
      color: accentColor,
      opacity: 0.3,
      borderColor: '', borderWidth: 0,
    }),
  ]
  return patterns[index % patterns.length]()
}

// ---------------------------------------------------------------------------
// Prompt parsing
// ---------------------------------------------------------------------------

function splitPrompt(prompt: string): { heading: string; sub?: string } {
  // Try splitting on newline, pipe, or dash-dash
  const separators = ['\n', ' | ', ' - ', ' / ']
  for (const sep of separators) {
    const idx = prompt.indexOf(sep)
    if (idx > 0 && idx < prompt.length - 1) {
      return {
        heading: prompt.substring(0, idx).trim(),
        sub: prompt.substring(idx + sep.length).trim(),
      }
    }
  }

  // If the prompt is long, split roughly in half at a word boundary
  if (prompt.length > 40) {
    const mid = Math.floor(prompt.length / 2)
    const spaceIdx = prompt.indexOf(' ', mid)
    if (spaceIdx > 0) {
      return {
        heading: prompt.substring(0, spaceIdx).trim(),
        sub: prompt.substring(spaceIdx + 1).trim(),
      }
    }
  }

  return { heading: prompt.trim() }
}

// ---------------------------------------------------------------------------
// Positioning helpers
// ---------------------------------------------------------------------------

function computeHeadingY(canvasH: number, style: MagicStyle, hasSub: boolean): number {
  // Place heading in upper third or center depending on style and content
  const zones = {
    minimal: canvasH * 0.35,
    bold: canvasH * 0.22,
    elegant: canvasH * 0.28,
    neon: canvasH * 0.25,
    clean: canvasH * 0.30,
    dark: canvasH * 0.25,
    retro: canvasH * 0.30,
    gradient: canvasH * 0.22,
    corporate: canvasH * 0.28,
    playful: canvasH * 0.20,
    brutalist: canvasH * 0.15,
    soft: canvasH * 0.32,
  }
  const base = zones[style]
  const offset = hasSub ? -canvasH * 0.05 : 0
  return Math.round(jitter(base + offset, 12))
}

// ---------------------------------------------------------------------------
// Element factory helpers
// ---------------------------------------------------------------------------

interface TextOpts {
  text: string
  x: number
  y: number
  width: number
  height: number
  fontSize: number
  fontFamily: string
  color: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  align?: 'left' | 'center' | 'right'
  letterSpacing?: number
  lineHeight?: number
  textEffect?: TextEffect
  shadow?: boolean
}

function makeText(opts: TextOpts): CanvasElementWithoutId {
  return {
    type: 'text' as const,
    x: Math.round(opts.x),
    y: Math.round(opts.y),
    width: Math.round(opts.width),
    height: Math.round(opts.height),
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,
    text: opts.text,
    fontSize: opts.fontSize,
    fontFamily: opts.fontFamily,
    color: opts.color,
    bold: opts.bold ?? false,
    italic: opts.italic ?? false,
    underline: opts.underline ?? false,
    align: opts.align ?? 'center',
    shadow: opts.shadow ?? false,
    letterSpacing: opts.letterSpacing ?? 0,
    lineHeight: opts.lineHeight ?? 1.4,
    strokeColor: '',
    strokeWidth: 0,
    textEffect: opts.textEffect ?? 'none',
  }
}

interface ShapeOpts {
  shape: ShapeType
  x: number
  y: number
  width: number
  height: number
  color: string
  opacity: number
  borderColor: string
  borderWidth: number
  cornerRadius?: number
}

function makeShape(opts: ShapeOpts): CanvasElementWithoutId {
  return {
    type: 'shape' as const,
    x: Math.round(opts.x),
    y: Math.round(opts.y),
    width: Math.round(opts.width),
    height: Math.round(opts.height),
    rotation: 0,
    opacity: opts.opacity,
    locked: false,
    visible: true,
    shape: opts.shape,
    color: opts.color,
    borderColor: opts.borderColor,
    borderWidth: opts.borderWidth,
    cornerRadius: opts.cornerRadius,
  }
}

// ---------------------------------------------------------------------------
// Label builder
// ---------------------------------------------------------------------------

function buildLabel(theme: MagicTheme, style: MagicStyle, format: FormatKey): string {
  const themeLabels: Record<MagicTheme, string> = {
    promo: 'Promocional',
    motivational: 'Motivacional',
    educational: 'Educativo',
    launch: 'Lancamento',
    testimonial: 'Depoimento',
    event: 'Evento',
    branding: 'Branding',
    engagement: 'Engajamento',
    tips: 'Dicas',
    announcement: 'Comunicado',
    retro: 'Retro',
    gradient_art: 'Colorido',
    corporate: 'Corporativo',
    luxury: 'Luxo',
    festive: 'Festivo',
    holiday: 'Datas Especiais',
    food: 'Gastronomia',
    beauty: 'Beleza',
    fitness: 'Fitness',
    real_estate: 'Imoveis',
  }
  const styleLabels: Record<MagicStyle, string> = {
    minimal: 'Minimalista',
    bold: 'Destaque',
    elegant: 'Elegante',
    neon: 'Neon',
    clean: 'Limpo',
    dark: 'Escuro',
    retro: 'Retro',
    gradient: 'Gradiente',
    corporate: 'Corporativo',
    playful: 'Ludico',
    brutalist: 'Brutalista',
    soft: 'Suave',
  }
  const formatLabel = FORMATS[format].desc

  return `${themeLabels[theme]} ${styleLabels[style]} - ${formatLabel}`
}
