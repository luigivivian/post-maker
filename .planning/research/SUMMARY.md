# Project Research Summary

**Project:** Post Maker v2.0 — Editor Profissional
**Domain:** Browser-based visual design editor (Instagram/social media focus)
**Researched:** 2026-03-24
**Confidence:** HIGH

## Executive Summary

Post Maker v2.0 is a professional-grade browser-based design editor targeting Instagram content creators. The existing codebase (React 19, TypeScript, Zustand, html-to-image, Framer Motion) is solid and validated — the v2.0 milestone adds professional features layered on top of an already working editor rather than building from scratch. Research across stack, features, architecture, and pitfalls consistently confirms that the highest-value additions are: canvas zoom/pan infrastructure, rich inline text editing, image power tools (crop, blend modes, background removal), and expanded export options.

The recommended approach is to treat canvas zoom/pan as the foundational phase because it introduces a second coordinate space (screen vs. canvas-logical) that every subsequent interactive feature must respect. Getting coordinate math right once — via a single `screenToCanvas()` utility — prevents cascading bugs in drag, resize, snap, and export. After the coordinate foundation is stable, text richness and image tools can proceed in parallel tracks. Export expansion comes last, after the canvas is stable, to avoid capturing editor chrome or wrong zoom levels in outputs.

The two highest-severity risks are: (1) implementing rich inline text editing via the browser's `execCommand` path, which generates inconsistent cross-browser markup that cannot be cleanly serialized into the Zustand history model — a run-based data model (`RichSpan[]`) is mandatory from day one; and (2) storing base64 image data URLs directly in history entries, which causes memory explosion at scale (3 slides + images = 250MB+ heap with 50 undo entries) — an image registry pattern (ID → dataURL, never cloned) must be introduced when image tools are built.

## Key Findings

### Recommended Stack

The existing stack requires no replacement. Six new npm packages are needed for v2.0, plus three features implemented without any new library. The additions are intentionally lean: total eager bundle impact is ~33 KB; heavy items (jsPDF at ~100 KB, @imgly/background-removal WASM at ~40 MB runtime) are lazy-loaded only on user action.

See `.planning/research/STACK.md` for full dependency analysis and alternatives considered.

**New dependencies:**
- `react-zoom-pan-pinch` ^3.7.0: zoom + pan wrapper for canvas — no external deps, `react: "*"` peer dep covers React 19, ~9 KB eager
- `react-image-crop` ^11.0.10: interactive crop UI — <5 KB, zero deps, actively maintained, lazy-loaded
- `react-curved-text` ^3.0.1: SVG-based text-on-path — ~3 KB, inactive but SVG `textPath` spec is stable
- `kbar` ^0.1.0-beta.48: Ctrl+K command palette — ~15 KB eager, headless, React >=16 peer dep
- `use-eye-dropper` ^1.7.2: EyeDropper API hook with fallback — ~1 KB, Chromium-only with feature guard
- `jspdf` ^4.2.1: PDF export via PNG compositing — ~100 KB lazy, 2.2M weekly downloads
- `@imgly/background-removal` ^1.7.0 + `onnxruntime-web` (exact dev version): client-side WASM background removal — 40 MB model fetched at runtime, lazy-loaded, AGPL licensed

**No new library needed for:** rulers (custom SVG, ~100 lines), Google Fonts loading (native FontFace API hook), SVG export (custom serializer), transparent PNG export (existing html-to-image option), JPEG quality control (existing html-to-image option), blend modes (CSS `mix-blend-mode`), filter presets (CSS `filter` combinations), slide thumbnails (existing html-to-image on offscreen target).

**Critical Vite config change:** `@imgly/background-removal` requires `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` headers. The `require-corp` policy can block Google Fonts CDN — use `credentialless` as an alternative COEP value and test carefully.

### Expected Features

See `.planning/research/FEATURES.md` for full feature table with complexity ratings and dependency graph.

