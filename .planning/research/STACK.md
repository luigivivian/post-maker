# Technology Stack

**Project:** Post Maker v2.0 — Editor Profissional
**Researched:** 2026-03-24
**Scope:** NEW additions only. Existing stack (React 19, TypeScript 5.9, Vite 7, Zustand 5, html-to-image, react-colorful, framer-motion, lucide-react, nanoid, Vitest) is validated and NOT re-researched.

---

## New Dependencies by Feature Area

### Canvas: Zoom, Pan, Scroll

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| react-zoom-pan-pinch | ^3.7.0 | Zoom + pan wrapper for canvas | No external deps, peer dep `react: "*"` covers React 19, TransformWrapper/TransformComponent API is clean, 3.7.0 is latest. Wheel zoom, touch pinch, pan via drag all included. |

**Alternative considered:** Custom CSS transform + wheel listener. Viable but ~300 lines of code to replicate what react-zoom-pan-pinch provides with edge cases (min/max bounds, zoom-to-cursor, reset). Not worth reinventing.

**Bundle impact:** ~9 KB minified+gzip (no external deps). Acceptable.

**Integration point:** Wrap the existing `<Canvas>` root div. The `useControls()` hook exposes `zoomIn`, `zoomOut`, `resetTransform` — wire to toolbar buttons. The transform state lives outside Zustand; zoom level only needs to be reflected in UI, not persisted.

---

### Canvas: Rulers

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| No library — custom component | — | Pixel rulers (top + left) with tick marks | Rulers are a ~100-line SVG/canvas component. Every "ruler" library found is unmaintained. Custom implementation is straightforward: draw ticks at zoom-adjusted intervals, show cursor position, snap drag-to-guide. |

**Rationale:** No maintained React ruler library with active 2025 support was found. The feature is a render loop over tick positions — simpler to build inline than adopt a dependency.

---

### Text: Rich Inline Editing (Ctrl+B/I/U per selection)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| No library — native `contenteditable` + `document.execCommand` or `Selection` API | — | Per-selection bold/italic/underline | The existing `InlineTextEditor.tsx` uses `contenteditable`. Extending it with `document.execCommand('bold')` (deprecated but still universally supported in Chromium/Firefox) or the Selection API covers Ctrl+B/I/U without adding a heavy rich-text editor. |

**Alternative rejected — Slate.js / Tiptap / Lexical:** These are full document editors (100–300 KB). For a canvas text box the overhead is unjustifiable. The feature scope is: bold/italic/underline, per-selection color, font-size per run — achievable with `contenteditable` + `getSelection()` + `Range` APIs natively.

**Confidence:** MEDIUM. `document.execCommand` is deprecated but Chrome/Firefox continue supporting it; MDN still documents it. The Selection API alternative is more future-proof but requires more code. Recommend `execCommand` with a comment noting it may need migration.

---

### Text: Google Fonts Integration

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Google Fonts CSS API v2 (no npm) | — | Load fonts on demand | Inject `<link>` tags dynamically via `FontFace` API or `document.head`. Zero bundle cost. PROJECT.md explicitly says "Google Fonts via CSS import — sem self-hosting". |
| webfontloader | ^1.6.28 | Fallback font load events | Only add this if load-state tracking is needed (e.g., show spinner until font ready). Last published: 2019. INACTIVE — use only if FontFace API events prove insufficient. |

**Recommendation:** Use the native `FontFace` API (`new FontFace(family, url).load()`) directly. No npm dependency needed. Build a `useGoogleFont(family)` hook that:
1. Constructs the Google Fonts v2 URL (`https://fonts.googleapis.com/css2?family=...`)
2. Injects a `<link>` element into `<head>`
3. Returns a loading state via `FontFace.load()` promise

This covers the use case with zero bundle addition.

**Font catalog:** The Google Fonts API returns JSON at `https://www.googleapis.com/webfonts/v1/webfonts?key=API_KEY`. For offline/keyless operation, hardcode a curated list of 100–200 popular fonts (name + category + variants). Fetch the list once from the API during a build step or ship a static JSON.

