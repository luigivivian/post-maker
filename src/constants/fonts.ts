export interface GoogleFontEntry {
  name: string
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'monospace'
  variants: string[]
}

export const GOOGLE_FONTS: GoogleFontEntry[] = [
  // ── Sans-Serif ──────────────────────────────────────────────────────────
  { name: 'Inter', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Montserrat', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Oswald', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Poppins', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Raleway', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Lato', category: 'sans-serif', variants: ['300', '400', '700'] },
  { name: 'Comfortaa', category: 'sans-serif', variants: ['300', '400', '700'] },
  { name: 'Roboto', category: 'sans-serif', variants: ['300', '400', '500', '700'] },
  { name: 'Open Sans', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Nunito', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Source Sans 3', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Work Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Quicksand', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Rubik', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Mulish', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Karla', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Josefin Sans', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Barlow', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'DM Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Manrope', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Lexend', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Outfit', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Plus Jakarta Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Figtree', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Urbanist', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Sora', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Albert Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Red Hat Display', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Be Vietnam Pro', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Libre Franklin', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Exo 2', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Titillium Web', category: 'sans-serif', variants: ['300', '400', '600', '700'] },
  { name: 'Kanit', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Cabin', category: 'sans-serif', variants: ['400', '500', '600', '700'] },
  { name: 'Noto Sans', category: 'sans-serif', variants: ['300', '400', '500', '600', '700'] },

  // ── Serif ────────────────────────────────────────────────────────────────
  { name: 'Playfair Display', category: 'serif', variants: ['400', '500', '600', '700'] },
  { name: 'Roboto Slab', category: 'serif', variants: ['300', '400', '500', '700'] },
  { name: 'Merriweather', category: 'serif', variants: ['300', '400', '700'] },
  { name: 'Lora', category: 'serif', variants: ['400', '500', '600', '700'] },
  { name: 'PT Serif', category: 'serif', variants: ['400', '700'] },
  { name: 'Source Serif 4', category: 'serif', variants: ['300', '400', '600', '700'] },
  { name: 'Bitter', category: 'serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Crimson Text', category: 'serif', variants: ['400', '600', '700'] },
  { name: 'EB Garamond', category: 'serif', variants: ['400', '500', '600', '700'] },
  { name: 'Libre Baskerville', category: 'serif', variants: ['400', '700'] },
  { name: 'Cormorant Garamond', category: 'serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Noto Serif', category: 'serif', variants: ['400', '700'] },
  { name: 'DM Serif Display', category: 'serif', variants: ['400'] },
  { name: 'Spectral', category: 'serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Vollkorn', category: 'serif', variants: ['400', '500', '600', '700'] },
  { name: 'Cardo', category: 'serif', variants: ['400', '700'] },
  { name: 'Alegreya', category: 'serif', variants: ['400', '500', '700'] },
  { name: 'Old Standard TT', category: 'serif', variants: ['400', '700'] },
  { name: 'Zilla Slab', category: 'serif', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Bree Serif', category: 'serif', variants: ['400'] },
  { name: 'Domine', category: 'serif', variants: ['400', '500', '600', '700'] },

  // ── Display ──────────────────────────────────────────────────────────────
  { name: 'Bebas Neue', category: 'display', variants: ['400'] },
  { name: 'Lobster', category: 'display', variants: ['400'] },
  { name: 'Abril Fatface', category: 'display', variants: ['400'] },
  { name: 'Archivo Black', category: 'display', variants: ['400'] },
  { name: 'Righteous', category: 'display', variants: ['400'] },
  { name: 'Permanent Marker', category: 'display', variants: ['400'] },
  { name: 'Bungee', category: 'display', variants: ['400'] },
  { name: 'Fredoka', category: 'display', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Alfa Slab One', category: 'display', variants: ['400'] },
  { name: 'Lilita One', category: 'display', variants: ['400'] },
  { name: 'Bangers', category: 'display', variants: ['400'] },
  { name: 'Passion One', category: 'display', variants: ['400', '700', '900'] },
  { name: 'Russo One', category: 'display', variants: ['400'] },
  { name: 'Changa One', category: 'display', variants: ['400'] },
  { name: 'Concert One', category: 'display', variants: ['400'] },
  { name: 'Titan One', category: 'display', variants: ['400'] },
  { name: 'Luckiest Guy', category: 'display', variants: ['400'] },
  { name: 'Black Ops One', category: 'display', variants: ['400'] },
  { name: 'Monoton', category: 'display', variants: ['400'] },
  { name: 'Orbitron', category: 'display', variants: ['400', '500', '600', '700', '900'] },
  { name: 'Audiowide', category: 'display', variants: ['400'] },
  { name: 'Fugaz One', category: 'display', variants: ['400'] },
  { name: 'Ultra', category: 'display', variants: ['400'] },
  { name: 'Anton', category: 'display', variants: ['400'] },
  { name: 'Staatliches', category: 'display', variants: ['400'] },

  // ── Handwriting ──────────────────────────────────────────────────────────
  { name: 'Pacifico', category: 'handwriting', variants: ['400'] },
  { name: 'Dancing Script', category: 'handwriting', variants: ['400', '500', '600', '700'] },
  { name: 'Caveat', category: 'handwriting', variants: ['400', '500', '600', '700'] },
  { name: 'Satisfy', category: 'handwriting', variants: ['400'] },
  { name: 'Sacramento', category: 'handwriting', variants: ['400'] },
  { name: 'Great Vibes', category: 'handwriting', variants: ['400'] },
  { name: 'Kalam', category: 'handwriting', variants: ['300', '400', '700'] },
  { name: 'Indie Flower', category: 'handwriting', variants: ['400'] },
  { name: 'Shadows Into Light', category: 'handwriting', variants: ['400'] },
  { name: 'Amatic SC', category: 'handwriting', variants: ['400', '700'] },
  { name: 'Patrick Hand', category: 'handwriting', variants: ['400'] },
  { name: 'Architects Daughter', category: 'handwriting', variants: ['400'] },
  { name: 'Gloria Hallelujah', category: 'handwriting', variants: ['400'] },
  { name: 'Covered By Your Grace', category: 'handwriting', variants: ['400'] },
  { name: 'Rock Salt', category: 'handwriting', variants: ['400'] },
  { name: 'Kaushan Script', category: 'handwriting', variants: ['400'] },
  { name: 'Alex Brush', category: 'handwriting', variants: ['400'] },
  { name: 'Allura', category: 'handwriting', variants: ['400'] },
  { name: 'Cookie', category: 'handwriting', variants: ['400'] },
  { name: 'Yellowtail', category: 'handwriting', variants: ['400'] },

  // ── Monospace ────────────────────────────────────────────────────────────
  { name: 'Fira Code', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'JetBrains Mono', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Source Code Pro', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'IBM Plex Mono', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Roboto Mono', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Space Mono', category: 'monospace', variants: ['400', '700'] },
  { name: 'Inconsolata', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Ubuntu Mono', category: 'monospace', variants: ['400', '700'] },
  { name: 'Overpass Mono', category: 'monospace', variants: ['300', '400', '500', '600', '700'] },
  { name: 'Anonymous Pro', category: 'monospace', variants: ['400', '700'] },
]

export const FONT_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'sans-serif', label: 'Sans-Serif' },
  { id: 'serif', label: 'Serif' },
  { id: 'display', label: 'Display' },
  { id: 'handwriting', label: 'Script' },
  { id: 'monospace', label: 'Mono' },
] as const

export type FontCategoryId = typeof FONT_CATEGORIES[number]['id']

/**
 * Returns the Google Fonts CSS URL for on-demand font loading.
 * Used by useFontLoader to inject <link> tags at runtime.
 */
export function getFontUrl(name: string, variants: string[] = ['400', '700']): string {
  const family = encodeURIComponent(name)
  const weights = variants.join(';')
  return `https://fonts.googleapis.com/css2?family=${family}:wght@${weights}&display=swap`
}
