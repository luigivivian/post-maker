import type { Format, FormatKey, GradientPreset, FontPreset, PatternPreset, TextEffect } from '@/types/editor'

export const CANVAS_BASE_SIZE = 500

export const FORMATS: Record<FormatKey, Format> = {
  square: { w: 1, h: 1, label: '1:1', desc: 'Feed' },
  portrait: { w: 4, h: 5, label: '4:5', desc: 'Portrait' },
  story: { w: 9, h: 16, label: '9:16', desc: 'Stories' },
  landscape: { w: 16, h: 9, label: '16:9', desc: 'Paisagem' },
  pinterest: { w: 2, h: 3, label: '2:3', desc: 'Pinterest' },
}

export const GRADIENTS: GradientPreset[] = [
  // Existing
  { id: 'g1', colors: ['#667eea', '#764ba2'], label: 'Purple Dream' },
  { id: 'g2', colors: ['#f093fb', '#f5576c'], label: 'Pink Candy' },
  { id: 'g3', colors: ['#4facfe', '#00f2fe'], label: 'Ocean Blue' },
  { id: 'g4', colors: ['#43e97b', '#38f9d7'], label: 'Mint Fresh' },
  { id: 'g5', colors: ['#fa709a', '#fee140'], label: 'Sunset' },
  { id: 'g6', colors: ['#a18cd1', '#fbc2eb'], label: 'Soft Lavender' },
  { id: 'g7', colors: ['#ffecd2', '#fcb69f'], label: 'Peach' },
  { id: 'g8', colors: ['#2d3436', '#636e72'], label: 'Charcoal' },
  { id: 'g9', colors: ['#fd746c', '#ff9068'], label: 'Coral' },
  { id: 'g10', colors: ['#0f0c29', '#302b63'], label: 'Midnight' },
  { id: 'g11', colors: ['#e0c3fc', '#8ec5fc'], label: 'Cotton Candy' },
  { id: 'g12', colors: ['#f7f7f7', '#e0e0e0'], label: 'White Smoke' },
  { id: 'g13', colors: ['#ff6b6b', '#ee5a24'], label: 'Hot Red' },
  { id: 'g14', colors: ['#6c5ce7', '#a29bfe'], label: 'Indigo' },
  { id: 'g15', colors: ['#00b894', '#00cec9'], label: 'Turquoise' },
  { id: 'g16', colors: ['#fdcb6e', '#e17055'], label: 'Amber' },
  { id: 'g17', colors: ['#2d3436', '#000000'], label: 'Dark Night' },
  { id: 'g18', colors: ['#dfe6e9', '#b2bec3'], label: 'Silver' },
  // Warm tones
  { id: 'g19', colors: ['#f12711', '#f5af19'], label: 'Fogo' },
  { id: 'g20', colors: ['#ee9ca7', '#ffdde1'], label: 'Rosa Suave' },
  { id: 'g21', colors: ['#fc5c7d', '#6a82fb'], label: 'Dual Tone' },
  { id: 'g22', colors: ['#f7971e', '#ffd200'], label: 'Dourado' },
  { id: 'g23', colors: ['#c94b4b', '#4b134f'], label: 'Vinho' },
  { id: 'g24', colors: ['#ff9966', '#ff5e62'], label: 'Tangerina' },
  // Cool tones
  { id: 'g25', colors: ['#2193b0', '#6dd5ed'], label: 'Ceu Azul' },
  { id: 'g26', colors: ['#0052d4', '#6fb1fc'], label: 'Royal Blue' },
  { id: 'g27', colors: ['#11998e', '#38ef7d'], label: 'Esmeralda' },
  { id: 'g28', colors: ['#373b44', '#4286f4'], label: 'Steel Blue' },
  { id: 'g29', colors: ['#00c6ff', '#0072ff'], label: 'Eletrico' },
  { id: 'g30', colors: ['#1a2980', '#26d0ce'], label: 'Deep Sea' },
  // Pastel
  { id: 'g31', colors: ['#fbc2eb', '#a6c1ee'], label: 'Pastel Dream' },
  { id: 'g32', colors: ['#d4fc79', '#96e6a1'], label: 'Limao' },
  { id: 'g33', colors: ['#ffeaa7', '#dfe6e9'], label: 'Creme' },
  { id: 'g34', colors: ['#a8edea', '#fed6e3'], label: 'Aquarela' },
  // Dark/Moody
  { id: 'g35', colors: ['#200122', '#6f0000'], label: 'Noturno' },
  { id: 'g36', colors: ['#0f2027', '#2c5364'], label: 'Dark Teal' },
  { id: 'g37', colors: ['#141e30', '#243b55'], label: 'Navy' },
  { id: 'g38', colors: ['#000000', '#434343'], label: 'Black Fade' },
  // Vibrant
  { id: 'g39', colors: ['#8e2de2', '#4a00e0'], label: 'Neon Purple' },
  { id: 'g40', colors: ['#00f260', '#0575e6'], label: 'Matrix' },
  { id: 'g41', colors: ['#f953c6', '#b91d73'], label: 'Magenta' },
  { id: 'g42', colors: ['#833ab4', '#fd1d1d'], label: 'Instagram' },
  { id: 'g43', colors: ['#ff0084', '#33001b'], label: 'Neon Rose' },
  { id: 'g44', colors: ['#c31432', '#240b36'], label: 'Rubi' },
  // Earth tones
  { id: 'g45', colors: ['#b79891', '#94716b'], label: 'Terracota' },
  { id: 'g46', colors: ['#3e5151', '#decba4'], label: 'Safari' },
  { id: 'g47', colors: ['#c9d6ff', '#e2e2e2'], label: 'Neblina' },
  { id: 'g48', colors: ['#ffe259', '#ffa751'], label: 'Manga' },
  // New gradients
  { id: 'g49', colors: ['#b8860b', '#cd853f'], label: 'Cobre' },
  { id: 'g50', colors: ['#87ae73', '#c8d5b9'], label: 'Sage' },
  { id: 'g51', colors: ['#ffb3ba', '#ffdfba'], label: 'Blush' },
  { id: 'g52', colors: ['#e8f4f8', '#a8d8ea'], label: 'Arctic' },
  { id: 'g53', colors: ['#3d1c02', '#6f4e37'], label: 'Espresso' },
  { id: 'g54', colors: ['#134e5e', '#71b280'], label: 'Lush Forest' },
  { id: 'g55', colors: ['#2b5876', '#4e4376'], label: 'Metallic Blue' },
  { id: 'g56', colors: ['#ff512f', '#f09819'], label: 'Sunrise' },
  { id: 'g57', colors: ['#00b4db', '#b2fefa'], label: 'Neo Mint' },
  { id: 'g58', colors: ['#f4a7b9', '#c94b7b'], label: 'Rose' },
]

