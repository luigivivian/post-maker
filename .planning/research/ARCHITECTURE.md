# Architecture Research

**Domain:** Browser-based visual design editor (Instagram post maker)
**Researched:** 2026-03-24
**Confidence:** HIGH — based on direct codebase analysis

---

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          UI LAYER (React 19)                        │
├────────────┬──────────────┬──────────────────┬──────────────────────┤
│  Sidebar   │ PanelContainer│    Canvas Area   │  PropertiesPanel     │
│  (icons)   │ (panels swap) │ Toolbar+Canvas   │  (element props)     │
│            │               │ +SlideBar        │                      │
└─────┬──────┴───────┬───────┴────────┬─────────┴──────────┬──────────┘
      │              │                │                    │
┌─────▼──────────────▼────────────────▼────────────────────▼──────────┐
│                       HOOKS LAYER                                    │
│  useDragResize  useSmartGuides  useKeyboardShortcuts  useExport      │
│  useBatchExport  useCarouselExport                                   │
└──────────────────────────────┬───────────────────────────────────────┘
                               │
┌──────────────────────────────▼───────────────────────────────────────┐
│                    STORE LAYER (Zustand)                              │
│  useEditorStore: elements[], background, slides[], history[],        │
│  zoom, selectedId/selectedIds, editingId, groups, showGrid          │
└──────────────────────────────┬───────────────────────────────────────┘
                               │
┌──────────────────────────────▼───────────────────────────────────────┐
│              CONSTANTS / TYPES / SERVICES                            │
│  editor.ts  templates.ts  colors.ts  types/editor.ts                │
│  projectStorage.ts  brandPresets.ts                                  │
└──────────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Notes |
|-----------|----------------|-------|
| `App.tsx` | Root layout (4 columns), modal orchestration, toast | Holds `activePanel` local state |
| `Toolbar` | Format selector, zoom controls, undo/redo, export buttons | Accesses store + useExport |
| `Canvas` | Renders elements via DraggableElement, handles marquee selection, smart guides display | Has `canvasRef` that export hooks target via DOM id `editor-canvas` |
| `DraggableElement` | Per-element wrapper, selection ring, resize handles, rotation handle, inline text toggle | Uses useDragResize |
| `ElementContent` | Renders visual for each element type (text, image, shape, sticker) | Stateless renderer |
| `InlineTextEditor` | contentEditable div matching element's style, save-on-blur/Enter | Simple plain-text only, no rich spans |
| `SlideBar` | Slide thumbnail strip at canvas bottom, drag-to-reorder | Thumbnails are CSS gradient-only (no pixel renders) |
| `PropertiesPanel` | Right panel showing properties for selected element type | ~500 lines, type-switches on selectedEl.type |
| `PanelContainer` | Swaps left panels by `activePanel` ID | No state of its own |
| `useEditorStore` | ALL mutable state + actions; single Zustand store ~37 actions | History via JSON deep clone |
| `useDragResize` | Mouse event math for drag + 8-handle resize + rotation | Scale-aware (maps screen px to canvas units) |
| `useSmartGuides` | Computes snap alignment lines when dragging | Mutates in useRef, returns guides array |
| `useExport` | html-to-image wrapper, clears selection, triggers download | Targets DOM by `#editor-canvas` id |

---

## Recommended Project Structure (for v2.0 additions)

