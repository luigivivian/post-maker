# Post Maker - Editor de Design para Instagram

## Visão Geral
Editor visual de posts para redes sociais (estilo Canva), focado em Instagram. Permite criar posts, stories, banners com elementos de texto, formas, stickers, imagens e templates prontos.

## Stack
- **Runtime**: React 19 + TypeScript 5.9 + Vite 7
- **State**: Zustand 5 (store em `src/store/useEditorStore.ts`)
- **Animações**: Framer Motion 12
- **Ícones**: Lucide React
- **Export**: html-to-image (PNG/JPG a 2x)
- **Cores**: react-colorful
- **IDs**: nanoid
- **Testes**: Vitest + React Testing Library + jsdom

## Comandos
```bash
npm run dev        # Dev server
npm run build      # tsc -b && vite build
npm run test       # vitest (watch)
npm run test:run   # vitest run (CI)
npm run lint       # eslint
```

## Arquitetura
```
src/
  App.tsx                    # Layout principal: Sidebar | Panel | Canvas | Properties
  components/
    canvas/                  # Canvas, DraggableElement, ElementContent, ShapeRenderer
    layout/                  # Sidebar, PanelContainer, Toolbar
    panels/                  # BackgroundPanel, TextPanel, ShapesPanel, StickersPanel,
                             # ImagePanel, LayersPanel, TemplatesPanel, PropertiesPanel,
                             # ImageSearchPanel, AIGeneratorPanel
    ui/                      # Tooltip, IconButton, Label, ToggleButton, Slider, ColorInput
  constants/
    editor.ts                # CANVAS_BASE_SIZE, FORMATS, GRADIENTS, PATTERNS, FONTS, etc.
    templates.ts             # TEMPLATES array + TEMPLATE_CATEGORIES
  hooks/
    useDragResize.ts         # Drag + resize com 8 handles + rotação
    useKeyboardShortcuts.ts  # Ctrl+Z/Y, Delete, Ctrl+D, setas, brackets
    useExport.ts             # Export PNG/JPG via html-to-image
  store/
    useEditorStore.ts        # Zustand: state + actions + history (undo/redo, max 50)
  types/
    editor.ts                # Tipos: CanvasElement, Background, Template, etc.
  styles/
    globals.css              # CSS variables (dark theme), reset, animações
```

## Convenções
- Path alias: `@/` → `./src/`
- Labels e textos da UI em **português brasileiro**
- CSS inline com variáveis CSS (--bg-primary, --accent, etc.)
- Testes em `__tests__/` próximos aos componentes
- Elementos recebem `nanoid()` como ID ao serem criados
- History: deep clone com JSON.parse/stringify, máximo 50 entries

## Formatos de Canvas
- Square (1:1), Portrait (4:5), Story (9:16), Landscape (16:9), Pinterest (2:3)
- Base: 500px de largura, altura calculada pelo aspect ratio

## Tipos de Elementos
- **text**: fonte, cor, bold/italic/underline, alinhamento, sombra, stroke, espaçamento
- **image**: src (dataURL), objectFit, borderRadius, filtros CSS
- **shape**: rect, circle, triangle, star, heart, diamond, hexagon, arrow (SVG)
- **sticker**: emoji renderizado em tamanho grande