**Confidence:** HIGH. FontFace API is baseline in all target browsers (Chrome, Edge, Firefox modern).

---

### Text: Curved Text (Text-on-Path)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| react-curved-text | ^3.0.1 | Circular/arc/ellipse text paths | SVG-based, no external deps, peer dep `react >= 18` (React 19 is ≥ 18, so compatible). Provides `rx`, `ry`, `cx`, `cy`, `startOffset` props. Last published 2 years ago but SVG `<textPath>` spec is stable — maintenance freeze is acceptable here. |

**Alternative:** Implement natively with SVG `<textPath>` + `<path>` elements. This is ~40 lines of SVG math for arc/circle shapes. react-curved-text wraps exactly this. Use the library to save the math — but keep the fallback plan of going native if React 19 runtime issues appear (peerDep says >=18, should be fine).

**Bundle impact:** ~3 KB estimated (SVG-only, no canvas).

**Confidence:** MEDIUM. Library is inactive but the underlying SVG API is stable. Test with React 19 before committing.

---

### Images: Crop & Mask

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| react-image-crop | ^11.0.10 | Interactive crop UI with drag handles | Lightweight (<5 KB gzip), no dependencies, proven API. Returns pixel coordinates — apply via Canvas 2D to produce cropped dataURL for storage. Supports circular crop via `circularCrop` prop for mask-as-circle. |

**For shape masks (clip to arbitrary shape):** Use SVG `<clipPath>` with the existing shape SVG definitions from `ShapeRenderer.tsx`. Apply as CSS `clip-path` or inline SVG wrapper around the `<img>`. No additional library needed.

**Workflow:**
1. User clicks "Crop" → open `react-image-crop` modal overlay
2. On confirm → draw to offscreen Canvas 2D → export as dataURL → update element `src`
3. For shape masks → apply `clipPath` referencing the shape's SVG path

**Confidence:** HIGH. react-image-crop v11 is actively maintained (releases up to 2024), <5 KB, zero deps.

---

### Images: Background Removal (Client-Side)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| @imgly/background-removal | ^1.7.0 | Remove image backgrounds in browser via ONNX/WASM | PROJECT.md explicitly lists this library. AGPL licensed (check license compatibility). Uses ONNX Runtime WebAssembly — no server required. |
| onnxruntime-web | 1.21.0-dev.20250114-228dd16893 | WASM runtime for ONNX model | Required peer dependency at exact dev version. |

**Critical constraints:**
- Model download: ~40 MB (small/quantized) on first use, cached in browser cache after that
- Requires `SharedArrayBuffer` → needs HTTP response headers `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp`
- Vite dev server needs these headers added; production deployment (GitHub Pages, Vercel, Netlify) requires header configuration
- License: AGPL-3.0 — acceptable for this private/personal project; would require open-sourcing if distributed as a commercial product

**Vite dev config addition needed:**
```ts
// vite.config.ts — server.headers
server: {
  headers: {
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp',
  }
}
```

**Bundle impact:** The npm package itself is small (~50 KB JS). The WASM + ONNX model files (~40 MB) are fetched at runtime from img.ly CDN, not bundled. This is a significant UX consideration — first use will trigger a 40 MB download with a loading indicator needed.

**Confidence:** HIGH for technical feasibility. MEDIUM for UX (model download latency must be communicated to user).

---

### UX: Command Palette (Ctrl+K)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| kbar | ^0.1.0-beta.48 | Cmd+K command palette with search, keyboard nav, nested actions | Purpose-built for editor-style apps. Provides `KBarProvider`, `KBarPortal`, `KBarPositioner`, `KBarAnimator`, `KBarSearch`, `KBarResults`. Fully headless — styled with existing CSS variables. Actions registered declaratively. |