```
src/
├── components/
│   ├── canvas/
│   │   ├── Canvas.tsx               # MODIFY: add pan, ruler gutters, zoom-to-mouse
│   │   ├── DraggableElement.tsx     # MODIFY: integrate crop overlay, blend mode pass-through
│   │   ├── InlineTextEditor.tsx     # REPLACE: with RichTextEditor (contentEditable + execCommand)
│   │   ├── RulerOverlay.tsx         # NEW: horizontal + vertical ruler with tick marks
│   │   ├── CanvasViewport.tsx       # NEW: pan/scroll container wrapping canvas div
│   │   ├── CropOverlay.tsx          # NEW: interactive crop mask handles for ImageElement
│   │   ├── PreviewMode.tsx          # NEW: fullscreen slideshow with keyboard nav
│   │   ├── CommandPalette.tsx       # NEW: Ctrl+K floating search over full app
│   │   ├── SlideBar.tsx             # MODIFY: add real thumbnail rendering
│   │   └── ...existing
│   ├── panels/
│   │   ├── PropertiesPanel.tsx      # MODIFY: add blend mode, crop button, style paste
│   │   ├── FontsPanel.tsx           # NEW: Google Fonts browser (lazy-loaded)
│   │   ├── ExportPanel.tsx          # NEW: SVG/PDF/quality/watermark controls
│   │   └── ...existing
│   └── ui/
│       ├── EyedropperButton.tsx     # NEW: wrapper for EyeDropper API
│       └── ...existing
├── hooks/
│   ├── useExport.ts                 # MODIFY: add SVG, PDF, transparent PNG, quality, watermark
│   ├── useKeyboardShortcuts.ts      # MODIFY: add Ctrl+K, Alt+eyedropper, Ctrl+Shift+V (paste style)
│   ├── useZoomPan.ts                # NEW: zoom-to-mouse wheel, pan with Space+drag, bounds
│   ├── useRuler.ts                  # NEW: computes ruler ticks from zoom + scroll offset
│   ├── useCrop.ts                   # NEW: local crop state (cropBox, mouseHandlers for crop mode)
│   ├── useTextRich.ts               # NEW: execCommand wrappers, selection-range tracking
│   ├── useSlideThumb.ts             # NEW: offscreen canvas rendering for slide thumbnails
│   └── ...existing
├── services/
│   ├── exportService.ts             # NEW: SVG/PDF/transparent PNG logic, watermark compositing
│   ├── googleFonts.ts               # NEW: fonts API search, @font-face injection, caching
│   ├── backgroundRemoval.ts         # NEW: @imgly/background-removal wrapper (client-side WASM)
│   └── ...existing
├── store/
│   └── useEditorStore.ts            # MODIFY: add styleClipboard, panOffset, rulers state, curvedText fields
├── types/
│   └── editor.ts                    # MODIFY: extend TextElement (richSpans, textPath), ImageElement (blendMode, cropBox, maskShape)
└── constants/
    └── editor.ts                    # MODIFY: add BLEND_MODES, more filter presets
```

### Structure Rationale

- **canvas/ additions:** All canvas-layer visual overlays stay here — rulers are canvas-layer overlays, not toolbar; crop overlay is rendered inside DraggableElement's coordinate space.
- **hooks/ additions:** Each new interactive mode (crop, pan, rich text) gets its own hook to keep useDragResize from bloating. Hooks own local transient state; store owns persisted state.
- **services/ additions:** Heavy or async operations (export, font loading, WASM background removal) are services, not hooks. Hooks call services; services do not call hooks.
- **store/ modifications:** Only truly persisted or cross-component state goes in the store. Transient drag state stays in useRef inside hooks.

---

## Architectural Patterns

### Pattern 1: Coordinate System Invariant

**What:** All element positions (x, y, width, height) are stored in canvas-space units (0-500 for width, 0-variable for height). Screen pixels are always converted via the scale factor `CANVAS_BASE_SIZE / canvasRef.getBoundingClientRect().width`.

**When to use:** Every mouse handler that produces or consumes position data. Zoom and pan do NOT affect stored element coordinates — they only affect the CSS transform on the canvas wrapper.

**Trade-offs:** Simple and predictable. Scale must be recomputed in every drag handler call. Rulers and snap guides must also operate in canvas-space then render in screen-space.

**Example:**
```typescript
// useDragResize.ts — existing pattern, must be preserved in new hooks
const getScale = () => CANVAS_BASE_SIZE / canvasRef.current.getBoundingClientRect().width
const dx = (ev.clientX - startX) * getScale()
```

**Impact on new features:**
- `useZoomPan`: Pan offset is stored in screen-space (CSS translate) but snap threshold must be adjusted by `1/zoom`.
- `useRuler`: Tick positions = `(scrollOffset + tickValue) * zoom / CANVAS_BASE_SIZE * renderedWidth`.
- `useCrop`: CropBox stored in canvas-space (0-1 normalized or absolute pixels), rendered scaled.

---

### Pattern 2: Store = Persisted Truth, Hooks = Transient Interaction State

