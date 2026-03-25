# Post Maker — Roadmap

## Overview

Milestone v2.0 elevates Post Maker to professional-grade by adding canvas precision controls, rich inline text editing, image power tools, UX productivity shortcuts, expanded export formats, and polished slide management. Eight phases execute in dependency order: the type/store foundation enables all subsequent work; canvas infrastructure makes coordinate math correct for everything that follows; text and image tools build on that foundation; background removal is isolated by its WASM architecture; UX tools come after features exist to command; export validates all visual effects; slides close out by depending on the export pipeline.

## Milestones

- 📋 **v2.0 Editor Profissional** - Phases 1-8 (planned)

## Phases

- [x] **Phase 1: Types & Store Foundation** - Extend types and store actions to unblock all subsequent phases (completed 2026-03-25)
- [x] **Phase 2: Canvas Infrastructure** - Zoom, pan, rulers, snap-to-grid, bounds checking (completed 2026-03-25)
- [ ] **Phase 3: Rich Text & Google Fonts** - Per-selection inline styling and expanded font library
- [ ] **Phase 4: Image Power Tools** - Crop, mask, blend modes, filter presets
- [ ] **Phase 5: Background Removal** - Client-side WASM background removal with progress feedback
- [ ] **Phase 6: UX Productivity** - Command palette, eyedropper, copy/paste style, complete context menu
- [ ] **Phase 7: Export Expansion** - SVG, PDF, transparent PNG, JPEG quality, watermark, custom resolution
- [ ] **Phase 8: Slides Enhancement** - Real thumbnails, copy between slides, fullscreen preview mode

## Phase Details

### Phase 1: Types & Store Foundation
**Goal**: All new type fields and store actions exist so every subsequent phase can build on stable scaffolding
**Depends on**: Nothing (first phase)
**Requirements**: (foundation phase — enables TEXT-01, TEXT-02, TEXT-05, IMG-01, IMG-02, IMG-03, IMG-05, UX-01, UX-03)
**Success Criteria** (what must be TRUE):
  1. TextElement type includes richSpans field and textPath configuration without TypeScript errors anywhere in the codebase
  2. ImageElement type includes blendMode, cropBox, maskShape, and hasBgRemoved fields with correct defaults via applyDefaults()
  3. Zustand store exposes styleClipboard, commandPaletteOpen, cropModeId, and panOffset fields with initial values
  4. Keyboard shortcut stubs for Ctrl+K, Ctrl+Alt+C, Ctrl+Alt+V are wired but no-op — pressing them does not throw errors
**Plans:** 2/2 plans complete
Plans:
- [x] 01-01-PLAN.md — Types, store fields, actions, applyDefaults, and tests
- [x] 01-02-PLAN.md — Keyboard shortcut stubs and tests

### Phase 2: Canvas Infrastructure
**Goal**: Users can navigate the canvas at any zoom level with precise snapping and element bounds control
**Depends on**: Phase 1
**Requirements**: CANVAS-01, CANVAS-02, CANVAS-03, CANVAS-04, CANVAS-05, CANVAS-06, CANVAS-07, CANVAS-08
**Success Criteria** (what must be TRUE):
  1. User can zoom in/out via +/- toolbar buttons with a percentage indicator visible at all times, and reset to 100% with Ctrl+0
  2. User can zoom toward the mouse cursor using Ctrl+Scroll without elements jumping to unexpected positions
  3. User can pan the canvas by holding Space and dragging, or using middle mouse button, at any zoom level
  4. Pixel rulers appear along the top and left edges of the canvas and update their tick marks as zoom changes; user can drag guide lines from the rulers onto the canvas
  5. Elements snap to a grid when dragged and cannot be dragged completely outside the canvas boundary; distance labels appear when elements align
**Plans:** 3/3 plans complete
Plans:
- [x] 02-01-PLAN.md — Foundation: types, store, coordinate math, Canvas.tsx restructure, zoom/pan, ZoomToolbar
- [x] 02-02-PLAN.md — Rulers with zoom-aware tick marks and custom guides via drag-from-ruler
- [x] 02-03-PLAN.md — Grid/guide snap integration, bounds checking, distance labels
**UI hint**: yes

### Phase 3: Rich Text & Google Fonts
**Goal**: Users can apply per-character styling within text elements and choose from hundreds of Google Fonts
**Depends on**: Phase 1
**Requirements**: TEXT-01, TEXT-02, TEXT-03, TEXT-04, TEXT-05
**Success Criteria** (what must be TRUE):
  1. User can select a word inside a text element and press Ctrl+B to bold only that word, leaving the rest of the text unchanged
  2. User can select a range and apply italic or underline independently; the styling persists across undo/redo without data loss
  3. User can open a fonts panel, type a search query, see matching Google Fonts rendered in their own typeface, and click one to apply it to the selected text element
  4. The selected Google Font loads visually within 2 seconds on a standard connection and is present in exported images
  5. User can apply a curved/arc path to a text element and see the text flow along that curve on the canvas
