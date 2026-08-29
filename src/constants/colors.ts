export interface ColorPalette {
  id: string
  label: string
  colors: string[]
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'vibrant',
    label: 'Vibrante',
    colors: ['#FF3B30', '#FF9500', '#FFCC00', '#30D158', '#00C7BE', '#0A84FF', '#5856D6', '#AF52DE', '#FF2D55', '#FF6482'],
  },
  {
    id: 'pastel',
    label: 'Pastel',
    colors: ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF', '#E8BAFF', '#FFB3DE', '#B3FFE0', '#D4BAFF', '#FFE4BA'],
  },
  {
    id: 'neutral',
    label: 'Neutro',
    colors: ['#FFFFFF', '#F5F5F5', '#E0E0E0', '#BDBDBD', '#9E9E9E', '#757575', '#616161', '#424242', '#212121', '#000000'],
  },
  {
    id: 'earth',
    label: 'Terra',
    colors: ['#8D6E63', '#A1887F', '#BCAAA4', '#D7CCC8', '#795548', '#6D4C41', '#5D4037', '#4E342E', '#3E2723', '#EFEBE9'],
  },
  {
    id: 'ocean',
    label: 'Oceano',
    colors: ['#E0F7FA', '#B2EBF2', '#80DEEA', '#4DD0E1', '#26C6DA', '#00BCD4', '#00ACC1', '#0097A7', '#00838F', '#006064'],
  },
  {
    id: 'sunset',
    label: 'Por do Sol',
    colors: ['#FFF3E0', '#FFE0B2', '#FFCC80', '#FFB74D', '#FFA726', '#FF9800', '#FB8C00', '#F57C00', '#EF6C00', '#E65100'],
  },
  {
    id: 'forest',
    label: 'Floresta',
    colors: ['#E8F5E9', '#C8E6C9', '#A5D6A7', '#81C784', '#66BB6A', '#4CAF50', '#43A047', '#388E3C', '#2E7D32', '#1B5E20'],
  },
  {
    id: 'royal',
    label: 'Real',
    colors: ['#F3E5F5', '#CE93D8', '#AB47BC', '#8E24AA', '#6A1B9A', '#4A148C', '#311B92', '#1A237E', '#0D47A1', '#01579B'],
  },
  {
    id: 'instagram',
    label: 'Instagram',
    colors: ['#F58529', '#DD2A7B', '#8134AF', '#515BD4', '#FEDA77', '#405DE6', '#5B51D8', '#833AB4', '#C13584', '#E1306C'],
  },
  {
    id: 'brand',
    label: 'Marcas',
    colors: ['#1877F2', '#1DA1F2', '#E4405F', '#BD081C', '#FF0000', '#0077B5', '#25D366', '#7289DA', '#FF4500', '#00B900'],
  },
]

export const RECENT_COLORS_KEY = 'post-maker-recent-colors'
export const MAX_RECENT_COLORS = 12
