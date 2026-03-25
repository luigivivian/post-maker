# Post Maker

## What This Is

Editor visual de posts para redes sociais (estilo Canva), focado em Instagram. Permite criar posts, stories, banners com elementos de texto, formas, stickers, imagens e templates prontos. Roda 100% no browser com React 19 + TypeScript + Vite + Zustand.

## Core Value

Qualquer pessoa consegue criar posts visualmente atraentes para Instagram em minutos, sem precisar de ferramentas complexas como Photoshop ou Figma.

## Current Milestone: v2.0 Editor Profissional

**Goal:** Elevar o Post Maker a nível profissional com controles avançados de canvas, tipografia rica, ferramentas de imagem, UX produtiva, export expandido e slides melhorados.

**Target features:**
- Canvas profissional: zoom controls, rulers, snap-to-grid, bounds checking, pan
- Tipografia rica: editor inline com Ctrl+B/I/U, Google Fonts, texto curvo
- Ferramentas de imagem: crop/mask, blend modes, filtros avançados, remoção de fundo
- UX produtiva: command palette, eyedropper, copy style, context menu completo
- Export expandido: SVG, PDF, PNG transparente, qualidade JPEG, watermark
- Slides melhorados: thumbnails reais, copiar entre slides, preview mode

## Requirements

### Validated

- Text elements with effects (neon, outline, 3d, gradient, shadow-depth, glow)
- Image elements with basic filters (brightness, contrast, saturation, hue, blur)
- Shape elements (37 types) with solid/gradient fill
- Sticker elements (emoji Twemoji + SVG packs)
- Multi-select and batch editing
- Smart guides (element-to-element + canvas center snapping)
- Drag, resize (8 handles), rotation
- Undo/redo history (max 50 entries)
- Multi-slide/carousel with drag reorder
- Templates (44 across 11 categories)
- Brand Kit (colors, fonts, logo presets)
- Project gallery with localStorage persistence
- Export PNG/JPG at 1x/2x/3x + batch multi-format
- Carousel export (slide-by-slide)
- Quick Wizard (5-step guided creation)
- Magic Brush (AI-assisted post generation)
- Keyboard shortcuts (14+ bindings)
- Dark theme (Apple-style)

### Active

- [x] Canvas: zoom controls visuais + zoom-to-mouse + pan/scroll (Validated in Phase 2: Canvas Infrastructure)
- [x] Canvas: rulers/réguas em pixels + guias custom arrastáveis (Validated in Phase 2: Canvas Infrastructure)
- [x] Canvas: snap-to-grid real + bounds checking + labels de distância (Validated in Phase 2: Canvas Infrastructure)
- [ ] Texto: editor inline rico (Ctrl+B/I/U, styling por trecho)
- [ ] Texto: Google Fonts integrado com busca e categorização
- [ ] Texto: texto curvo (text-on-path, arco, círculo)
- [ ] Imagens: crop & mask (recortar, mascarar em formas)
- [ ] Imagens: blend modes + presets de filtros estilo Instagram
- [ ] Imagens: remoção de fundo
- [ ] UX: command palette (Ctrl+K)
- [ ] UX: eyedropper + copy/paste style
- [ ] UX: context menu completo (flip, rotate 90, lock, send to front/back)
- [ ] Export: novos formatos (SVG, PDF, PNG transparente)
- [ ] Export: controle de qualidade (JPEG slider, resolução custom)
- [ ] Export: watermark customizável
- [ ] Slides: thumbnails com preview real do conteúdo
- [ ] Slides: copiar elementos/fundo entre slides
- [ ] Slides: preview mode (slideshow tela cheia)

### Out of Scope

- Real-time collaboration — complexidade de infra, single-user é suficiente
- Cloud storage — localStorage + export manual atendem por agora
- Video/GIF export — foco em imagens estáticas
- Mobile app — web-first
- OAuth/accounts — não precisa de autenticação
- AI image generation — Magic Brush já atende parcialmente

## Context

- Stack: React 19 + TypeScript 5.9 + Vite 7 + Zustand 5
- State centralizado em useEditorStore.ts (~37 actions)
- Biblioteca: html-to-image (export), react-colorful (cores), framer-motion (animações)
- 23 fontes atualmente (Inter, Arial, Lobster, etc.)
- 58 gradients, 28 patterns, 56 solid colors, 10 palettes
- UI labels em português brasileiro
- CSS variables para theming (dark mode)
- Testes: Vitest + React Testing Library

## Constraints

- **Client-side only**: Sem backend — remoção de fundo precisa de lib client-side (ex: @imgly/background-removal)
- **Performance**: Deep clone via JSON para history — manter < 100 elementos por slide
- **Fontes**: Google Fonts via CSS import — sem self-hosting
- **Browser**: Targeting Chrome/Edge/Firefox modernos — sem IE/Safari legacy

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Zustand para state | Simplicidade, sem boilerplate de Redux | ✓ Good |
| html-to-image para export | Leve, sem canvas 2D manual | ✓ Good |
| nanoid para IDs | Curto, sem colisão, rápido | ✓ Good |
| JSON clone para history | Simples mas limita a ~50 entries | ⚠️ Revisit se performance degradar |
| localStorage para projetos | Zero infra, mas risco de perda | ⚠️ Revisit quando cloud for viável |
| Dark theme only | Foco em estética, UX de editor | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-25 after Phase 2 (Canvas Infrastructure) completion*