**Must have (table stakes — product feels incomplete without these):**
- Zoom controls UI (buttons, percent display, fit/fill) — store has state but no UI
- Zoom-to-mouse (Ctrl+wheel) and canvas pan (Space+drag or middle mouse)
- Snap-to-grid with visual feedback during drag
- Bounds checking (prevent elements dragging off-canvas)
- Context menu: flip, rotate 90, lock, copy, paste, send to front/back (partial impl exists)
- Copy/paste style (Ctrl+Alt+C / Ctrl+Alt+V) — format painter pattern
- Rich inline text editing (per-selection bold/italic/underline) — current is all-or-nothing
- Image crop tool with drag handles and aspect ratio lock
- Real slide thumbnails (current SlideBar shows blank placeholders)
- PNG transparent background export and JPEG quality slider

**Should have (differentiators):**
- Google Fonts integration (search + preview + on-demand load — 23 fonts is limiting)
- Image blend modes (`mix-blend-mode` CSS — near-zero effort)
- Image filter presets (Instagram-style named presets built from existing filter sliders)
- Background removal (AI, client-side via @imgly — "magical" feature)
- Command palette (Ctrl+K — Figma/Notion users expect it)
- Eyedropper color picker (Chromium-only with feature detect + fallback)
- Copy background/elements between slides
- Slide preview mode (fullscreen slideshow)
- PDF export (jsPDF + PNG compositing)
- Custom resolution export (html-to-image pixelRatio)
- Watermark on export

**Defer to future milestone:**
- Text-on-path / curved text (requires switching text elements from HTML div to inline SVG — major architecture change)
- True portable SVG export (needs custom serializer per element type, Illustrator-compatible)
- Rulers with draggable guide lines (high coordinate math complexity, lower ROI for Instagram use case)
- Real-time collaboration, cloud storage, video/GIF export, mobile editing (anti-features for this milestone)

### Architecture Approach

The architecture follows four clear layers: UI components → hooks → Zustand store → constants/types/services. The existing patterns are sound and must be preserved: all element positions in canvas-space units (not screen pixels), transient drag state in `useRef` inside hooks (never in the store), `pushHistory` called only at gesture end (not on every mousemove), and element types extended via discriminated union with `applyDefaults()` backfilling new fields for old data.

See `.planning/research/ARCHITECTURE.md` for component-level integration table and data flow diagrams.

**Major new components:**
1. `CanvasViewport.tsx` — NEW wrapper div owning panOffset state; contains zoom transform; zoom goes here, NOT on `#editor-canvas` itself
2. `RulerOverlay.tsx` — NEW; positioned outside `#editor-canvas` so it never appears in exports
3. `RichTextEditor.tsx` — REPLACES `InlineTextEditor.tsx`; uses run-based `RichSpan[]` data model
4. `CropOverlay.tsx` — NEW; renders crop handles inside DraggableElement coordinate space
5. `CommandPalette.tsx` — NEW fixed overlay in `App.tsx`, outside `#editor-canvas`
6. `PreviewMode.tsx` — NEW fullscreen slideshow overlay
7. `ExportPanel.tsx` — NEW panel/modal consolidating all export options
8. `googleFonts.ts` service — font API search + FontFace injection + caching
9. `backgroundRemoval.ts` service — lazy-loaded WASM wrapper
10. `exportService.ts` — SVG/PDF/quality/watermark logic

**Key pattern to preserve:** Anything rendered inside `#editor-canvas` appears in exports. Rulers, command palette, zoom labels, and all editor chrome must live in sibling/parent divs outside that node.

### Critical Pitfalls

See `.planning/research/PITFALLS.md` for all 12 pitfalls with recovery costs and phase mapping.

1. **Zoom breaks all coordinate math** — Every mouse event handler reads raw DOM pixel offsets. After zoom via CSS `transform: scale()`, those offsets are wrong. Prevention: introduce `screenToCanvas(x, y, zoom, offset)` utility in Phase 1 of canvas work; every existing handler (useDragResize, marquee, smart guides, context menu) must go through it. Recovery cost if discovered late: HIGH.

2. **html-to-image silently drops CSS blend modes and external fonts in exports** — `mix-blend-mode` compositing is not preserved in foreignObject serialization; Google Fonts URLs are blocked by same-origin restrictions during SVG data URI processing. Prevention: always test export immediately when adding any visual effect CSS; await `document.fonts.ready` before every capture call; inline fonts as base64 data URIs for exports. Recovery cost: MEDIUM.