**Plans:** 2/3 plans executed
Plans:
- [x] 03-01-PLAN.md — Rich text store actions, ElementContent span rendering, InlineTextEditor upgrade, FloatingRichToolbar
- [x] 03-02-PLAN.md — Google Fonts data, FontsPanel with search/categories/recent, FontFace loader, sidebar integration
- [ ] 03-03-PLAN.md — SVG text-on-path rendering, Texto Curvo controls in PropertiesPanel
**UI hint**: yes

### Phase 4: Image Power Tools
**Goal**: Users can crop, mask, blend, and apply Instagram-style filter presets to image elements
**Depends on**: Phase 2
**Requirements**: IMG-01, IMG-02, IMG-03, IMG-04
**Success Criteria** (what must be TRUE):
  1. User can enter crop mode on an image, drag handles to select a region with optional aspect ratio lock, and confirm to apply the non-destructive crop
  2. User can select a mask shape (circle, star, heart, etc.) for an image element and see the image clipped to that shape on the canvas and in exports
  3. User can select a blend mode from a dropdown on an image element and see it composite visually with layers beneath it in real time
  4. User can apply a named filter preset (e.g., "Clarendon", "Gingham") and see a live before/after preview; the preset is reflected correctly in exports
**Plans**: TBD
**UI hint**: yes

### Phase 5: Background Removal
**Goal**: Users can remove the background from an image element client-side with visual progress feedback
**Depends on**: Phase 4
**Requirements**: IMG-05
**Success Criteria** (what must be TRUE):
  1. User can click "Remover fundo" on an image element and see a progress indicator (0-100%) while the WASM model processes the image
  2. After processing completes, the image background is removed and the element shows the subject on a transparent background without leaving the editor
  3. The background removal runs without freezing the browser tab; other editing actions remain responsive during processing
**Plans**: TBD
**UI hint**: yes

### Phase 6: UX Productivity
**Goal**: Users can discover and execute any editor action through a command palette and work faster with style copy, eyedropper, and a complete context menu
**Depends on**: Phase 1
**Requirements**: UX-01, UX-02, UX-03, UX-04
**Success Criteria** (what must be TRUE):
  1. User can press Ctrl+K to open a command palette, type a partial action name, and execute it (e.g., "espelhar", "exportar") without using the mouse
  2. User can activate the eyedropper tool, click any pixel on the canvas, and have that color applied to the currently selected element's fill or text color
  3. User can press Ctrl+Alt+C on one element to copy its style and Ctrl+Alt+V on another element to paste all style properties (font, color, size, effects) onto it
  4. Right-clicking an element shows a complete context menu with flip horizontal/vertical, rotate 90°, lock/unlock toggle, and send to front/back options that all function correctly
**Plans**: TBD
**UI hint**: yes

### Phase 7: Export Expansion
**Goal**: Users can export in multiple formats with full control over quality, transparency, watermark, and resolution
**Depends on**: Phase 3, Phase 4
**Requirements**: EXP-01, EXP-02, EXP-03, EXP-04, EXP-05
**Success Criteria** (what must be TRUE):
  1. User can export the canvas as an SVG file that opens correctly in a browser and preserves text, shapes, and images (scoped as web-embedding SVG, not Illustrator-portable)
  2. User can export a multi-page PDF where each slide occupies one page at the canvas aspect ratio
  3. User can export a PNG with a transparent background when the canvas background is set to "none/transparent"
  4. User can drag a quality slider (1-100%) before exporting JPEG and see an estimated file size update in real time
  5. User can enter custom watermark text or upload a watermark image and position it before export; it appears on all exported images
**Plans**: TBD
**UI hint**: yes

### Phase 8: Slides Enhancement
**Goal**: Users see real content previews of each slide in the slide bar, can copy content between slides, and can run a fullscreen slideshow preview
**Depends on**: Phase 7
**Requirements**: SLIDE-01, SLIDE-02, SLIDE-03
**Success Criteria** (what must be TRUE):
  1. Each slide in the slide bar shows a thumbnail that reflects the actual content of that slide, including text, images, and background
  2. User can right-click a slide and choose to copy its background or selected elements to another slide in the same project
  3. User can enter fullscreen preview mode and navigate between slides with arrow keys; pressing Escape returns to the editor
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Types & Store Foundation | 2/2 | Complete   | 2026-03-25 |
| 2. Canvas Infrastructure | 3/3 | Complete   | 2026-03-25 |
| 3. Rich Text & Google Fonts | 2/3 | In Progress|  |
| 4. Image Power Tools | 0/TBD | Not started | - |
| 5. Background Removal | 0/TBD | Not started | - |
| 6. UX Productivity | 0/TBD | Not started | - |
| 7. Export Expansion | 0/TBD | Not started | - |
| 8. Slides Enhancement | 0/TBD | Not started | - |