**Alternative — cmdk:** cmdk has React 19 type conflicts reported in shadcn/ui issue tracker (issue #6200). It also requires Radix UI Dialog as a peer dep — unnecessary overhead. kbar is self-contained and more suitable for an editor with many registered actions.

**kbar React 19 status:** Latest beta (0.1.0-beta.48, published ~7 months ago). peerDep is `react >= 16`, so React 19 is compatible. The beta channel has been stable for ~2 years — it is effectively the "release" version despite the beta label.

**Bundle impact:** ~15 KB minified+gzip (includes Fuse.js for fuzzy search internally).

**Confidence:** MEDIUM. kbar is in perpetual beta but widely used and the API is stable. If React 19 issues arise, the fallback is a custom modal with a filtered list — the command palette is a convenience feature, not critical path.

---

### UX: Eyedropper / Color Picker

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| use-eye-dropper | ^1.7.2 | EyeDropper API hook with fallback | Tiny hook (~1 KB). Wraps the native `EyeDropper` browser API. Provides `isSupported()` guard for non-Chromium browsers. Last published September 2025 — actively maintained. |

**Browser support note:** EyeDropper API is Chromium-only (Chrome 95+, Edge 95+). Firefox and Safari do not support it. The PROJECT.md targets "Chrome/Edge/Firefox modernos" — the eyedropper must degrade gracefully (hide button or show tooltip) in Firefox/Safari.

**Bundle impact:** ~1 KB. Negligible.

**Confidence:** HIGH for Chromium targets; MEDIUM overall due to Firefox/Safari gap.

---

### Export: PDF

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| jspdf | ^4.2.1 | Generate PDF from canvas PNG | Latest stable (4.2.1 as of March 2026). The flow: capture canvas as PNG via existing html-to-image → embed in jsPDF document → save. No html2canvas dependency needed — html-to-image already produces the raster. |

**Why not svg2pdf.js:** The canvas is DOM-based (not an SVG document), so SVG export requires a separate DOM-to-SVG serialization step. jsPDF with an embedded PNG is the simplest reliable path for PDF export.

**Bundle impact:** ~300 KB minified (~100 KB gzip). This is the largest new dependency. Load lazily (`import('jspdf')`) only when user triggers PDF export to keep initial bundle lean.

**Confidence:** HIGH. jsPDF 4.x is actively maintained, 2.2M weekly downloads.

---

### Export: SVG

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| No library — custom serializer | — | Convert canvas elements to SVG markup | html-to-image has `toSvg()` but it embeds a foreignObject (HTML inside SVG), which is not a clean/editable SVG. A proper SVG export requires iterating `CanvasElement[]` from Zustand store and generating SVG primitives: `<rect>`, `<circle>`, `<text>`, `<image>` (base64). |

**Recommendation:** Build a `exportToSvg()` function in `useExport.ts` that walks the store state and emits SVG XML. This is ~150 lines for the element types (text, shape, image, sticker). No library needed — SVG is a text format.

**Trade-off:** Images become embedded base64 (large file). Fonts need `<defs><style>@font-face</style></defs>` blocks. Text effects (neon/3D) are complex to serialize — mark as "best effort" in v2.0.

**Confidence:** MEDIUM. Custom serializer is feasible but complex for all element types. Phase it: shapes and text first, images and effects later.

---

### Export: PNG Transparent + JPEG Quality

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| html-to-image (existing) | ^1.11.13 | Already handles PNG (transparent background when `backgroundColor` is omitted) and JPEG quality via `quality` option | No new dependency. `toPng()` with no `backgroundColor` option = transparent PNG. `toJpeg({ quality: 0.8 })` already supports quality control. |

**Change required:** None for transparent PNG (just omit the background color parameter). Add a quality slider UI that writes to the existing `toJpeg()` call. The capability already exists in html-to-image.

---

### Slides: Real Thumbnails

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| html-to-image (existing) | ^1.11.13 | Generate thumbnail PNG from each slide's DOM | Use `toPng({ width: 120, height: 120 * aspectRatio })` on a hidden off-screen render of each slide. Store resulting dataURL in slide state. |

**Approach:** Render each slide into a hidden `<div>` (same structure as Canvas but non-interactive), run `toPng()`, cache the result. Re-generate on slide edit with debounce (~500ms). No new library needed.

---

### Slides: Slideshow Preview Mode

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| framer-motion (existing) | ^12.35.2 | Full-screen slide transition animations | Already in the project. Use `AnimatePresence` + `motion.div` for crossfade/slide transitions. No new dependency. |

---

## Alternatives Considered and Rejected

| Category | Rejected | Reason |
|----------|----------|--------|
| Zoom/Pan | Custom wheel handler | ~300 lines, edge cases (pinch, bounds, zoom-to-cursor) |
| Zoom/Pan | panzoom (timoshechkin) | Last update 2021, not maintained |
| Command Palette | cmdk | React 19 type conflicts reported; requires Radix UI Dialog peer dep |
| Command Palette | Custom modal | Viable fallback if kbar causes issues |
| PDF Export | @react-pdf/renderer | Requires JSX-based PDF template, not HTML capture — wrong paradigm for this use case |
| PDF Export | html2pdf.js | Wraps html2canvas (not html-to-image) — adding another capture library |
| Background Removal | Remove.bg API | Requires server/API key — PROJECT constraint is client-side only |
| Background Removal | Replicate.com | Cloud API — violates client-side constraint |
| Rich Text | Tiptap | 150–300 KB bundle — overkill for canvas text boxes |
| Rich Text | Slate.js | 100+ KB, complex API for a single-element text editor |
| Rich Text | Lexical | React 18+ required (ok), but ~80 KB for features we don't use |
| Google Fonts | @fontsource/* packages | Self-hosted, good DX, but PROJECT.md explicitly specifies Google Fonts API |
| Google Fonts | webfontloader npm | Last published 2019, unmaintained — use native FontFace API instead |
| SVG Export | canvg | Renders SVG to canvas, not the inverse; wrong direction |
| SVG Export | dom-to-svg | Low maintenance; foreign object issues |
| Image Crop | react-easy-crop | Returns coordinates only, requires manual canvas draw — same effort as react-image-crop but heavier |

---

## Installation

```bash
# New production dependencies
npm install react-zoom-pan-pinch react-image-crop react-curved-text kbar use-eye-dropper jspdf

# New runtime-only (lazy loaded — do NOT import at top level)
npm install @imgly/background-removal onnxruntime-web@1.21.0-dev.20250114-228dd16893
```

**Notes:**
- `jspdf` should be dynamically imported: `const { jsPDF } = await import('jspdf')`
- `@imgly/background-removal` should be dynamically imported to avoid adding WASM worker initialization to initial load
- `onnxruntime-web` is a peer dep of `@imgly/background-removal` — install at the exact version specified

---

## Vite Config Changes Required

```ts
// vite.config.ts additions for SharedArrayBuffer (needed by @imgly/background-removal)
export default defineConfig({
  // ...existing config...
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
  preview: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
})
```

**Warning:** COEP `require-corp` can break cross-origin resources (Google Fonts, external images loaded without CORS headers). Test carefully. Alternative: use `credentialless` instead of `require-corp` for COEP, which is more permissive.

---

## Bundle Size Impact Summary

| Library | Size (min+gzip) | Load Strategy |
|---------|----------------|---------------|
| react-zoom-pan-pinch | ~9 KB | Eager (always needed) |
| react-image-crop | ~5 KB | Lazy (only in crop modal) |
| react-curved-text | ~3 KB | Lazy (only for curved text elements) |
| kbar | ~15 KB | Eager (available app-wide) |
| use-eye-dropper | ~1 KB | Eager (eyedropper button) |
| jspdf | ~100 KB | **Lazy** (import on PDF export only) |
| @imgly/background-removal | ~50 KB JS + 40 MB WASM (runtime) | **Lazy** (import on BG removal only) |
| **Total eager additions** | **~33 KB** | — |
| **Total with lazy** | **~133 KB JS** | Spread across user actions |

The existing bundle is not meaningfully impacted at startup. jsPDF and background-removal are the heavy items — both are lazy-loaded only on user action.

---

## No-Library Implementations

These features do NOT need a new npm package:

| Feature | Implementation |
|---------|---------------|
| Rulers | Custom SVG/Canvas component, ~100 lines |
| Snap-to-grid | Extend existing smart guides in `SmartGuides.tsx`, add grid math |
| Google Fonts dynamic load | Native FontFace API hook, ~30 lines |
| SVG export | Custom serializer walking Zustand store, ~150 lines |
| PNG transparent export | html-to-image (existing) — just omit `backgroundColor` |
| JPEG quality control | html-to-image (existing) `toJpeg({ quality })` — add UI slider |
| Watermark | Compose a DOM overlay before html-to-image capture |
| Blend modes | CSS `mix-blend-mode` on image elements — pure CSS, no library |
| Instagram filter presets | CSS `filter` property combinations — pure CSS objects |
| Copy/paste style | Zustand action copying element style properties — no library |
| Bounds checking | Math in drag handler — extend `useDragResize.ts` |
| Slide copy between slides | Zustand action — clone element array between slide entries |
| Slideshow preview | Full-screen CSS + framer-motion (existing) |
| Slide thumbnails | html-to-image (existing) on hidden render target |
| Context menu | Extend existing `ContextMenu.tsx` — already present |

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Canvas zoom/pan (react-zoom-pan-pinch) | HIGH | v3.7.0 confirmed, `react: "*"` peer dep, no external deps |
| Image crop (react-image-crop) | HIGH | v11.0.10, <5 KB, zero deps, actively maintained |
| Background removal (@imgly/background-removal) | HIGH (technical) / MEDIUM (UX) | Works in browser; 40 MB model download is UX friction |
| COEP/COOP headers for WASM | MEDIUM | Standard Web requirement, but may conflict with Google Fonts CDN |
| Command palette (kbar) | MEDIUM | Perpetual beta but stable API; React 19 not explicitly confirmed |
| Curved text (react-curved-text) | MEDIUM | Inactive library; SVG textPath spec is stable so likely fine |
| PDF export (jsPDF) | HIGH | v4.2.1, 2.2M weekly downloads, actively maintained |
| Google Fonts (native FontFace API) | HIGH | Baseline browser API, no library needed |
| SVG export (custom) | MEDIUM | Feasible but complex for all element types |
| Eyedropper (use-eye-dropper) | HIGH for Chromium / LOW for Firefox | EyeDropper API is Chromium-only |

---

## Sources

- [@imgly/background-removal README](https://app.unpkg.com/@imgly/background-removal@1.5.8/files/README.md)
- [imgly/background-removal-js GitHub](https://github.com/imgly/background-removal-js)
- [react-zoom-pan-pinch GitHub](https://github.com/BetterTyped/react-zoom-pan-pinch)
- [react-image-crop npm](https://www.npmjs.com/package/react-image-crop)
- [react-curved-text npm](https://www.npmjs.com/package/react-curved-text)
- [kbar npm](https://www.npmjs.com/package/kbar)
- [use-eye-dropper npm](https://www.npmjs.com/package/use-eye-dropper)
- [jspdf npm](https://www.npmjs.com/package/jspdf)
- [EyeDropper API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API)
- [SVG textPath — MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/textPath)
- [COOP/COEP for SharedArrayBuffer — web.dev](https://web.dev/articles/coop-coep)
- [cmdk React 19 issue — shadcn/ui #6200](https://github.com/shadcn-ui/ui/issues/6200)
- [Google Fonts Web API](https://developers.google.com/fonts/docs/webfont_loader)
- [8 Great React Image Croppers for 2025 — pqina.nl](https://pqina.nl/pintura/blog/8-great-react-image-croppers/)