**What:** The Zustand store holds everything that must survive a re-render or go into history. In-flight drag coordinates, resize preview dimensions, and crop handle positions live in `useRef` inside hooks and never touch the store until interaction ends.

**When to use:** Any new interactive gesture. Only commit to store (`updateElement`, etc.) on `mouseup`.

**Trade-offs:** Keeps store clean and history correct. Preview updates (like showing resize tooltip) use local `useState` inside the hook.

**Example:**
```typescript
// Existing: useDragResize stores origX/origY in useRef, calls onUpdate only in mousemove
// New useCrop should mirror this — cropBox in useRef, commit on mouseup
const cropState = useRef<CropState | null>(null)
const onUp = () => { onUpdate(el.id, { cropBox: cropState.current.box }); pushHistory('Recortou imagem') }
```

---

### Pattern 3: Action-per-Feature in Store with pushHistory Guard

**What:** Every state mutation that should be undoable calls `pushHistory` before `set`. Read-only queries, zoom, grid toggle, and selection changes do NOT push history (they are ephemeral).

**When to use:** New store actions for v2.0 features.

**Trade-offs:** Predictable undo behavior. Must be deliberate about what deserves a history entry.

**Non-history actions (do NOT push):** `setZoom`, `setPanOffset`, `setRulerState`, `setStyleClipboard`, `selectElement`.

**History actions (MUST push):** `setCropBox`, `setBlendMode`, `applyFont`, `setTextPath`.

---

### Pattern 4: Element Type Extension via Discriminated Union

**What:** `CanvasElement` is a union of `TextElement | ImageElement | ShapeElement | StickerElement`, each with a `type` discriminant. New fields are added to the specific member type, never to `BaseElement`.

**When to use:** Every new per-element property.

**Trade-offs:** TypeScript narrows correctly in renders and PropertiesPanel. Requires `applyDefaults()` in store to backfill missing fields for old saved data.

**Impact on v2.0:**
```typescript
// types/editor.ts additions

export interface TextElement extends BaseElement {
  // ...existing...
  richSpans?: RichSpan[]          // for per-selection styling
  textPath?: 'none' | 'arc' | 'circle' | 'wave'
  textPathRadius?: number
}

export interface ImageElement extends BaseElement {
  // ...existing...
  blendMode?: CSSBlendMode        // CSS mix-blend-mode value
  cropBox?: { x: number; y: number; w: number; h: number }  // canvas-space
  maskShape?: 'none' | 'circle' | 'rounded' | ShapeType
  hasBgRemoved?: boolean
}

export interface RichSpan {
  start: number
  end: number
  bold?: boolean
  italic?: boolean
  underline?: boolean
  color?: string
  fontSize?: number
}
```

---

### Pattern 5: DOM-Targeting Export Must Exclude UI Chrome

**What:** `html-to-image` captures the `#editor-canvas` DOM node. Any element rendered inside that div appears in the export. Selection rings, resize handles, guides, and overlays use `pointerEvents: none` + `zIndex` but must also be excluded from export.

**When to use:** Every new canvas overlay (rulers, crop overlay, command palette must NOT be inside `#editor-canvas`).

**Trade-offs:** Rulers and overlays are positioned outside `#editor-canvas` in the viewport wrapper. Crop handles can be inside but must be visually hidden before export (mirror the existing `selectElement(null)` before export pattern).

**For new Export Panel features (SVG/PDF):**
- SVG export: cannot use html-to-image. Must serialize elements to SVG manually or use `toSvg` from html-to-image (exists but has font embedding limits).
- PDF export: use `jsPDF` + canvas PNG compositing. Add as optional import.
- Transparent PNG: `toPng` already supports it — just avoid a white background fill.

---

## Data Flow

### Element Update Flow (existing, must be preserved)

```
User drags element
    |
DraggableElement.onMouseDown
    |
useDragResize — mousemove in window listener
    |
onUpdate(id, {x, y}) — prop callback → Canvas.handleUpdate
    |
updateElement(id, updates) — store action
    |
set({ elements: elements.map(...) }) — Zustand set
    |
React re-render — DraggableElement reads el.x, el.y from store
```

