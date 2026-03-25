export type ElementType = 'text' | 'image' | 'shape' | 'sticker'

export type ShapeType = 'rect' | 'circle' | 'triangle' | 'star' | 'heart' | 'diamond' | 'hexagon' | 'arrow' | 'speechBubble' | 'badge' | 'banner' | 'ribbon' | 'roundedRect' | 'pentagon' | 'octagon' | 'cross' | 'parallelogram' | 'trapezoid' | 'halfCircle' | 'quarterCircle' | 'ring' | 'crescent' | 'lightning' | 'cloud' | 'droplet' | 'leaf' | 'shield' | 'gear' | 'chevron' | 'doubleArrow' | 'starBurst' | 'wave'
  | 'frame_square' | 'frame_circle' | 'divider_line' | 'divider_dots'
  | 'ticket' | 'tag' | 'flower' | 'corner_bracket'

export type TextEffect = 'none' | 'neon' | 'outline' | '3d' | 'gradient' | 'shadow-depth' | 'glow'

export interface RichSpan {
  offset: number
  length: number
  bold?: boolean
  italic?: boolean
  underline?: boolean
  color?: string
  fontSize?: number
  fontFamily?: string
}

export interface TextPathConfig {
  enabled: boolean
  shape: 'arc' | 'circle' | 'wave'
  radius: number
  startAngle: number
  direction: 'clockwise' | 'counterclockwise'
}

export interface CropBox {
  x: number
  y: number
  width: number
  height: number
}

export type FormatKey = 'square' | 'portrait' | 'story' | 'landscape' | 'pinterest'

export interface Format {
  w: number
  h: number
  label: string
  desc: string
}

export interface GradientPreset {
  id: string
  colors: [string, string]
  label: string
  angle?: number
}

export interface FontPreset {
  name: string
  label: string
  style: string
  url?: string
}

export interface PatternPreset {
  id: string
  label: string
  svg: string
  bgColor: string
  patternColor: string
}

export interface Background {
  type: 'gradient' | 'solid' | 'image' | 'pattern'
  value: string | GradientPreset | PatternPreset
}

export interface BaseElement {
  id: string
  type: ElementType
  x: number
  y: number
  width: number
  height: number
  rotation: number
  opacity: number
  locked: boolean
  visible: boolean
  groupId?: string
}

export interface TextElement extends BaseElement {
  type: 'text'
  text: string
  fontSize: number
  fontFamily: string
  color: string
  bold: boolean
  italic: boolean
  underline: boolean
  align: 'left' | 'center' | 'right'
  shadow: boolean
  letterSpacing: number
  lineHeight: number
  strokeColor: string
  strokeWidth: number
  textEffect?: TextEffect
  textGradient?: [string, string]
  textBackground?: string
  richSpans?: RichSpan[]
  textPath?: TextPathConfig
}

export interface ImageElement extends BaseElement {
  type: 'image'
  src: string
  objectFit: 'cover' | 'contain' | 'fill'
  borderRadius: number
  filter?: string
  filters?: {
    brightness: number
    contrast: number
    saturation: number
    hue: number
    blur: number
  }
  blendMode?: string
  cropBox?: CropBox
  maskShape?: ShapeType
  hasBgRemoved?: boolean
}

export interface ShapeElement extends BaseElement {
  type: 'shape'
  shape: ShapeType
  color: string
  borderColor: string
  borderWidth: number
  fillType?: 'solid' | 'gradient'
  gradientColors?: [string, string]
  cornerRadius?: number
}

export interface StickerElement extends BaseElement {
  type: 'sticker'
  emoji: string
  stickerType?: 'emoji' | 'svg'
  svgContent?: string
  color?: string
}

export type CanvasElement = TextElement | ImageElement | ShapeElement | StickerElement

// Distributed Omit that preserves union discrimination
type DistributiveOmit<T, K extends keyof T> = T extends unknown ? Omit<T, K> : never
export type CanvasElementWithoutId = DistributiveOmit<CanvasElement, 'id'>

export interface Template {
  id: string
  name: string
  thumbnail: string
  category: string
  format: FormatKey
  background: Background
  elements: CanvasElementWithoutId[]
}

export interface HistoryEntry {
  background: Background
  elements: CanvasElement[]
  label?: string
  timestamp?: number
}

export interface Group {
  id: string
  label?: string
}

export type AlignDirection = 'left' | 'centerH' | 'right' | 'top' | 'centerV' | 'bottom'
export type DistributeAxis = 'horizontal' | 'vertical'

export interface Slide {
  id: string
  background: Background
  elements: CanvasElement[]
}

export interface BrandPreset {
  id: string
  name: string
  colors: string[]
  fonts: string[]
  logo: string | null
  createdAt: string
  updatedAt: string
}

export interface CustomGuide {
  id: string
  orientation: 'horizontal' | 'vertical'
  position: number  // canvas-space pixels
}
