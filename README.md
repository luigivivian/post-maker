# Post Maker

Editor visual de posts para redes sociais, no estilo Canva, focado em Instagram. Crie posts, stories, banners e carrosséis direto no navegador, combinando textos, formas, stickers, imagens e uma biblioteca de templates prontos — tudo com export em alta resolução para PNG ou JPG.

![Editor Post Maker](docs/screenshots/hero.png)

## Sobre o projeto

O Post Maker é um editor de design 100% client-side (nenhum dado sai do navegador) pensado para quem precisa criar peças visuais para redes sociais rapidamente, sem depender de ferramentas pesadas de design. Ele reúne num único canvas:

- **Templates prontos** para diferentes nichos (moda, gastronomia, saúde, tecnologia, eventos, promoções...) com paletas de cores intercambiáveis;
- **Editor de texto rico** com múltiplas fontes do Google Fonts, efeitos (neon, contorno, sombra, gradiente, 3D) e edição inline;
- **Formas, stickers e emojis** para compor layouts;
- **Brand Kit** para aplicar a identidade visual (cores, fontes e logo) da sua marca em um clique;
- **Pincel Mágico**, um gerador de posts por tema/estilo que monta uma composição completa automaticamente;
- **Exportação em lote** para múltiplos formatos (feed, stories, portrait, paisagem, Pinterest) de uma só vez.

## Funcionalidades

- 5 formatos de canvas: Quadrado (1:1), Portrait (4:5), Stories (9:16), Paisagem (16:9) e Pinterest (2:3)
- Múltiplos slides por projeto (carrossel), com exportação individual ou em lote
- Undo/redo com histórico de até 50 estados
- Drag, resize e rotação de elementos com guias inteligentes, snapping e grid configurável
- Camadas (reordenar, duplicar, bloquear, ocultar) com painel dedicado
- Fundo em cor sólida, gradiente ou padrão
- Upload de imagens próprias (PNG, JPG, WEBP, SVG) com filtros e ajuste de recorte
- Salvamento de projetos localmente (`.postmaker`) para continuar depois
- Atalhos de teclado para um fluxo de edição rápido (Ctrl+Z/Y, Delete, Ctrl+D, setas, colchetes para camadas)

## Capturas de tela

| | |
|---|---|
| **Biblioteca de templates** — dezenas de layouts prontos, filtráveis por categoria e paleta de cores | ![Templates](docs/screenshots/templates.png) |
| **Edição de texto** — fontes, efeitos, espaçamento e alinhamento com painel de propriedades completo | ![Edição de texto](docs/screenshots/text-editing.png) |
| **Google Fonts** — busca e pré-visualização ao vivo de dezenas de fontes | ![Google Fonts](docs/screenshots/google-fonts.png) |
| **Formas** | ![Formas](docs/screenshots/shapes.png) |
| **Stickers e emojis** | ![Stickers](docs/screenshots/stickers.png) |
| **Fundo** — cores, gradientes e padrões | ![Fundo](docs/screenshots/background.png) |
| **Brand Kit** — aplique a identidade da sua marca com um clique | ![Brand Kit](docs/screenshots/brand-kit.png) |
| **Pincel Mágico** — gera um post completo a partir de tema, estilo e formato | ![Pincel Mágico](docs/screenshots/magic-brush.png) |
| **Exportação em lote** — vários formatos, PNG ou JPG, em uma única exportação | ![Exportação em lote](docs/screenshots/batch-export.png) |

## Stack

- **Runtime**: React 19 + TypeScript 5.9 + Vite 7
- **State**: Zustand 5
- **Animações**: Framer Motion 12
- **Ícones**: Lucide React
- **Export**: html-to-image (PNG/JPG a 2x)
- **Cores**: react-colorful
- **Testes**: Vitest + React Testing Library + jsdom

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` (ou a porta indicada no terminal).

## Comandos

```bash
npm run dev        # Dev server
npm run build      # tsc -b && vite build
npm run test       # vitest (watch)
npm run test:run   # vitest run (CI)
npm run lint       # eslint
```

## Estrutura do projeto

```
src/
  App.tsx                    # Layout principal: Sidebar | Panel | Canvas | Properties
  components/
    canvas/                  # Canvas, DraggableElement, ElementContent, ShapeRenderer
    layout/                  # Sidebar, PanelContainer, Toolbar
    panels/                  # BackgroundPanel, TextPanel, ShapesPanel, StickersPanel,
                              # ImagePanel, LayersPanel, TemplatesPanel, PropertiesPanel,
                              # BrandKitPanel, MagicBrushPanel, FontsPanel...
    ui/                      # Tooltip, IconButton, Label, ToggleButton, Slider, ColorInput
  constants/                 # CANVAS_BASE_SIZE, FORMATS, GRADIENTS, PATTERNS, FONTS, templates...
  hooks/                     # useDragResize, useKeyboardShortcuts, useExport, useCarouselExport...
  store/
    useEditorStore.ts        # Zustand: state + actions + history (undo/redo, máx. 50)
  types/
    editor.ts                # Tipos: CanvasElement, Background, Template, etc.
  styles/
    globals.css              # CSS variables (dark theme), reset, animações
```