### History Flow (existing)

```
User action (addElement, updateElement via Panel, etc.)
    |
pushHistory() → deepClone current {background, elements}
    |
set({ history: [...], historyIndex: N })
    |
Undo: set({ elements: history[N].elements, historyIndex: N-1 })
```

**Key insight for v2.0:** `pushHistory` only snapshots `background` and `elements`. New store fields (panOffset, rulers, zoom, styleClipboard) are NOT in history — this is correct. Do not include them.

### Rich Text Inline Edit Flow (new)

```
User double-clicks text element
    |
setEditingId(el.id) — store action
    |
DraggableElement renders RichTextEditor instead of ElementContent
    |
User applies Ctrl+B → document.execCommand('bold') on selection
    |
MutationObserver or input event → parse DOM to RichSpan[] array
    |
On blur/Enter/Escape → updateElement(id, { text: ..., richSpans: [...] })
    + pushHistory('Editou texto')
```

### Slide Thumbnail Flow (new)

```
slide.background + slide.elements (from store)
    |
useSlideThumb → offscreen <canvas> via html-to-image toCanvas()
    |
cache as dataURL in Map<slideId, string>
    |
SlideBar renders <img src={thumbCache.get(id)} />
    |
Invalidate cache on slide content change (debounced)
```

### Command Palette Flow (new)

```
User presses Ctrl+K
    |
useKeyboardShortcuts → store.setCommandPaletteOpen(true)
    |
CommandPalette renders as fixed overlay (z-index 9999, outside #editor-canvas)
    |
User types → fuzzy filter over ACTION_REGISTRY (static array of {label, shortcut, action})
    |
User selects → action() called → dispatches store actions or panel navigation
    |
onClose → store.setCommandPaletteOpen(false)
```

### Pan/Zoom Flow (new)

```
User scrolls wheel on canvas wrapper
    |
useZoomPan.onWheel → compute new zoom + pan offset to zoom toward cursor
    |
setState({ zoom, panOffset }) — LOCAL state in CanvasViewport, NOT store
    |
<div style={{ transform: `scale(${zoom}) translate(${panX}px, ${panY}px)` }}>
    contains #editor-canvas
    |
RulerOverlay reads zoom + panOffset to compute tick positions
    |
Only persist zoom in store (existing store.setZoom) on scroll end
```

---

## Integration Points for v2.0 Features

### Canvas: Zoom Controls + Rulers + Pan

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `CanvasViewport.tsx` | NEW wrapper div | Wraps the existing `<div style={{transform: scale(zoom)}}>` in Canvas.tsx. Owns panOffset state. |
| `RulerOverlay.tsx` | NEW | Positioned outside #editor-canvas in CanvasViewport. Reads zoom + panOffset from context/props. |
| `useZoomPan.ts` | NEW | `onWheel` handler attached to CanvasViewport. Calls `store.setZoom` as side effect. |
| `Canvas.tsx` | MODIFY | Extract zoom wrapper div to CanvasViewport. Pass onSnap threshold adjusted by 1/zoom. |
| `useDragResize.ts` | MODIFY | Accept zoom as param to adjust snap threshold (currently hardcoded ~5px threshold in useSmartGuides). |

### Text: Rich Inline Editing

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `RichTextEditor.tsx` | NEW replaces InlineTextEditor | Renders inside DraggableElement when editingId === el.id AND el.type === 'text'. Uses contentEditable with execCommand. |
| `useTextRich.ts` | NEW | Wraps document.execCommand, getSelection, parseDOM→RichSpan[]. Called inside RichTextEditor. |
| `TextElement` type | MODIFY | Add `richSpans?: RichSpan[]` field. |
| `ElementContent` | MODIFY | Render rich spans when richSpans present (map spans to `<span>` with inline styles). |
| `applyDefaults()` in store | MODIFY | Add `richSpans: []` default for text elements. |

**Warning:** `document.execCommand` is deprecated but still universally supported in 2026 (no replacement for contentEditable rich editing). Mark for future migration to `InputEvent.data` + manual state if needed.

