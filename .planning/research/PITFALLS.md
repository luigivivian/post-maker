# Pitfalls Research

**Domain:** React-based visual design editor (v2.0 professional features)
**Researched:** 2026-03-24
**Confidence:** HIGH (most pitfalls verified against official docs, GitHub issues, and community sources)

---

## Critical Pitfalls

### Pitfall 1: Zoom/Pan Breaks All Coordinate Math in Drag, Resize, and Smart Guides

**What goes wrong:**
Zoom and pan introduce a second coordinate space (screen vs. canvas-logical). Every existing drag, resize, snap, and smart guide calculation uses raw DOM pixel offsets computed against the canvas container. Once zoom is applied via CSS `transform: scale()`, those pixel values no longer correspond to logical canvas coordinates. Elements appear to teleport or resize incorrectly; smart guides fire at wrong positions.

**Why it happens:**
The existing `useDragResize` hook reads `getBoundingClientRect()` and uses `CANVAS_BASE_SIZE` directly. When the canvas is scaled by 0.5x, a 10px mouse delta corresponds to 20px in logical space. This conversion is easy to miss because the editor looks fine at zoom 1.0 during development.

**How to avoid:**
Introduce a single `screenToCanvas(x, y, zoom, offset)` utility at the very start of the zoom phase. Every place that reads mouse events — `useDragResize`, marquee selection, smart guides, context menu positioning — must go through this utility before touching any canvas coordinate. Define the zoom coordinate system once (CSS transform on a wrapper, not on the canvas element itself) and never mix systems. The formula is: `canvasCoord = (screenCoord - panOffset) / zoom`.

**Warning signs:**
- Elements drift during drag at zoom != 1.0
- Resize handles snap to wrong position
- Smart guides appear offset from element edges
- Context menu appears in wrong place

**Phase to address:**
Canvas phase (zoom/pan/rulers). Must be the first feature implemented in that phase — all subsequent canvas work depends on correct coordinate math.

---

### Pitfall 2: html-to-image Silently Ignores CSS `mix-blend-mode` and Drops External Fonts

**What goes wrong:**
When blend modes are implemented via CSS `mix-blend-mode` or `background-blend-mode`, they render correctly in the browser but disappear or flatten incorrectly in the exported PNG/JPG. The library serializes DOM to SVG `foreignObject`, then rasterizes — blend mode compositing is not preserved across the serialization boundary. Similarly, Google Fonts loaded via `@import` CSS are not embedded in the export; text reverts to a system fallback font at export time.