3. **Rich text contenteditable diverges from data model** — `document.execCommand` generates inconsistent cross-browser markup (`<b>`, `<strong>`, `<span style=...>` all mixed). History via JSON.stringify cannot serialize DOM state. Prevention: use a `RichSpan[]` run-based data model from day one; render as `<span>` elements with inline styles; implement cursor/selection tracking in React state. Recovery cost if entrenched: HIGH.

4. **Background removal WASM blocks main thread** — `@imgly/background-removal` defaults to main-thread execution; freezes tab for 3-10 seconds on first use. Prevention: use Web Worker via the library's worker configuration from day one; show progress bar (library fires 0-100% events); set COEP/COOP headers in Vite config. Recovery cost: MEDIUM.

5. **History memory explosion with slides and image data URLs** — JSON deep clone of `slides[]` containing base64 image data URLs: 3 slides × 5 images × 50 history entries = 250-1000 MB heap. Prevention: introduce image registry (`Map<id, dataURL>`) in the image tools phase; history entries store IDs only, never pixel data. Recovery cost if deferred: HIGH.

6. **Zoom level contaminates html-to-image export** — CSS `transform: scale()` on the canvas element is captured by html-to-image. Prevention: apply zoom transform ONLY to the outer `CanvasViewport` wrapper, not to `#editor-canvas` itself; verify export output at zoom 0.5, 1.0, and 2.0 immediately after implementing zoom. Recovery cost: LOW if architecture is correct from start.

## Implications for Roadmap

Based on combined research, the dependency graph forces a specific ordering. Canvas coordinate infrastructure must come before image tools; image types must be extended before background removal; export must come after canvas is stable.

### Phase 1: Types + Store Foundation
**Rationale:** Every subsequent phase adds new type fields and store actions. A foundation phase unblocks all parallel work and prevents mid-phase type conflicts. Zero visible UI output — this is scaffolding only.
**Delivers:** Extended `TextElement` (richSpans, textPath), `ImageElement` (blendMode, cropBox, maskShape, hasBgRemoved), new store fields (styleClipboard, commandPaletteOpen, cropModeId, panOffset), applyDefaults() entries, keyboard shortcut stubs (Ctrl+K, Ctrl+Alt+C/V).
**Addresses:** Foundation for all FEATURES.md items.
**Avoids:** Mid-phase type conflicts; ensures discriminated union extension is done once.
**Research flag:** None — standard patterns, no research phase needed.

### Phase 2: Canvas Infrastructure (Zoom, Pan, Snap, Bounds)
**Rationale:** Zoom/pan introduces a second coordinate space that ALL subsequent drag, resize, and export code must handle correctly. This is the highest-risk architectural change and must stabilize before image crop handles (which depend on canvas coordinates) are built.
**Delivers:** CanvasViewport wrapper, useZoomPan hook (zoom-to-mouse, pan with Space+drag), screenToCanvas() utility wired into useDragResize and smart guides, zoom controls UI in Toolbar, snap-to-grid on drag, bounds checking. Export verified at all zoom levels.
**Addresses:** Zoom controls UI, zoom-to-mouse, canvas pan, snap-to-grid, bounds checking (all TABLE STAKES from FEATURES.md).
**Avoids:** Pitfall 1 (coordinate math), Pitfall 6 (export at wrong zoom). Both must be verified with tests before phase closes.
**Research flag:** None — react-zoom-pan-pinch is well-documented; coordinate math pattern is established.

### Phase 3: Rich Text Editing + Google Fonts
**Rationale:** Highest user pain point after navigation. Runs independently of canvas infrastructure changes (text elements are not affected by zoom coordinate changes in Phase 2). Can begin in parallel with Phase 2 if team capacity allows, but the RichSpan data model decision is irreversible — must be made first in this phase.
**Delivers:** RichTextEditor component (replaces InlineTextEditor), RichSpan[] data model with per-selection bold/italic/underline/color/fontSize, ElementContent updated to render rich spans, googleFonts.ts service (search + FontFace injection + fonts.ready guard), FontsPanel component.
**Addresses:** Rich inline text editing, Google Fonts integration (FEATURES.md table stakes + differentiator).
**Avoids:** Pitfall 3 (contenteditable data model divergence) — run-based model is mandatory; Pitfall 7 (Google Fonts FOUT in exports) — fonts.ready guard required.
**Research flag:** MEDIUM complexity — `document.execCommand` deprecation and run-based model implementation may need research during planning.