### Images: Crop/Mask + Blend Modes

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `CropOverlay.tsx` | NEW | Renders inside DraggableElement coordinate space when `cropMode === el.id`. 8 crop handles + dark mask. |
| `useCrop.ts` | NEW | Manages crop handle drag state. Commits normalized cropBox to store on mouseup. |
| `ImageElement` type | MODIFY | Add `cropBox`, `maskShape`, `blendMode` fields. |
| `ElementContent` | MODIFY | Apply `objectPosition` + `clip-path` from cropBox. Apply `mix-blend-mode` from blendMode. |
| `PropertiesPanel` | MODIFY | Add blend mode dropdown, "Recortar" button to enter crop mode, mask shape selector. |
| `store` | MODIFY | Add `cropModeId: string | null` state + `setCropMode` action. |

### Images: Background Removal

| Service | New vs Modified | Integration |
|---------|-----------------|-------------|
| `backgroundRemoval.ts` | NEW service | Wraps `@imgly/background-removal`. Accepts dataURL, returns dataURL with transparent BG. Lazy-imported (WASM ~5MB). |
| `ImagePanel.tsx` | MODIFY | "Remover fundo" button → calls service → updates el.src with result → pushHistory. |
| Store | No change | Result just replaces `el.src`. |

**Constraint:** @imgly/background-removal downloads a WASM model on first use (~5MB). Must show loading state and only import lazily (`import()`).

### UX: Command Palette

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `CommandPalette.tsx` | NEW | Fixed overlay in App.tsx (not inside Canvas). Reads `commandPaletteOpen` from store. |
| `useKeyboardShortcuts.ts` | MODIFY | Add `Ctrl+K` binding → `store.setCommandPaletteOpen(true)`. |
| `useEditorStore` | MODIFY | Add `commandPaletteOpen: boolean` + `setCommandPaletteOpen` action. |
| `ACTION_REGISTRY` | NEW constant | Static array of all commands with labels, shortcuts, actions. Referenced by both `CommandPalette` and `ShortcutsModal`. |

### UX: Eyedropper

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `EyedropperButton.tsx` | NEW | Wraps `window.EyeDropper` API. Callback returns hex string. |
| `PropertiesPanel` | MODIFY | Add eyedropper icon button next to color inputs. |
| Browser support | CAUTION | EyeDropper API is Chrome/Edge only as of 2026. Must feature-detect and hide button on unsupported browsers. |

### UX: Copy/Paste Style

| Hook | New vs Modified | Integration |
|------|-----------------|-------------|
| `useEditorStore` | MODIFY | Add `styleClipboard: Partial<CanvasElement> | null` state + `copyStyle()` / `pasteStyle()` actions. |
| `useKeyboardShortcuts.ts` | MODIFY | Add `Ctrl+Alt+C` (copy style) and `Ctrl+Alt+V` (paste style) bindings. |
| `ContextMenu.tsx` | MODIFY | Add "Copiar estilo" / "Colar estilo" menu items. |

### Export: SVG, PDF, Transparent PNG, Quality, Watermark

| Service/Hook | New vs Modified | Integration |
|-------------|-----------------|-------------|
| `exportService.ts` | NEW | Encapsulates all export variants. PNG/JPG delegates to html-to-image. SVG uses `toSvg`. PDF uses jsPDF + PNG compositing. Watermark overlaid as canvas 2D layer after capture. |
| `useExport.ts` | MODIFY | Delegates to exportService. Adds `exportSvg()`, `exportPdf()`, `exportPng(transparent: boolean)`. |
| `ExportPanel.tsx` | NEW | Floating panel or modal with: format selector (PNG/JPG/SVG/PDF), quality slider (JPEG 1-100), resolution (1x/2x/3x/custom DPI), watermark text + position. |
| `Toolbar.tsx` | MODIFY | Add "Exportar" button opening ExportPanel instead of inline PNG/JPG buttons. |

### Slides: Real Thumbnails + Copy Between Slides + Preview Mode