export const SOLID_COLORS: string[] = [
  // Basics
  '#ffffff', '#f5f5f5', '#e0e0e0', '#9e9e9e', '#616161', '#212121', '#000000',
  // Reds
  '#ffebee', '#ef9a9a', '#ef5350', '#c62828', '#b71c1c',
  // Pinks
  '#fce4ec', '#f48fb1', '#ec407a', '#c2185b', '#880e4f',
  // Purples
  '#f3e5f5', '#ce93d8', '#ab47bc', '#7b1fa2', '#4a148c',
  // Deep Purple
  '#ede7f6', '#b39ddb', '#7e57c2', '#512da8', '#311b92',
  // Blues
  '#e3f2fd', '#90caf9', '#42a5f5', '#1565c0', '#0d47a1',
  // Cyan
  '#e0f7fa', '#80deea', '#26c6da', '#00838f', '#006064',
  // Teal
  '#e0f2f1', '#80cbc4', '#26a69a', '#00695c', '#004d40',
  // Greens
  '#e8f5e9', '#a5d6a7', '#66bb6a', '#2e7d32', '#1b5e20',
  // Lime
  '#f9fbe7', '#dce775', '#c0ca33', '#9e9d24', '#827717',
  // Yellow
  '#fffde7', '#fff176', '#ffee58', '#f9a825', '#f57f17',
  // Orange
  '#fff3e0', '#ffcc80', '#ffa726', '#e65100', '#bf360c',
  // Brown
  '#efebe9', '#bcaaa4', '#8d6e63', '#4e342e', '#3e2723',
  // Blue Grey
  '#eceff1', '#b0bec5', '#78909c', '#37474f', '#263238',
  // Brand / Social
  '#1877f2', '#1da1f2', '#ff0000', '#25d366', '#0077b5',
  '#e1306c', '#ff9900', '#7289da', '#1db954', '#00f2ea',
]