### Phase 4: Image Power Tools (Crop, Blend Modes, Filter Presets)
**Rationale:** Depends on Phase 2 (canvas coordinates stable for crop handles) and Phase 1 (ImageElement type extended). Blend modes and filter presets are near-zero effort (CSS). Crop is high complexity but high value. Group together as they all touch ImageElement and PropertiesPanel.
**Delivers:** useCrop hook + CropOverlay component, react-image-crop modal for crop confirmation, blend mode dropdown (mix-blend-mode CSS), Instagram-style filter presets (named CSS filter tuples), shape mask clip-path on images.
**Addresses:** Image crop tool, blend modes, filter presets (FEATURES.md — table stakes + differentiators).
**Avoids:** Pitfall 2 (blend mode export gap) — export must be tested immediately after adding mix-blend-mode; crop handles must not conflict with resize handles (UX pitfall).
**Research flag:** None for blend modes/presets; MEDIUM for crop (coordinate transform math, non-destructive storage).

### Phase 5: Background Removal
**Rationale:** Isolated via lazy import. Depends on Phase 4 (ImageElement type extended with hasBgRemoved) and Phase 2 (Vite COEP/COOP headers needed). Kept separate because the WASM architecture (Web Worker, progress events) is distinct enough to warrant its own phase rather than rushing it into Phase 4.
**Delivers:** backgroundRemoval.ts service (lazy WASM wrapper), Web Worker setup, progress indicator in ImagePanel, "Remover fundo" button updating el.src.
**Addresses:** Background removal differentiator (FEATURES.md).
**Avoids:** Pitfall 4 (WASM blocks main thread) — Web Worker is mandatory, not optional; COEP header conflicts with Google Fonts CDN must be tested.
**Research flag:** MEDIUM — COEP `credentialless` vs `require-corp` interaction with Google Fonts CDN needs verification.