| Component/Hook | New vs Modified | Integration |
|----------------|-----------------|-------------|
| `useSlideThumb.ts` | NEW | Uses html-to-image `toCanvas()` on an offscreen render. Debounced (500ms). Stores results in `Map<id, string>`. |
| `SlideBar.tsx` | MODIFY | Import useSlideThumb. Replace CSS-gradient-only thumbnails with `<img>` elements from cache. Show skeleton while rendering. |
| `copySlideContent()` action | NEW in store | Copies background + elements from slide at index A to index B. |
| `PreviewMode.tsx` | NEW | Fixed fullscreen overlay with arrow key navigation through slides. Renders each slide by temporarily mounting an invisible Canvas. |
| `App.tsx` | MODIFY | Add `showPreview` state → render `<PreviewMode>` when true. |

---

## Anti-Patterns

### Anti-Pattern 1: Putting Transient Drag State in the Store

**What people do:** Storing `dragging: boolean`, `resizeDims: {w, h}`, `cropHandlePos: {x, y}` in Zustand during mouse interactions.

**Why it's wrong:** Triggers Zustand re-renders on every `mousemove` (60fps), causing full element list re-render. Also pollutes history if accidentally included.

**Do this instead:** Use `useRef` for in-flight state (existing pattern in useDragResize), `useState` for preview UI only within the hook component, `useRef + requestAnimationFrame` if smooth animation is needed.

---

### Anti-Pattern 2: Rendering Overlays Inside #editor-canvas

**What people do:** Adding rulers, command palette, crop UI chrome inside the `#editor-canvas` div.

**Why it's wrong:** html-to-image captures everything inside that div. Export will include editor chrome in the output image.

**Do this instead:** All editor UI overlays (rulers, guides, command palette, zoom % label) go OUTSIDE #editor-canvas in sibling or parent divs. Only actual design content (elements, background, grid lines that should export) go inside.

---

### Anti-Pattern 3: Calling pushHistory on Every updateElement

**What people do:** Adding `pushHistory` to `updateElement` directly so every change is recorded.

**Why it's wrong:** `updateElement` is called on every mouse move during drag/resize (60fps). History would fill instantly with 50 identical frames. All real undo granularity is lost.

**Do this instead:** `updateElement` stays history-free. `pushHistory` is called only in the action that initiates the gesture (e.g., `addElement`, `batchUpdateElements`) or at the end of an interaction. For new features, call `pushHistory` on commit (mouseup), not on preview (mousemove).

---

### Anti-Pattern 4: Importing Heavy Libraries at Module Level

**What people do:** `import { removeBackground } from '@imgly/background-removal'` at the top of ImagePanel.tsx.

**Why it's wrong:** @imgly/background-removal is ~5MB WASM. Vite will bundle it eagerly, inflating initial load time for all users even if they never use background removal.

**Do this instead:**
```typescript
// backgroundRemoval.ts — lazy service
export async function removeBackground(src: string): Promise<string> {
  const { removeBackground: removeBg } = await import('@imgly/background-removal')
  return removeBg(src)
}
```

Same applies to jsPDF for PDF export.

---

### Anti-Pattern 5: Slide Thumbnails via Full Canvas Mount

**What people do:** Rendering an actual off-screen `<Canvas>` component for each slide thumbnail.

**Why it's wrong:** Each Canvas mount creates React subtrees with full Zustand subscriptions. 10 slides = 10 hidden canvases updating on every edit.

**Do this instead:** Use `html-to-image`'s `toCanvas()` function on a single temporary DOM node per thumbnail render. Render to an offscreen div, capture, unmount. Use debouncing (500ms) and only re-render thumbnails when slide content actually changes (compare slide.id + elements.length as cheap invalidation key before full re-render).

---

## Build Order (Dependency-Aware)

The suggested sequence based on integration dependencies:

