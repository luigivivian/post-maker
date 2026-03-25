# Requirements: Post Maker v2.0

**Defined:** 2026-03-24
**Core Value:** Qualquer pessoa consegue criar posts visualmente atraentes para Instagram em minutos

## v2.0 Requirements

Requirements for milestone v2.0 — Editor Profissional. Each maps to roadmap phases.

### Canvas & Interação

- [x] **CANVAS-01**: Usuário pode controlar zoom via botões +/- e indicador de percentagem no canvas
- [x] **CANVAS-02**: Usuário pode fazer zoom-to-mouse com Ctrl+Scroll e reset com Ctrl+0
- [x] **CANVAS-03**: Usuário pode pan/scroll no canvas ao dar zoom via Space+drag ou middle mouse
- [x] **CANVAS-04**: Usuário vê rulers/réguas em pixels nas bordas superior e esquerda do canvas
- [x] **CANVAS-05**: Usuário pode arrastar guias custom das réguas e posicioná-las no canvas
- [x] **CANVAS-06**: Elementos snap-to-grid real ao arrastar (com indicação visual do snap)
- [x] **CANVAS-07**: Elementos não podem ser arrastados completamente para fora do canvas (bounds checking)
- [x] **CANVAS-08**: Usuário vê labels de distância ao alinhar/snap elementos

### Texto & Tipografia

- [x] **TEXT-01**: Usuário pode aplicar bold/italic/underline por seleção de trecho no editor inline (Ctrl+B/I/U)
- [x] **TEXT-02**: Modelo de dados de texto suporta runs com estilos independentes por trecho (RichSpan[])
- [x] **TEXT-03**: Usuário pode buscar e selecionar fontes do Google Fonts com preview em tempo real
- [x] **TEXT-04**: Fontes do Google Fonts são carregadas on-demand via FontFace API
- [x] **TEXT-05**: Usuário pode aplicar texto curvo (arco, círculo) via text-on-path

### Imagens & Filtros

- [x] **IMG-01**: Usuário pode recortar imagens com handles arrastáveis e lock de aspect ratio
- [x] **IMG-02**: Usuário pode mascarar imagens em formas (círculo, estrela, coração etc.)
- [x] **IMG-03**: Usuário pode aplicar blend modes em elementos (multiply, overlay, screen etc.)
- [ ] **IMG-04**: Usuário pode aplicar presets de filtros estilo Instagram com nomes e preview
- [x] **IMG-05**: Usuário pode remover fundo de imagens client-side com feedback de progresso

### UX & Produtividade

- [x] **UX-01**: Usuário pode abrir command palette via Ctrl+K para buscar e executar qualquer ação
- [ ] **UX-02**: Usuário pode usar eyedropper para capturar cor de qualquer lugar do canvas
- [x] **UX-03**: Usuário pode copiar estilo de um elemento e colar em outro (Ctrl+Alt+C / Ctrl+Alt+V)
- [ ] **UX-04**: Context menu oferece flip horizontal/vertical, rotate 90°, lock/unlock, send to front/back

### Export

- [ ] **EXP-01**: Usuário pode exportar em formato SVG
- [ ] **EXP-02**: Usuário pode exportar em formato PDF
- [ ] **EXP-03**: Usuário pode exportar PNG com fundo transparente
- [ ] **EXP-04**: Usuário pode controlar qualidade JPEG via slider (1-100%)
- [ ] **EXP-05**: Usuário pode adicionar watermark customizável (texto ou imagem) ao exportar

### Slides & Carrossel

- [ ] **SLIDE-01**: Usuário vê thumbnails com preview real do conteúdo de cada slide
- [ ] **SLIDE-02**: Usuário pode copiar elementos ou fundo de um slide para outro
- [ ] **SLIDE-03**: Usuário pode visualizar carrossel em modo preview/slideshow tela cheia

## v3.0 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Colaboração

- **COLLAB-01**: Real-time collaboration entre múltiplos usuários
- **COLLAB-02**: Cloud storage com sync automático

### Mídia Avançada

- **MEDIA-01**: Export em formato GIF animado
- **MEDIA-02**: Export em formato MP4/vídeo
- **MEDIA-03**: Animações/transições entre slides

### Plataforma

- **PLAT-01**: App mobile nativo (React Native)
- **PLAT-02**: Sistema de accounts/autenticação

## Out of Scope

| Feature | Reason |
|---------|--------|
| Real-time collaboration | Complexidade de infra, single-user suficiente |
| Cloud storage | localStorage + export manual atendem por agora |
| Video/GIF export | Foco em imagens estáticas |
| Mobile app | Web-first |
| OAuth/accounts | Sem necessidade de autenticação |
| AI image generation | Magic Brush já atende parcialmente |
| Self-hosted fonts | Google Fonts CDN via FontFace API é suficiente |
| IE/Safari legacy | Targeting browsers modernos |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| CANVAS-01 | Phase 2 | Complete |
| CANVAS-02 | Phase 2 | Complete |
| CANVAS-03 | Phase 2 | Complete |
| CANVAS-04 | Phase 2 | Complete |
| CANVAS-05 | Phase 2 | Complete |
| CANVAS-06 | Phase 2 | Complete |
| CANVAS-07 | Phase 2 | Complete |
| CANVAS-08 | Phase 2 | Complete |
| TEXT-01 | Phase 3 | Complete |
| TEXT-02 | Phase 3 | Complete |
| TEXT-03 | Phase 3 | Complete |
| TEXT-04 | Phase 3 | Complete |
| TEXT-05 | Phase 3 | Complete |
| IMG-01 | Phase 4 | Complete |
| IMG-02 | Phase 4 | Complete |
| IMG-03 | Phase 4 | Complete |
| IMG-04 | Phase 4 | Pending |
| IMG-05 | Phase 5 | Complete |
| UX-01 | Phase 6 | Complete |
| UX-02 | Phase 6 | Pending |
| UX-03 | Phase 6 | Complete |
| UX-04 | Phase 6 | Pending |
| EXP-01 | Phase 7 | Pending |
| EXP-02 | Phase 7 | Pending |
| EXP-03 | Phase 7 | Pending |
| EXP-04 | Phase 7 | Pending |
| EXP-05 | Phase 7 | Pending |
| SLIDE-01 | Phase 8 | Pending |
| SLIDE-02 | Phase 8 | Pending |
| SLIDE-03 | Phase 8 | Pending |

**Coverage:**
- v2.0 requirements: 30 total
- Mapped to phases: 30
- Unmapped: 0 (100% coverage)

**Notes:**
- Phase 1 (Types & Store Foundation) is a scaffolding phase — it enables TEXT-01/02/05, IMG-01/02/03/05, UX-01/03 by extending types and store actions, but those requirements are formally owned by the phases that deliver the visible UI behavior.

---
*Requirements defined: 2026-03-24*
*Last updated: 2026-03-24 after roadmap creation — all 30 requirements mapped*