export const PATTERNS: PatternPreset[] = [
  // Dark backgrounds
  { id: 'p1', label: 'Dots', svg: '<circle cx="2" cy="2" r="1" />', bgColor: '#1a1a2e', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p2', label: 'Grid', svg: '<path d="M 10 0 L 0 0 0 10" />', bgColor: '#16213e', patternColor: 'rgba(255,255,255,0.08)' },
  { id: 'p3', label: 'Diagonal', svg: '<path d="M 0 10 L 10 0" />', bgColor: '#0f3460', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p4', label: 'Zigzag', svg: '<path d="M 0 5 L 5 0 L 10 5" />', bgColor: '#533483', patternColor: 'rgba(255,255,255,0.08)' },
  { id: 'p5', label: 'Circles', svg: '<circle cx="5" cy="5" r="4" fill="none" stroke-width="0.5" />', bgColor: '#e94560', patternColor: 'rgba(255,255,255,0.15)' },
  { id: 'p6', label: 'Waves', svg: '<path d="M 0 5 Q 2.5 0 5 5 Q 7.5 10 10 5" fill="none" />', bgColor: '#1a1a2e', patternColor: 'rgba(255,255,255,0.1)' },
  // New geometries - dark
  { id: 'p7', label: 'Crosses', svg: '<path d="M 5 0 L 5 10 M 0 5 L 10 5" />', bgColor: '#1a1a2e', patternColor: 'rgba(255,255,255,0.08)' },
  { id: 'p8', label: 'Diamonds', svg: '<path d="M 5 0 L 10 5 L 5 10 L 0 5 Z" fill="none" />', bgColor: '#2d1b69', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p9', label: 'Triangles', svg: '<path d="M 0 10 L 5 0 L 10 10 Z" fill="none" />', bgColor: '#0d2137', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p10', label: 'Hexagons', svg: '<path d="M 5 0 L 9.3 2.5 L 9.3 7.5 L 5 10 L 0.7 7.5 L 0.7 2.5 Z" fill="none" />', bgColor: '#1b2838', patternColor: 'rgba(255,255,255,0.08)' },
  { id: 'p11', label: 'Stars', svg: '<path d="M 5 0 L 6 4 L 10 4 L 7 6.5 L 8 10 L 5 8 L 2 10 L 3 6.5 L 0 4 L 4 4 Z" fill="none" />', bgColor: '#2a0845', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p12', label: 'Dashes', svg: '<path d="M 0 5 L 6 5" />', bgColor: '#1a1a2e', patternColor: 'rgba(255,255,255,0.12)' },
  { id: 'p13', label: 'Checkers', svg: '<rect x="0" y="0" width="5" height="5" /><rect x="5" y="5" width="5" height="5" />', bgColor: '#1e272e', patternColor: 'rgba(255,255,255,0.05)' },
  { id: 'p14', label: 'Arcs', svg: '<path d="M 0 10 A 10 10 0 0 1 10 0" fill="none" />', bgColor: '#2c3e50', patternColor: 'rgba(255,255,255,0.08)' },
  { id: 'p15', label: 'Scales', svg: '<path d="M 0 5 A 5 5 0 0 1 10 5" fill="none" /><path d="M 5 10 A 5 5 0 0 1 15 10" fill="none" />', bgColor: '#192a56', patternColor: 'rgba(255,255,255,0.08)' },
  // Colorful backgrounds
  { id: 'p16', label: 'Dots Rose', svg: '<circle cx="2" cy="2" r="1" />', bgColor: '#c2185b', patternColor: 'rgba(255,255,255,0.15)' },
  { id: 'p17', label: 'Grid Blue', svg: '<path d="M 10 0 L 0 0 0 10" />', bgColor: '#1565c0', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p18', label: 'Diagonal Green', svg: '<path d="M 0 10 L 10 0" />', bgColor: '#2e7d32', patternColor: 'rgba(255,255,255,0.12)' },
  { id: 'p19', label: 'Waves Purple', svg: '<path d="M 0 5 Q 2.5 0 5 5 Q 7.5 10 10 5" fill="none" />', bgColor: '#6a1b9a', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p20', label: 'Dots Orange', svg: '<circle cx="2" cy="2" r="1.2" />', bgColor: '#e65100', patternColor: 'rgba(255,255,255,0.15)' },
  { id: 'p21', label: 'Hexagons Teal', svg: '<path d="M 5 0 L 9.3 2.5 L 9.3 7.5 L 5 10 L 0.7 7.5 L 0.7 2.5 Z" fill="none" />', bgColor: '#00695c', patternColor: 'rgba(255,255,255,0.1)' },
  { id: 'p22', label: 'Crosses Gold', svg: '<path d="M 5 0 L 5 10 M 0 5 L 10 5" />', bgColor: '#f57f17', patternColor: 'rgba(255,255,255,0.12)' },
  { id: 'p23', label: 'Triangles Red', svg: '<path d="M 0 10 L 5 0 L 10 10 Z" fill="none" />', bgColor: '#b71c1c', patternColor: 'rgba(255,255,255,0.1)' },
  // Light backgrounds
  { id: 'p24', label: 'Dots Light', svg: '<circle cx="2" cy="2" r="1" />', bgColor: '#f5f5f5', patternColor: 'rgba(0,0,0,0.06)' },
  { id: 'p25', label: 'Grid Light', svg: '<path d="M 10 0 L 0 0 0 10" />', bgColor: '#fafafa', patternColor: 'rgba(0,0,0,0.05)' },
  { id: 'p26', label: 'Diagonal Light', svg: '<path d="M 0 10 L 10 0" />', bgColor: '#fff8e1', patternColor: 'rgba(0,0,0,0.06)' },
  { id: 'p27', label: 'Waves Light', svg: '<path d="M 0 5 Q 2.5 0 5 5 Q 7.5 10 10 5" fill="none" />', bgColor: '#e8f5e9', patternColor: 'rgba(0,0,0,0.06)' },
  { id: 'p28', label: 'Diamonds Light', svg: '<path d="M 5 0 L 10 5 L 5 10 L 0 5 Z" fill="none" />', bgColor: '#e3f2fd', patternColor: 'rgba(0,0,0,0.06)' },
  // New patterns
  { id: 'p-new-1', label: 'Confetti', svg: '<circle cx="2" cy="3" r="1"/><circle cx="7" cy="8" r="0.8"/><circle cx="5" cy="1" r="0.6"/>', bgColor: '#1a1a2e', patternColor: '#ffffff22' },
  { id: 'p-new-2', label: 'Ondas', svg: '<path d="M0,5 Q2.5,2 5,5 Q7.5,8 10,5" fill="none" stroke-width="0.5"/>', bgColor: '#0d1b2a', patternColor: '#ffffff18' },
  { id: 'p-new-3', label: 'Escamas', svg: '<path d="M0,10 A5,5 0 0,1 5,5 A5,5 0 0,1 10,10" fill="none" stroke-width="0.4"/><path d="M5,10 A5,5 0 0,1 10,5" fill="none" stroke-width="0.4"/>', bgColor: '#1b2838', patternColor: '#ffffff15' },
  { id: 'p-new-4', label: 'Folhas', svg: '<path d="M2,8 Q5,2 8,8" fill="none" stroke-width="0.5"/><path d="M5,2 L5,8" fill="none" stroke-width="0.3"/>', bgColor: '#0a2e1a', patternColor: '#43e97b20' },
  { id: 'p-new-5', label: 'Triangulos', svg: '<path d="M5,1 L9,9 L1,9 Z" fill="none" stroke-width="0.4"/>', bgColor: '#2d1b4e', patternColor: '#a855f720' },
  { id: 'p-new-6', label: 'Arcos', svg: '<path d="M0,10 A10,10 0 0,1 10,0" fill="none" stroke-width="0.5"/>', bgColor: '#1a1a2e', patternColor: '#667eea20' },
]

export const FONTS: FontPreset[] = [
  { name: 'Inter', label: 'Inter', style: 'sans' },
  { name: 'Georgia', label: 'Georgia', style: 'serif' },
  { name: 'Playfair Display', label: 'Playfair', style: 'serif' },
  { name: 'Courier New', label: 'Courier', style: 'mono' },
  { name: 'Arial', label: 'Arial', style: 'sans' },
  { name: 'Verdana', label: 'Verdana', style: 'sans' },
  { name: 'Trebuchet MS', label: 'Trebuchet', style: 'sans' },
  { name: 'Impact', label: 'Impact', style: 'display' },
  { name: 'Lobster', label: 'Lobster', style: 'display' },
  { name: 'Montserrat', label: 'Montserrat', style: 'sans' },
  { name: 'Oswald', label: 'Oswald', style: 'sans' },
  { name: 'Pacifico', label: 'Pacifico', style: 'handwriting' },
  { name: 'Bebas Neue', label: 'Bebas Neue', style: 'display' },
  { name: 'Poppins', label: 'Poppins', style: 'sans' },
  { name: 'Raleway', label: 'Raleway', style: 'sans' },
  { name: 'Lato', label: 'Lato', style: 'sans' },
  { name: 'Roboto Slab', label: 'Roboto Slab', style: 'serif' },
  { name: 'Dancing Script', label: 'Dancing Script', style: 'handwriting' },
  { name: 'Caveat', label: 'Caveat', style: 'handwriting' },
  { name: 'Abril Fatface', label: 'Abril Fatface', style: 'display' },
  { name: 'Archivo Black', label: 'Archivo Black', style: 'display' },
  { name: 'Satisfy', label: 'Satisfy', style: 'handwriting' },
  { name: 'Comfortaa', label: 'Comfortaa', style: 'sans' },
  { name: 'Righteous', label: 'Righteous', style: 'display' },
  { name: 'Sacramento', label: 'Sacramento', style: 'handwriting' },
]

export const SHAPES = [
  // Basic
  { type: 'rect' as const, label: 'Retangulo' },
  { type: 'roundedRect' as const, label: 'Arredondado' },
  { type: 'circle' as const, label: 'Circulo' },
  { type: 'triangle' as const, label: 'Triangulo' },
  { type: 'diamond' as const, label: 'Diamante' },
  { type: 'pentagon' as const, label: 'Pentagono' },
  { type: 'hexagon' as const, label: 'Hexagono' },
  { type: 'octagon' as const, label: 'Octagono' },
  // Partial circles
  { type: 'halfCircle' as const, label: 'Meio Circulo' },
  { type: 'quarterCircle' as const, label: 'Quarto Circulo' },
  { type: 'ring' as const, label: 'Anel' },
  { type: 'crescent' as const, label: 'Lua' },
  // Stars & decorative
  { type: 'star' as const, label: 'Estrela' },
  { type: 'starBurst' as const, label: 'Explosao' },
  { type: 'badge' as const, label: 'Badge' },
  { type: 'heart' as const, label: 'Coracao' },
  { type: 'cross' as const, label: 'Cruz' },
  // Arrows & pointers
  { type: 'arrow' as const, label: 'Seta' },
  { type: 'doubleArrow' as const, label: 'Seta Dupla' },
  { type: 'chevron' as const, label: 'Chevron' },
  // Quads
  { type: 'parallelogram' as const, label: 'Paralelogramo' },
  { type: 'trapezoid' as const, label: 'Trapezio' },
  // Banners & containers
  { type: 'speechBubble' as const, label: 'Balao de Fala' },
  { type: 'banner' as const, label: 'Banner' },
  { type: 'ribbon' as const, label: 'Fita' },
  { type: 'shield' as const, label: 'Escudo' },
  // Nature & misc
  { type: 'cloud' as const, label: 'Nuvem' },
  { type: 'droplet' as const, label: 'Gota' },
  { type: 'leaf' as const, label: 'Folha' },
  { type: 'lightning' as const, label: 'Raio' },
  { type: 'wave' as const, label: 'Onda' },
  { type: 'gear' as const, label: 'Engrenagem' },
  // Frames
  { type: 'frame_square' as const, label: 'Frame Quadrado' },
  { type: 'frame_circle' as const, label: 'Frame Circular' },
  // Dividers
  { type: 'divider_line' as const, label: 'Divisor Linha' },
  { type: 'divider_dots' as const, label: 'Divisor Pontos' },
  // Containers (ticket, tag)
  { type: 'ticket' as const, label: 'Ingresso' },
  { type: 'tag' as const, label: 'Etiqueta' },
  // Decorations
  { type: 'flower' as const, label: 'Flor' },
  { type: 'corner_bracket' as const, label: 'Colchete' },
]

export const STICKERS = [
  '✨', '🔥', '💫', '🌟', '❤️', '🎉', '🌈', '🦋',
  '🌸', '💎', '🚀', '🎨', '📸', '🌙', '☀️', '🍀',
  '🎵', '🏆', '💡', '🎯', '🦄', '🍕', '🌺', '⭐',
  '💜', '🧡', '💚', '💙', '🤍', '🖤', '💛', '❣️',
]

export const IMAGE_FILTERS = [
  { id: 'none', label: 'Normal', value: 'none' },
  { id: 'grayscale', label: 'P&B', value: 'grayscale(100%)' },
  { id: 'sepia', label: 'Sepia', value: 'sepia(100%)' },
  { id: 'blur', label: 'Blur', value: 'blur(2px)' },
  { id: 'brightness', label: 'Brilho', value: 'brightness(1.3)' },
  { id: 'contrast', label: 'Contraste', value: 'contrast(1.5)' },
  { id: 'saturate', label: 'Saturacao', value: 'saturate(2)' },
  { id: 'warm', label: 'Quente', value: 'sepia(30%) saturate(1.4)' },
  { id: 'cool', label: 'Frio', value: 'saturate(0.8) hue-rotate(20deg)' },
  { id: 'vintage', label: 'Vintage', value: 'sepia(40%) contrast(1.1) brightness(0.9)' },
]

export const TEXT_PRESETS = [
  { label: 'Titulo Grande', fontSize: 52, bold: true, fontFamily: 'Inter', color: '#ffffff' },
  { label: 'Subtitulo', fontSize: 32, bold: false, fontFamily: 'Inter', color: '#ffffff' },
  { label: 'Corpo', fontSize: 20, bold: false, fontFamily: 'Inter', color: '#ffffff' },
  { label: 'Caption', fontSize: 14, bold: false, fontFamily: 'Inter', color: '#cccccc', italic: true },
  { label: 'Display Bold', fontSize: 48, bold: true, fontFamily: 'Impact', color: '#ffffff' },
  { label: 'Elegante', fontSize: 40, bold: false, fontFamily: 'Playfair Display', color: '#f0d9b5' },
  { label: 'Handwriting', fontSize: 36, bold: false, fontFamily: 'Pacifico', color: '#ffffff' },
  { label: 'Minimal', fontSize: 24, bold: false, fontFamily: 'Montserrat', color: '#e0e0e0' },
  { label: 'Neon Glow', fontSize: 44, bold: true, fontFamily: 'Bebas Neue', color: '#00ff88' },
  { label: 'Moderno', fontSize: 36, bold: true, fontFamily: 'Poppins', color: '#ffffff' },
  { label: 'Script Suave', fontSize: 38, bold: false, fontFamily: 'Dancing Script', color: '#ffd700' },
  { label: 'Brutalista', fontSize: 56, bold: true, fontFamily: 'Archivo Black', color: '#ff3366' },
]

export const TEXT_EFFECTS = [
  { id: 'none' as const, label: 'Nenhum', icon: 'T' },
  { id: 'neon' as const, label: 'Neon', icon: '✨' },
  { id: 'outline' as const, label: 'Contorno', icon: '◯' },
  { id: '3d' as const, label: '3D', icon: '🔲' },
  { id: 'gradient' as const, label: 'Gradiente', icon: '🌈' },
  { id: 'shadow-depth' as const, label: 'Sombra', icon: '🌑' },
  { id: 'glow' as const, label: 'Brilho', icon: '💡' },
]

export const MAX_HISTORY = 50

export const TEXT_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'vendas', label: 'Vendas' },
  { id: 'motivacional', label: 'Motivacional' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'stories', label: 'Stories' },
]

export const TEXT_CATEGORY_PRESETS: {
  label: string
  text: string
  category: 'vendas' | 'motivacional' | 'eventos' | 'stories'
  fontSize: number
  fontFamily: string
  color: string
  bold: boolean
  textEffect?: TextEffect
  textGradient?: [string, string]
}[] = [
  // Vendas e Promocoes
  { label: 'Oferta Imperdivel', text: 'OFERTA IMPERDIVEL\n50% OFF', category: 'vendas', fontSize: 52, fontFamily: 'Bebas Neue', color: '#FF453A', bold: true, textEffect: 'shadow-depth' as TextEffect },
  { label: 'Frete Gratis', text: 'FRETE GRATIS\npara todo o Brasil', category: 'vendas', fontSize: 44, fontFamily: 'Montserrat', color: '#FFD60A', bold: true, textEffect: 'outline' as TextEffect },
  { label: 'Lancamento', text: 'NOVO\nLancamento Exclusivo', category: 'vendas', fontSize: 46, fontFamily: 'Archivo Black', color: '#ffffff', bold: true, textEffect: 'neon' as TextEffect },
  { label: 'Ultimo Dia', text: 'ULTIMO DIA!\nCorra e aproveite', category: 'vendas', fontSize: 48, fontFamily: 'Oswald', color: '#FF6B6B', bold: true, textEffect: '3d' as TextEffect },
  { label: 'Desconto Especial', text: 'Desconto Especial\npara voce', category: 'vendas', fontSize: 40, fontFamily: 'Poppins', color: '#0A84FF', bold: true },
  // Motivacional
  { label: 'Acredite', text: 'Acredite no seu\npotencial', category: 'motivacional', fontSize: 44, fontFamily: 'Playfair Display', color: '#ffffff', bold: true, textEffect: 'gradient' as TextEffect, textGradient: ['#667eea', '#764ba2'] as [string, string] },
  { label: 'Frase do Dia', text: 'Cada dia e uma\nnova oportunidade', category: 'motivacional', fontSize: 38, fontFamily: 'Dancing Script', color: '#ffecd2', bold: false },
  { label: 'Inspiracao', text: 'Seja a mudanca\nque voce quer ver\nno mundo', category: 'motivacional', fontSize: 36, fontFamily: 'Lato', color: '#e0c3fc', bold: false, textEffect: 'glow' as TextEffect },
  { label: 'Forca Interior', text: 'A forca nao vem\ndo corpo.\nVem da alma.', category: 'motivacional', fontSize: 40, fontFamily: 'Raleway', color: '#ffffff', bold: true },
  { label: 'Conquiste', text: 'Sonhe grande.\nTrabalhe duro.\nConquiste tudo.', category: 'motivacional', fontSize: 42, fontFamily: 'Montserrat', color: '#43e97b', bold: true, textEffect: 'shadow-depth' as TextEffect },
  // Eventos e Datas
  { label: 'Save the Date', text: 'SAVE THE DATE\n15 de Marco', category: 'eventos', fontSize: 46, fontFamily: 'Playfair Display', color: '#fbc2eb', bold: true },
  { label: 'Convite Especial', text: 'Voce esta\nconvidado!', category: 'eventos', fontSize: 44, fontFamily: 'Sacramento', color: '#FFD700', bold: false, textEffect: 'glow' as TextEffect },
  { label: 'Inauguracao', text: 'GRANDE\nINAUGURACAO', category: 'eventos', fontSize: 52, fontFamily: 'Bebas Neue', color: '#FF453A', bold: true, textEffect: '3d' as TextEffect },
  { label: 'Workshop', text: 'Workshop Gratuito\nInscreva-se ja!', category: 'eventos', fontSize: 40, fontFamily: 'Poppins', color: '#4facfe', bold: true },
  { label: 'Live Especial', text: 'LIVE ESPECIAL\nHoje as 20h', category: 'eventos', fontSize: 48, fontFamily: 'Oswald', color: '#a855f7', bold: true, textEffect: 'neon' as TextEffect },
  // Stories e Engajamento
  { label: 'Pergunta', text: 'O que voce\nprefere?', category: 'stories', fontSize: 42, fontFamily: 'Comfortaa', color: '#ffffff', bold: true },
  { label: 'Novidade', text: 'NOVIDADE\nDeslize para ver', category: 'stories', fontSize: 46, fontFamily: 'Righteous', color: '#00f2fe', bold: true, textEffect: 'neon' as TextEffect },
  { label: 'Enquete', text: 'SIM ou NAO?\nComente aqui', category: 'stories', fontSize: 44, fontFamily: 'Bebas Neue', color: '#fee140', bold: true },
  { label: 'Dica do Dia', text: 'DICA DO DIA\nSalve para depois!', category: 'stories', fontSize: 40, fontFamily: 'Montserrat', color: '#38f9d7', bold: true },
  { label: 'Arraste para Cima', text: 'Arraste para cima\ne saiba mais', category: 'stories', fontSize: 38, fontFamily: 'Poppins', color: '#f093fb', bold: false, textEffect: 'gradient' as TextEffect, textGradient: ['#f093fb', '#f5576c'] as [string, string] },
]