```
Phase 1: Type System + Store Extensions (no UI, unblocks all other work)
  - Extend TextElement, ImageElement in types/editor.ts
  - Add styleClipboard, commandPaletteOpen, cropModeId, panOffset to store
  - Add applyDefaults() entries for new fields
  - Extend useKeyboardShortcuts with new bindings (Ctrl+K, Ctrl+Alt+C/V)

Phase 2: Canvas Infrastructure (zoom/pan/rulers — self-contained)
  - useZoomPan hook
  - CanvasViewport component (extract + extend Canvas zoom wrapper)
  - RulerOverlay component
  - Adjust useDragResize snap threshold for zoom

Phase 3: Rich Text Editing (high user value, self-contained)
  - RichSpan type + ElementContent span rendering
  - RichTextEditor component (replaces InlineTextEditor)
  - useTextRich hook

Phase 4: Google Fonts (independent, builds on Phase 3)
  - googleFonts.ts service (API search + @font-face injection)
  - FontsPanel component

Phase 5: Image Tools (crop + blend modes, no external deps)
  - useCrop hook
  - CropOverlay component
  - ImageElement type extensions + ElementContent rendering
  - PropertiesPanel additions (blend mode, crop button)

Phase 6: UX Tools (command palette, eyedropper, copy style)
  - ACTION_REGISTRY constant
  - CommandPalette component
  - EyedropperButton component
  - store: copyStyle/pasteStyle actions
  - ContextMenu additions

Phase 7: Export Expansion (builds on Phase 2 for reliable canvas bounds)
  - exportService.ts (SVG, PDF, quality, watermark)
  - ExportPanel component
  - Modify Toolbar

Phase 8: Slides Enhancement (thumbnails + copy + preview)
  - useSlideThumb hook
  - SlideBar thumbnail rendering
  - store: copySlideContent action
  - PreviewMode component

Phase 9: Background Removal (isolated, lazy-loaded WASM)
  - backgroundRemoval.ts service
  - ImagePanel button + loading state
```

**Rationale for ordering:**
- Phase 1 (types + store) is the foundation: every other phase adds new type fields and store actions. Doing it first avoids mid-phase type conflicts.
- Phase 2 (zoom/pan/rulers) is second because pan offset and zoom-to-mouse affect the coordinate math that crop handles (Phase 5) must also respect.
- Phases 3-4 (text) are independent of canvas infrastructure changes and can deliver value early.
- Phase 5 (image tools) depends on Phase 2's coordinate system being stable.
- Phase 6 (UX) is additive — can be done at any point after Phase 1.
- Phase 7 (export) should come after canvas is stable (Phase 2) to avoid ruler chrome leaking into exports.
- Phase 8 (slides) is last because thumbnail rendering depends on export infrastructure (html-to-image toCanvas).
- Phase 9 (bg removal) is fully isolated via lazy import and can be done any time after Phase 5 (ImageElement type extended).

---

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 1-50 elements/slide | Current JSON deep clone history is fine |
| 50-100 elements/slide | JSON clone history starts lagging on undo; consider structural sharing (Immer) |
| 100+ elements/slide | Virtualize DraggableElement render with visibility checks; switch history to Immer patches |
| 10+ slides | Slide thumbnail re-rendering becomes expensive; debounce + Web Worker for offscreen canvas |
| Future: cloud sync | Replace localStorage in projectStorage.ts with API calls; store serialization format is already clean JSON |

**First bottleneck observed in current code:** History `JSON.parse/stringify` deep clone on every `addElement`, `updateElement` (batch). At ~50 elements with rich image src (dataURLs), each clone can be 2-5MB. Mitigate by excluding `src` from history (store as ref, not inline) — but this is a bigger refactor.

---

## Sources

- Direct source analysis: `src/store/useEditorStore.ts`, `src/components/canvas/Canvas.tsx`, `src/components/canvas/DraggableElement.tsx`, `src/components/canvas/InlineTextEditor.tsx`, `src/hooks/useDragResize.ts`, `src/hooks/useSmartGuides.ts`, `src/hooks/useExport.ts`, `src/types/editor.ts`, `src/App.tsx`
- Project context: `.planning/PROJECT.md`
- html-to-image API: toSvg, toPng, toJpeg, toCanvas are all available — HIGH confidence from existing useExport.ts usage
- EyeDropper API browser support: Chrome 95+, Edge 95+, Firefox not supported as of 2026 — feature-detect required (MEDIUM confidence, verify at implementation time)
- @imgly/background-removal: client-side WASM library, known 5MB model download — HIGH confidence from project constraints doc
- document.execCommand for contentEditable: deprecated in spec but universally functional in modern browsers in 2026 — MEDIUM confidence, acceptable for this use case

---

*Architecture research for: Post Maker v2.0 — Professional Editor Features*
*Researched: 2026-03-24*