### Phase 6: UX Productivity (Command Palette, Eyedropper, Copy/Paste Style, Context Menu)
**Rationale:** Additive UX improvements; no architectural dependencies beyond Phase 1 (store actions) and Phase 2 (keyboard shortcut stubs). Command palette is most useful after most features exist to enumerate, so it comes after Phases 3-5.
**Delivers:** CommandPalette component (kbar, outside #editor-canvas), ACTION_REGISTRY constant, EyedropperButton with feature detection + fallback, copy/paste style store actions (Ctrl+Alt+C/V), completed context menu (flip, rotate 90, all actions).
**Addresses:** Command palette, eyedropper, copy/paste style, complete context menu (FEATURES.md table stakes + differentiators).
**Avoids:** Pitfall 10 (EyeDropper crash in Firefox — `'EyeDropper' in window` guard required); Pitfall 12 (style clipboard stale closure — use `get()` pattern).
**Research flag:** None — all patterns well-established.

### Phase 7: Export Expansion (PNG transparent, JPEG quality, PDF, SVG, watermark, custom resolution)
**Rationale:** Must come after canvas is stable (Phase 2) so ruler chrome never leaks into exports, and after visual effects (Phases 3-5) are built so export fidelity can be validated immediately. SVG export is scoped as "web-embedding only" (foreignObject-based), NOT Illustrator-portable — this must be communicated in UI copy.
**Delivers:** exportService.ts (PNG transparent, JPEG quality, PDF via jsPDF, SVG via html-to-image toSvg, watermark compositing), ExportPanel component, custom resolution (pixelRatio), JPEG quality slider, Toolbar refactored to open ExportPanel.
**Addresses:** All export features from FEATURES.md.
**Avoids:** Pitfall 2 (fonts missing from exports — fonts.ready guard in exportService); Pitfall 6 (zoom in export — captured from #editor-canvas, not CanvasViewport); Pitfall 8 (SVG scope mismatch — document scope explicitly in UI).
**Research flag:** LOW — jsPDF and html-to-image APIs are well-documented. SVG scope decision is product, not research.

### Phase 8: Slides Enhancement (Real Thumbnails, Copy Between Slides, Preview Mode)
**Rationale:** Thumbnail rendering depends on export infrastructure (html-to-image toCanvas from Phase 7). Copy-between-slides is a store action (simple). Preview mode is self-contained. Image registry pattern (from Pitfall 5) must be in place before this phase to prevent memory explosion from thumbnails caching full dataURLs per slide.
**Delivers:** useSlideThumb hook (debounced, dirty-flag per slide), SlideBar real thumbnail rendering with skeleton loading, copySlideContent store action, PreviewMode fullscreen component (framer-motion transitions, keyboard nav).
**Addresses:** Real slide thumbnails, copy between slides, slide preview mode (FEATURES.md table stakes + differentiators).
**Avoids:** Pitfall 5 (history memory explosion — image registry must precede this phase); Pitfall 11 (thumbnail performance collapse — debounce 500ms + dirty flag + per-slide invalidation only).
**Research flag:** MEDIUM — offscreen canvas rendering and Web Worker thumbnail generation may need research during planning.

### Phase Ordering Rationale

- Phase 1 (types/store) is non-negotiable first: all other phases add fields and actions; doing it first eliminates mid-phase type conflicts.
- Phase 2 (canvas infrastructure) is second because the `screenToCanvas()` coordinate utility is a prerequisite for crop handles (Phase 4) and correct export at all zoom levels (Phase 7); discovered late, the fix has HIGH recovery cost.
- Phase 3 (text) and Phase 4 (images) can overlap if capacity allows — they touch different element types and components.
- Phase 5 (background removal) is isolated by design; COEP/COOP header interaction with Google Fonts is the one integration risk that needs early validation.
- Phase 6 (UX tools) is additive and can be reordered; command palette is most useful after most features exist.
- Phase 7 (export) comes after all visual effects so export fidelity can be validated end-to-end.
- Phase 8 (slides) is last because thumbnail rendering depends on the export pipeline, and the image registry pattern must be established first to prevent memory issues.

### Research Flags

Phases likely needing `/gsd:research-phase` during planning:
- **Phase 3 (Rich Text):** The run-based `RichSpan[]` model with controlled cursor/selection tracking in React is non-trivial. The `document.execCommand` deprecation timeline and `InputEvent.data` replacement path need research before choosing implementation approach.
- **Phase 5 (Background Removal):** COEP `credentialless` vs `require-corp` interaction with Google Fonts CDN on both Vite dev server and production deployment targets needs hands-on verification.
- **Phase 8 (Slides Thumbnails):** OffscreenCanvas + Web Worker approach for thumbnail generation needs API compatibility research (OffscreenCanvas support in target browsers, transferable objects with html-to-image).

Phases with standard, well-documented patterns (skip research phase):
- **Phase 1 (Types/Store):** Discriminated union extension is mechanical TypeScript work.
- **Phase 2 (Canvas/Zoom):** react-zoom-pan-pinch API is well-documented; coordinate math formula is established.
- **Phase 4 (Image Tools):** react-image-crop v11 API is well-documented; CSS blend modes and filter presets are trivial.
- **Phase 6 (UX Productivity):** kbar and use-eye-dropper APIs are straightforward; all patterns established.
- **Phase 7 (Export):** jsPDF + html-to-image APIs are well-documented; SVG scope is a product decision.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All recommended libraries verified against npm, GitHub, and official docs. Bundle sizes measured. React 19 compatibility confirmed for all major additions. One MEDIUM exception: kbar perpetual beta, but API has been stable for 2 years. |
| Features | HIGH | Feature list derived from direct codebase analysis of what exists vs. what is missing. Table stakes validated against Canva/Figma standards. Complexity ratings based on code archaeology of existing hooks and store. |
| Architecture | HIGH | Based on direct source analysis of the actual codebase files. Patterns extracted from existing working code, not speculation. Anti-patterns documented with specific file/line references. |
| Pitfalls | HIGH | Most pitfalls verified against GitHub issues (html-to-image #207, #542; zustand #2335; excalidraw #2192), MDN browser compatibility data, and official library documentation. One MEDIUM: document.execCommand future deprecation timeline uncertain but currently functional in all targets. |

**Overall confidence:** HIGH

### Gaps to Address

- **COEP headers vs Google Fonts CDN:** The combination of `Cross-Origin-Embedder-Policy: require-corp` (needed for @imgly SharedArrayBuffer) and Google Fonts external CDN loading may cause font loading failures. The `credentialless` alternative COEP value is less well-documented. Needs hands-on testing in Phase 5 before production deployment configuration is finalized.
- **kbar React 19 runtime compatibility:** kbar 0.1.0-beta.48 lists `react >= 16` as peer dep but has not been explicitly tested against React 19 in any tracked source. Should be validated by installing and running a minimal integration test before committing to it in Phase 6.
- **html-to-image toJpeg hang on Chrome 138+:** Issue #542 documents a known regression. The exact Chrome version range affected and whether it has been fixed needs verification at implementation time. Fallback: use toPng then convert via canvas API.
- **OffscreenCanvas availability for slide thumbnails:** OffscreenCanvas is Chromium-supported but Firefox support is partial. If Web Worker thumbnail approach is taken in Phase 8, Firefox compatibility needs explicit verification.
- **image registry migration path:** The existing `src/services/projectStorage.ts` serializes image data URLs inline in localStorage. Introducing an image registry in Phase 5 requires a migration strategy for existing user projects stored in the old format.

## Sources

### Primary (HIGH confidence)
- Direct codebase analysis: `src/store/useEditorStore.ts`, `src/components/canvas/Canvas.tsx`, `src/components/canvas/DraggableElement.tsx`, `src/components/canvas/InlineTextEditor.tsx`, `src/hooks/useDragResize.ts`, `src/hooks/useSmartGuides.ts`, `src/hooks/useExport.ts`, `src/types/editor.ts`, `src/App.tsx`
- [react-zoom-pan-pinch GitHub](https://github.com/BetterTyped/react-zoom-pan-pinch) — zoom/pan architecture
- [react-image-crop npm](https://www.npmjs.com/package/react-image-crop) — crop library selection
- [@imgly/background-removal npm](https://www.npmjs.com/package/@imgly/background-removal) — background removal
- [jspdf npm](https://www.npmjs.com/package/jspdf) — PDF export
- [EyeDropper API MDN](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API) — browser support
- [CSS mix-blend-mode MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode) — blend modes
- [bubkoo/html-to-image issue #207](https://github.com/bubkoo/html-to-image/issues/207) — fonts in export
- [bubkoo/html-to-image issue #542](https://github.com/bubkoo/html-to-image/issues/542) — Chrome 138 regression
- [COOP/COEP for SharedArrayBuffer — web.dev](https://web.dev/articles/coop-coep)
- [OffscreenCanvas for performance — web.dev](https://web.dev/articles/offscreen-canvas)

### Secondary (MEDIUM confidence)
- [kbar npm](https://www.npmjs.com/package/kbar) — command palette; React 19 compatibility inferred from peerDep
- [react-curved-text npm](https://www.npmjs.com/package/react-curved-text) — inactive but SVG textPath spec stable
- [use-eye-dropper npm](https://www.npmjs.com/package/use-eye-dropper) — EyeDropper hook
- [Zustand stale closures — pmndrs/zustand #2335](https://github.com/pmndrs/zustand/discussions/2335) — style clipboard pitfall
- [SVG export font embedding — excalidraw/excalidraw #2192](https://github.com/excalidraw/excalidraw/issues/2192) — SVG font embedding
- [caniuse EyeDropper API](https://caniuse.com/mdn-api_eyedropper) — Chromium-only confirmation
- [cmdk React 19 issue — shadcn/ui #6200](https://github.com/shadcn-ui/ui/issues/6200) — why kbar over cmdk

### Tertiary (LOW confidence — needs validation)
- [html-to-image SVG foreignObject limitations — semisignal.com](https://semisignal.com/rendering-web-content-to-image-with-svg-foreign-object/)
- [Canvas coordinate system for zoom/pan — harrisonmilbradt.com](https://harrisonmilbradt.com/blog/canvas-panning-and-zooming)
- [Zustand performance pitfalls — philipp-raab.medium.com](https://philipp-raab.medium.com/zustand-state-management-a-performance-booster-with-some-pitfalls-071c4cbee17a)

---
*Research completed: 2026-03-24*
*Ready for roadmap: yes*