**Why it happens:**
html-to-image clones the DOM into an SVG `foreignObject` and renders it via an `<img>` tag to a canvas. The browser does not process `mix-blend-mode` inside `foreignObject` contexts the same way as live DOM. For fonts, `@font-face` with external `src` URLs gets blocked by the same-origin restriction when the SVG is being processed as a data URI. This is a confirmed open issue (bubkoo/html-to-image issue #207).

**How to avoid:**
- Blend modes: Implement them by pre-compositing to a canvas 2D element at export time, or use `html-to-image`'s `filter` option to explicitly inline blend mode CSS. Test every blend mode in the actual export path immediately when implementing.
- Fonts: Use `fontsEmbedder` or inline the font as base64 data URI into the `@font-face` rule before calling html-to-image. Add a helper that fetches each Google Font URL and converts to data URI, caching results. Call `document.fonts.ready` before export.
- Test exports in isolation for every visual effect feature before shipping.

**Warning signs:**
- Preview and exported image look different
- Text in exports uses wrong font family
- Blend mode layers look flat/opaque in exported file
- Chrome 138+ causes `toJpeg` to hang (known regression, issue #542)

**Phase to address:**
Export phase. Validate fidelity of every new visual effect (blend modes, text effects, filters) immediately after adding the CSS. Do not defer export testing to a later phase.

---

### Pitfall 3: Rich Inline Text Editing via `contenteditable` Diverges from the Data Model

**What goes wrong:**
Implementing per-selection text styling (Ctrl+B applies bold only to selected characters) requires treating text as structured data (runs of characters with style attributes). The current `text` element model stores a flat `content` string. Using `contenteditable` to let the browser manage markup generates arbitrary HTML (`<b>`, `<strong>`, `<span style="font-weight:bold">` — all mixed) that is impossible to serialize cleanly back to a data model. History snapshots via `JSON.parse/stringify` cannot serialize DOM nodes, so undo/redo will capture the wrong state.

**Why it happens:**
`contenteditable` hands control of DOM mutations to the browser, which generates inconsistent markup across browsers. React is bypassed entirely during editing. The moment you try to read back what the user typed to put into Zustand, you're parsing HTML that different browsers generate differently (Chrome vs Firefox differ on paste, selection, and bold/italic markup).

**How to avoid:**
Model inline text as an array of "runs": `{ text: string, bold?: boolean, italic?: boolean, color?: string, fontSize?: number }[]`. Render each run as a `<span>` with inline styles. Implement the editor as a controlled overlay that captures `keydown` events, maintains a cursor position + selection range in React state, and writes to the runs model. On Ctrl+B, split the selected run, toggle bold on the selected portion, merge adjacent runs with identical styles. This is more code upfront but is the only approach that works reliably with history, copy/paste style, and export.
Alternatively, adopt Lexical (Meta) as the text model — it handles the state management internally and provides a stable JSON serialization, but adds ~50KB to the bundle.

**Warning signs:**
- `document.execCommand` usage appearing in the codebase (deprecated)
- History snapshots containing `innerHTML` strings
- Text that looks correct on screen but exports incorrectly
- Inconsistent bold/italic state after undo

**Phase to address:**
Tipografia rica phase. The data model decision must be made at the start of this phase — it cannot be retrofitted.

---

### Pitfall 4: Background Removal WASM Blocks the Main Thread and Breaks the Entire Editor

**What goes wrong:**
`@imgly/background-removal` downloads a 10MB+ ONNX model on first use and runs inference synchronously on the main JavaScript thread. In practice this freezes the browser tab for 3-10 seconds. All React state updates, animations, and user interactions are blocked. On low-end hardware the browser may kill the tab.

**Why it happens:**
The library is designed to run in a Web Worker but defaults to main-thread execution unless explicitly configured. Developers load it directly and call `removeBackground(imageBlob)` in a click handler, which appears to work in testing on fast machines but fails in production.

**How to avoid:**
Offload to a Web Worker from day one. Use the library's worker configuration options (`workerCreator`, `crossOrigin` headers) or wrap the call in a `new Worker()` that uses `postMessage` to send the image data. Crucially, the production server must set `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` for `SharedArrayBuffer` support (required for best performance). For a Vite dev server, this requires custom headers in `vite.config.ts`. Show a progress indicator — the library fires progress events.

**Warning signs:**
- Tab freezes for several seconds during background removal
- Console error: `SharedArrayBuffer is not defined`
- Missing COEP/COOP headers in network inspector
- No loading state shown to user during processing

**Phase to address:**
Ferramentas de imagem phase. Background removal must be implemented with the Web Worker architecture from the start, not added as a synchronous call and "fixed later."

---

### Pitfall 5: History (JSON Deep Clone) Becomes a Bottleneck with Slides and Large State

**What goes wrong:**
The current history implementation clones `{ background, elements }` per action. When multi-slide carousels are added to the history scope (so undo works across slides), each history entry must clone the entire `slides` array including all elements on all slides plus their image `src` data URLs. A 3-slide carousel where each slide has images stored as base64 data URLs can produce history entries of 5-20MB each. With 50 history entries, the browser heap reaches 250-1000MB. The tab crashes or garbage collection causes visible jank on every action.

**Why it happens:**
JSON.stringify on a base64 data URL that is 500KB produces a 500KB string. With 3 slides, 5 images per slide, and 50 history entries, this is 375MB of strings in memory. The current implementation at single-slide scale with no images is fine, but the pattern does not scale.

**How to avoid:**
- Store image `src` values by reference ID, not inline in history. Keep a separate immutable image registry (`Map<id, dataURL>`) that is never cloned. History entries reference image IDs; the actual pixels are never duplicated.
- Consider limiting history scope to the active slide only (undo/redo is per-slide), which keeps clone size bounded.
- If cross-slide history is required, use structural sharing (Immer) instead of JSON clone — unchanged objects are reused by reference.
- Add a performance test: 50 history entries with 3 slides and 10 images must complete under 16ms per push.

**Warning signs:**
- Chrome DevTools heap shows growth proportional to number of actions taken
- Noticeable UI lag after 20+ undo steps
- History push takes >16ms in performance profiler
- Tab memory exceeds 500MB during normal use

**Phase to address:**
Slides melhorados phase (when slides enter history) and also Ferramentas de imagem (when image data URLs enter the state). Address the image registry pattern in the image tools phase.

---

### Pitfall 6: Zoom Changes Break the `html-to-image` Export

**What goes wrong:**
When zoom is implemented by applying `transform: scale(zoom)` to the canvas wrapper, and zoom is not 1.0 when the user clicks export, `html-to-image` captures the DOM at the zoomed scale. The exported image is either smaller (zoom < 1) or the clipping region is wrong (zoom > 1). The `pixelRatio` option in `useExport.ts` compounds this: at zoom 0.5 and pixelRatio 2, the output is actually 1x instead of 2x.

**Why it happens:**
html-to-image serializes whatever CSS transform is currently applied to the node. Zoom via CSS transform is a visual transformation, not a layout transformation — the node's layout dimensions do not change, but the rendered output does.

**How to avoid:**
Before calling `toPng`/`toJpeg`, temporarily reset zoom to 1.0 (or apply an inverse transform), wait a frame, capture, then restore zoom. Alternatively, capture only the inner canvas element (`#editor-canvas`) which should have no zoom transform applied to it — the zoom transform should be on an outer wrapper, not on the captured element. Verify this architecture before implementing zoom.

**Warning signs:**
- Export resolution changes when user has non-default zoom
- Exported image shows only part of the canvas
- Pixel ratio 2x export and zoom 0.5x produce identical resolution to 1x no-zoom

**Phase to address:**
Canvas phase (zoom). Verify export behavior immediately after implementing zoom — add an export test at zoom 0.5, 1.0, and 2.0.

---

### Pitfall 7: Google Fonts Dynamic Loading Causes Export FOUT (Flash of Unstyled Text in Exports)

**What goes wrong:**
When a user picks a new Google Font from the panel, the font is injected as a `<link>` or `@import` and begins loading asynchronously. If the user triggers export (or thumbnail generation) before the font file is downloaded, `html-to-image` captures the text in the fallback system font. The exported image shows Arial/Times instead of the selected Google Font, with no error thrown.

**Why it happens:**
`html-to-image` does not wait for `document.fonts.ready` by default before serializing. Custom web fonts require `FontFace.load()` to complete before they are available in the canvas rendering context. This is a confirmed open issue in the html-to-image repository (issue #207 references Google Fonts loading).

**How to avoid:**
- After injecting any new Google Font `<link>`, await `document.fonts.ready` before marking the font as "available" in the panel UI.
- In `useExport.ts`, add `await document.fonts.ready` before calling `toPng`/`toJpeg`.
- For thumbnail generation (slide thumbnails), use the same guard.
- Consider using the `fonts` option in html-to-image to explicitly pass font data URIs when fonts are known.

**Warning signs:**
- Exported images show wrong font immediately after font change
- Thumbnails show fallback fonts
- Adding a 100ms delay before export "fixes" the problem (masking the real issue)

**Phase to address:**
Tipografia rica phase (Google Fonts integration). The `document.fonts.ready` guard must be part of the font loading logic, not an afterthought.

---

### Pitfall 8: SVG Export Produces Non-Portable Files (Fonts, Filters, Blend Modes Missing)

**What goes wrong:**
Implementing "Export as SVG" by serializing the DOM to SVG (via html-to-image's `toSvg`) produces an SVG that only renders correctly in the same browser. Custom fonts referenced by URL are not embedded. CSS filters (blur, brightness, etc.) may be inlined as CSS but are not converted to SVG filter primitives, so the SVG fails to render correctly in Inkscape, Illustrator, or other SVG viewers. Emoji/sticker elements may render as broken `<img>` references.

**Why it happens:**
`toSvg` wraps the DOM in an SVG `foreignObject`, which is valid SVG but is treated as a black box by non-browser SVG renderers. True portable SVG export requires converting every element to native SVG elements (`<text>`, `<rect>`, `<image data:uri>`, `<filter>`) — this is a fundamentally different export pipeline, not a single-function call.

**How to avoid:**
Be explicit in the product scope: the SVG export is "SVG for web embedding" (foreignObject-based, renders in browsers), not "portable SVG for vector editing." Document this limitation in the UI ("SVG para uso em web"). If portable SVG is required, it needs a custom serializer that maps each `CanvasElement` type to native SVG primitives — plan this as a separate milestone. Embed fonts as base64 data URIs in the SVG for the web-embedding case.

**Warning signs:**
- SVG opens blank in Inkscape/Illustrator
- Fonts show as fallback when SVG is viewed outside the browser
- File size is unexpectedly large (foreignObject with embedded HTML)

**Phase to address:**
Export expandido phase. Set explicit scope for SVG export before implementing. Do not promise "Illustrator-compatible SVG" without the custom serializer pipeline.

---

### Pitfall 9: Text-on-Path Export Fidelity Gap

**What goes wrong:**
Curved/arc text rendered via CSS transforms (rotating and translating individual character `<span>` elements) works visually but exports incorrectly via html-to-image. Each character is an independent DOM element; the aggregate bounding box reported to html-to-image does not match the visual arc. Characters may clip or overflow the captured region.

SVG `<textPath>` is the correct primitive but it requires the text element to be inside an SVG, not in the regular DOM — which conflicts with the current DOM-based canvas architecture.

**Why it happens:**
The "rotate each character" CSS approach is a common tutorial pattern, but the characters are DOM-positioned, not laid out by any layout engine that html-to-image understands. SVG textPath is the right tool but requires architectural integration of SVG elements into the canvas.

**How to avoid:**
Implement text-on-path as an SVG element from the start. The `CanvasElement` of type `text` with `curved: true` should render as an inline `<svg>` with `<textPath>`. html-to-image captures inline SVG correctly. Test the export immediately when implementing. Do not use the "rotate each span" CSS approach.

**Warning signs:**
- Curved text looks right in editor but clips in export
- Text characters are slightly misaligned in exported image compared to preview
- Bounding box for the element doesn't encompass all characters

**Phase to address:**
Tipografia rica phase (texto curvo). Architecture decision (inline SVG vs CSS spans) must be made at task start.

---

### Pitfall 10: EyeDropper API Is Chromium-Only — No Safari/Firefox Fallback

**What goes wrong:**
The EyeDropper API (`new EyeDropper().open()`) is supported only in Chromium-based browsers (Chrome, Edge, Opera). It is not supported in Firefox or Safari. Calling it without a feature check throws `TypeError: EyeDropper is not a constructor`. The project targets Chrome/Edge/Firefox modern browsers, so Firefox users will get a crash without a fallback.

**Why it happens:**
The API is a WICG proposal that Chrome implemented but Firefox and Safari have not adopted. Developers testing in Chrome don't notice the gap.

**How to avoid:**
Always guard with `'EyeDropper' in window` before showing the eyedropper button. Provide a fallback UX for non-Chromium browsers: a standard color picker (`<input type="color">`) or a "pick from canvas" modal that renders the canvas to an offscreen canvas and lets the user click on a pixel. The use-eye-dropper npm package handles feature detection and provides a React hook API.

**Warning signs:**
- EyeDropper button visible in Firefox but throws on click
- No `isSupported` check before calling `new EyeDropper()`
- Tests only run in Chrome

**Phase to address:**
UX produtiva phase (eyedropper). Feature detection and fallback are required, not optional.

---

### Pitfall 11: Slide Thumbnail Generation Performance Collapse

**What goes wrong:**
Rendering real thumbnails for each slide requires capturing each slide's DOM as an image. For a 5-slide carousel, calling html-to-image 5 times in sequence to generate thumbnails blocks the main thread for 1-3 seconds every time any slide content changes. If thumbnails re-generate on every state change (subscribed to the Zustand store), the editor becomes unusable.

**Why it happens:**
html-to-image is synchronous-looking but does DOM manipulation and canvas rendering for each call. Five serial calls equals five full render cycles. Subscribing thumbnail generation to the Zustand store with no debounce triggers regeneration on every character typed, every element moved, etc.

**How to avoid:**
- Debounce thumbnail generation: only re-render a slide's thumbnail after 500ms of inactivity on that slide.
- Use `OffscreenCanvas` + Web Worker to render thumbnails off the main thread.
- Only regenerate the thumbnail for the slide that changed, not all slides.
- Consider lazy generation: render thumbnails on-demand when the slide bar is visible, not eagerly.
- Keep a "dirty" flag per slide; only re-render thumbnails when dirty.

**Warning signs:**
- SlideBar causes frame drops when editing
- Profiler shows `toPng` called on every keystroke
- Editor input lag appears when SlideBar is visible

**Phase to address:**
Slides melhorados phase. Thumbnail generation strategy must be decided before implementing — not added as a naive "call toPng per slide" approach.

---

### Pitfall 12: Copy/Paste Style State Goes Stale Across Slides

**What goes wrong:**
"Copy style" stores the visual properties of a selected element in a buffer. "Paste style" applies those properties to the currently selected element. If the user copies a style on Slide 1, switches to Slide 2, and pastes onto an element there, the Zustand store's `elements` array has already been swapped to Slide 2's elements. A stale closure in the paste handler may read the old `elements` array and apply to the wrong element, or the style buffer may reference an element ID that no longer exists on the new slide.

**Why it happens:**
Zustand subscribers capture state at the time the hook renders. If `copyStyle` uses a closure over `selectedId` from render time, and `selectedId` no longer exists in the active slide's `elements`, applying style silently no-ops or corrupts.

**How to avoid:**
- Store the copied style as plain data (just the style properties, not the element ID) in a dedicated `styleClipboard` field in the store.
- In the paste handler, always call `get()` to get current state rather than relying on closure variables.
- The paste operation should look up the currently selected element at execution time, not at closure-creation time.

**Warning signs:**
- Paste style applies to wrong element
- Paste style silently does nothing after switching slides
- `selectedId` is null when paste is triggered despite an element appearing selected

**Phase to address:**
UX produtiva phase (copy/paste style). Use `get()` pattern from day one in all style clipboard actions.

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| `mix-blend-mode` CSS without export test | Fast to implement visually | Export fidelity gap discovered late, may require architecture change | Never — always test export when adding visual effects |
| Base64 image `src` stored in history entries | Simple, no indirection | Memory explosion at 3+ slides with images | Never after multi-slide — use image registry pattern |
| Thumbnail generation on every state change | Always fresh thumbnails | Main thread blocking, editor unusable | Never — always debounce and dirty-flag |
| CSS `transform: rotate` per character for curved text | Quick visual result | Export breaks, bounding box wrong | Never for features that need correct export |
| `document.execCommand` for text formatting | Native browser behavior | Deprecated API, inconsistent browser output, can't serialize | Never — use run-based data model |
| Feature detection omitted for EyeDropper | Less code | Firefox crash | Never — always feature-detect experimental APIs |
| Zoom applied to canvas element itself (not wrapper) | Simple CSS | html-to-image captures wrong scale, export broken | Never — zoom must be on outer wrapper only |
| Slide history across full `slides` array clone | Full undo parity | Memory explosion | Only acceptable with image registry indirection |

---

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| html-to-image | Call `toPng` without `document.fonts.ready` | Await `document.fonts.ready` before every capture |
| html-to-image | Capture canvas element that has zoom transform | Apply zoom to outer wrapper; capture only inner `#editor-canvas` |
| html-to-image | `toJpeg` called on Chrome 138+ (known hang) | Pin to last known good version or use `toPng` with jpg conversion |
| @imgly/background-removal | Call directly in click handler | Always wrap in Web Worker; set COEP/COOP headers in Vite config |
| Google Fonts API | Inject `<link>` and immediately export/thumbnail | Await `document.fonts.ready` after each font injection |
| EyeDropper API | Call without feature detection | Guard with `'EyeDropper' in window`; provide `<input type="color">` fallback |
| SVG `<textPath>` | Use CSS span rotation instead | Use inline SVG element for curved text from the start |
| Zustand actions | Read state via closure in async handlers | Use `get()` to read current state inside action callbacks |

---

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| JSON deep clone of slides with image data URLs | 3+ second pause on every history push | Image registry (ID → dataURL), clone IDs not pixels | 3 slides + 3 images per slide |
| Smart guides O(n²) comparison during drag | Frame drops with 20+ elements | Throttle computeSnap to max once per animation frame with `requestAnimationFrame` | 15+ elements on canvas |
| Thumbnail generation on every Zustand state change | Editor input lag, frame drops | Debounce 500ms + dirty flag per slide | Slide bar visible + >2 slides |
| WASM model download blocking main thread | Tab freeze on first background removal click | Web Worker + progress indicator; lazy load WASM | First use, any hardware |
| Command palette re-indexing all 37 actions on every keystroke | Search feels slow | Index actions once at mount; only re-filter on query change | >100 commands |
| Re-rendering all slides' DraggableElement components when one element moves | 5x unnecessary renders | Zustand slice selectors per slide; React.memo on DraggableElement | 3+ slides with 10+ elements each |

---

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Crop handles that conflict with element resize handles | User accidentally resizes when trying to crop | Crop mode must disable normal drag/resize handles and show only crop-specific handles; use a modal/overlay UX pattern |
| Zoom-to-cursor that ignores cursor position | Canvas jumps unpredictably during scroll zoom | Zoom-to-mouse: adjust pan offset as `offset = cursorPos - (cursorPos - offset) * (newZoom / oldZoom)` |
| Background removal with no progress feedback | User thinks app is frozen during 3-10 second processing | Show deterministic progress bar (library fires 0-100 progress events) |
| Google Fonts panel loading 1000+ fonts at once | Panel freezes on open | Paginate (50/page) + search filter before loading full list |
| Eyedropper exits on Escape but leaves UI in inconsistent state | Color picker appears stuck | Handle the `AbortError` from `EyeDropper.open()` (user cancelled) explicitly |
| Copy style applying to wrong element type (e.g., pasting text style onto a shape) | Unexpected appearance changes | Only apply style properties relevant to the target element type; skip incompatible properties silently |
| PDF export producing a multi-page document for a single-slide design | Confuses users who expected single image | Default PDF export to single page; use canvas dimensions as page size |

---

## "Looks Done But Isn't" Checklist

- [ ] **Zoom:** Test drag, resize, smart guides, and export at zoom 0.5, 0.75, 1.0, 1.5, 2.0 — not just 1.0
- [ ] **Export with blend modes:** Export an image after applying blend modes; verify it matches the preview visually
- [ ] **Google Fonts in export:** Export immediately after switching to a freshly loaded Google Font; confirm correct font appears
- [ ] **Curved text export:** Export curved text element; verify character positions match preview
- [ ] **Background removal:** Test on low-end hardware (throttled CPU in DevTools); verify no tab freeze and progress shown
- [ ] **EyeDropper:** Open in Firefox; verify graceful fallback, no crash
- [ ] **Copy/paste style across slides:** Copy style on Slide 1, switch to Slide 2, paste — verify correct element is modified
- [ ] **Slide thumbnails:** Edit text on Slide 2 while Slide 1 thumbnail is visible; verify no frame drops
- [ ] **History with images:** Add 3 image elements, perform 10 actions, check browser memory via DevTools — should not grow unbounded
- [ ] **PDF export:** Export single slide as PDF; verify page size matches canvas aspect ratio
- [ ] **SVG export:** Open exported SVG in Firefox; verify it renders (even if only foreignObject-based)
- [ ] **Rulers/snap grid:** Verify ruler tick marks update correctly at all zoom levels
- [ ] **JPEG quality slider:** Export at 10% and 90% quality; verify visible difference and correct file size difference

---

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Wrong zoom coordinate system (late discovery) | HIGH | Audit every mouse event handler; introduce coordinate conversion utility; test all interaction at non-1.0 zoom |
| Blend mode export gap discovered after shipping | MEDIUM | Implement pre-compositing canvas step in export hook; may require adding `canvas` element to component tree |
| Text data model (contenteditable) entrenched | HIGH | Requires rewriting text rendering, history serialization, and export pipeline for text elements |
| WASM main thread blocking in production | MEDIUM | Refactor background removal call to use postMessage + Web Worker; requires build config changes |
| Image data URLs in history causing crashes | HIGH | Introduce image registry; requires migration of all existing history entries + project storage format |
| Thumbnails blocking UI | LOW | Add debounce + dirty flag; no data model changes required |

---

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Zoom breaks coordinate math | Canvas: zoom/pan/rulers | Drag element at zoom 0.5 and 2.0; confirm position |
| html-to-image misses blend modes | Export expandido (validate during imagem phase) | Export with blend mode active; pixel-compare to screen |
| Rich text data model | Tipografia rica (first task) | Undo mid-edit; confirm state is correct |
| WASM main thread blocking | Ferramentas de imagem (background removal) | Background removal on throttled CPU; no freeze |
| History memory explosion | Ferramentas de imagem + Slides melhorados | 50 undo entries with 3-slide + 3-image project; heap < 100MB |
| Export captures wrong zoom level | Canvas: zoom/pan | Export at each zoom level; verify output resolution |
| Google Fonts missing from export | Tipografia rica (Google Fonts) | Export with custom font; verify font correct |
| SVG export scope mismatch | Export expandido | Open SVG in non-Chrome browser; set expectation in UI |
| Curved text export break | Tipografia rica (texto curvo) | Export curved text; compare to preview |
| EyeDropper crash in Firefox | UX produtiva (eyedropper) | Test in Firefox; fallback renders |
| Thumbnail performance collapse | Slides melhorados | Profile SlideBar render with 5 slides while typing |
| Style clipboard stale closure | UX produtiva (copy/paste style) | Copy style, switch slides, paste; verify correct element |

---

## Sources

- bubkoo/html-to-image GitHub Issues: [Google fonts loading issue #207](https://github.com/bubkoo/html-to-image/issues/207), [Chrome 138 toJpeg hang #542](https://github.com/bubkoo/html-to-image/issues/542)
- [html-to-image SVG foreignObject limitations — semisignal.com](https://semisignal.com/rendering-web-content-to-image-with-svg-foreign-object/)
- [EyeDropper API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API) / [caniuse](https://caniuse.com/mdn-api_eyedropper)
- [@imgly/background-removal — npm](https://www.npmjs.com/package/@imgly/background-removal) / [ONNX runtime announcement](https://img.ly/blog/browser-background-removal-using-onnx-runtime-webgpu/)
- [Building a React Image Cropper — DEV Community](https://dev.to/mjoycemilburn/building-a-react-image-cropper-a-whole-world-of-unexpected-problems-300i)
- [Zustand stale closures — pmndrs/zustand Discussion #2335](https://github.com/pmndrs/zustand/discussions/2335)
- [OffscreenCanvas for performance — web.dev](https://web.dev/articles/offscreen-canvas)
- [SVG textPath limitations — MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/textPath)
- [SVG export font embedding — excalidraw/excalidraw issue #2192](https://github.com/excalidraw/excalidraw/issues/2192)
- [Google Fonts FOUT prevention — web.dev preload-optional-fonts](https://web.dev/articles/preload-optional-fonts)
- [Zustand performance pitfalls — philipp-raab.medium.com](https://philipp-raab.medium.com/zustand-state-management-a-performance-booster-with-some-pitfalls-071c4cbee17a)
- [jsPDF + html2canvas PDF limitations — pdfbolt.com](https://pdfbolt.com/blog/generate-html-to-pdf-with-jspdf)
- [Canvas coordinate system for zoom/pan — harrisonmilbradt.com](https://harrisonmilbradt.com/blog/canvas-panning-and-zooming)

---
*Pitfalls research for: React visual design editor (v2.0 professional features)*
*Researched: 2026-03-24*
