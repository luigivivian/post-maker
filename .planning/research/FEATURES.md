# Feature Landscape

**Domain:** Professional web-based design editor (Instagram/social media focus)
**Researched:** 2026-03-24
**Milestone:** v2.0 Editor Profissional

---

## Context: What Is Already Built

The following features exist and are excluded from this analysis (they inform dependency mapping only):

- Canvas: drag/resize/rotate (8 handles), smart guides (element + canvas center), zoom state (no UI controls yet), marquee select, group/ungroup, lock
- Text: 7 effects (neon, outline, 3d, gradient, shadow-depth, glow), 23 fonts, bold/italic/underline (all-or-nothing on whole element), alignment, sombra, stroke, letter spacing
- Images: upload + mocked Unsplash search, 5 CSS filter sliders (brightness, contrast, saturation, hue, blur), objectFit, borderRadius
- Shapes: 37 types, solid/gradient fill, cornerRadius
- Stickers: Twemoji + SVG packs
- Multi-select, batch editing, align/distribute
- Multi-slide carousel with drag reorder
- Templates (44), Brand Kit, Project Gallery
- Export: PNG/JPG at 1x/2x/3x, batch multi-format, carousel export
- Quick Wizard, Magic Brush, keyboard shortcuts (14+)
- Undo/redo history (max 50), dark theme

---

## Table Stakes

Features that users expect from a "professional editor." Missing = product feels incomplete or frustrating compared to Canva/Figma standard.

| Feature | Why Expected | Complexity | Existing Dependency |
|---------|--------------|------------|---------------------|
| Zoom controls UI (buttons + %, fit, fill) | Every design tool has visual zoom controls. Store has `zoom` state but no UI. | Low | `setZoom` already in store |
| Zoom-to-mouse (wheel + Ctrl) | Industry standard since Figma popularized it. Users try it instinctively. | Medium | Must intercept wheel events, prevent page scroll |
| Canvas pan with Space+drag or middle mouse | Without pan, users at high zoom have no way to navigate canvas. | Medium | Requires offset tracking alongside zoom |
| Snap-to-grid with visual feedback | Grid exists but snapping only triggers smart-guide logic. True pixel-perfect snapping expected. | Medium | `showGrid`, `gridSize` in store; needs snap-on-drag logic |
| Bounds checking (prevent drag outside canvas) | Canva clamps elements to canvas. Without it, elements disappear off-screen and users lose work. | Low | Integrates into `useDragResize.ts` |
| Context menu: flip, rotate 90, lock, copy, paste, send to front/back | Right-click menu is expected on every element. Partial implementation exists (ContextMenu component) but incomplete. | Low | ContextMenu component needs actions wired |
| Copy/paste style (Ctrl+Alt+C / Ctrl+Alt+V) | "Format painter" pattern is a table-stakes power-user feature. Figma has it natively. | Low | Zustand clipboard can store style object separate from full element |
| Rich inline text editing (Ctrl+B/I/U per selection) | Current bold/italic/underline applies to entire text element. Per-selection styling is standard expectation. | High | Requires contenteditable or Range API; current `InlineTextEditor` is basic |
| Image crop tool (drag handles, aspect ratio lock) | Any image tool without cropping feels unfinished. Users expect click-to-crop behavior. | High | Needs new cropping modal/overlay; current image element stores only `src` |
| Real slide thumbnails (visual preview of slide content) | Current SlideBar shows blank placeholders. Users need to see what is on each slide. | High | Requires offscreen render per slide; SlideBar component needs rework |
| Export: PNG with transparent background | Designers frequently need transparent PNGs. Current export always includes background. | Low | `html-to-image` supports `backgroundColor: null` |
| Export: JPEG quality slider | Pros expect to control file size vs quality tradeoff. | Low | `html-to-image` exposes `quality` param |

---

## Differentiators

Features that set this editor apart. Not universally expected, but provide meaningful value and distinguish the product from basic tools.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Google Fonts integration (search + preview + on-demand load) | 23 fonts is limiting. 1500+ Google Fonts via CSS `@import` or FontFace API makes the tool feel complete for typography. | Medium | Use `document.createElement('link')` to append Google Fonts CSS on demand; no npm package needed. Cache loaded fonts. |
| Rulers with draggable guide lines | Pixel-precise alignment. Figma/Photoshop standard. Drag from ruler to create guide; guides snap elements. | High | Requires ruler overlay (thin strip on top/left edge), guide state in store, and snap logic integration |
| Image blend modes (multiply, screen, overlay, soft-light, etc.) | Standard Photoshop-tier feature. CSS `mix-blend-mode` makes it nearly free to implement. 16 modes supported natively. | Low | Add `blendMode` field to `image` element type; apply via CSS `mix-blend-mode` |
| Image filter presets (Instagram-style: Clarendon, Lark, Juno, etc.) | Users expect named presets like Instagram/Lightroom. Each preset is a tuple of filter values. | Low | Compose from existing brightness/contrast/saturation/hue/blur + sepia; store as named presets array |
| Background removal (AI, client-side) | Compelling feature that feels magical. `@imgly/background-removal` runs locally in browser via ONNX/WebAssembly. ~40MB model download cached after first use. | Medium | Integration is straightforward; UX complexity is showing loading state (takes 2-5s per image) |
| Text-on-path / curved text | Differentiating typographic feature. SVG `textPath` has full support in Chrome/Firefox/Edge. Arc and circle are the most-used presets. | High | Requires rendering text as SVG instead of HTML div; must reconcile with current text element type |
| Command palette (Ctrl+K) | Power-user feature. Expected by Figma/Notion users. Fuzzy search over all available actions. | Medium | Flat list of actions registered centrally; cmdk or custom implementation; fuse.js for fuzzy match |
| Eyedropper color picker | Pick any color from the canvas. `EyeDropper` Web API available in Chrome 95+ / Edge 95+. Not available in Firefox/Safari. | Low | Use `window.EyeDropper` with feature-detect; show fallback message on unsupported browsers |
| Slide copy-between / copy background between slides | Users building carousel posts want to duplicate styling across slides. | Low | Add `copySlideBackground(fromIndex, toIndex)` and `copySlideElements(fromIndex, toIndex)` actions to store |
| Slide preview mode (fullscreen slideshow) | Lets user preview the carousel as it would appear on Instagram. | Medium | Render slides in fullscreen overlay; animate between slides with swipe/fade |
| Watermark on export | Brand protection. Users want logo/text overlaid on exported images. | Low | Render a fixed watermark element (image or text) on top of canvas before capture |
| SVG export | Vectors scale infinitely. html-to-image does not support SVG directly; needs canvas + serialize approach or dedicated serializer. | High | True SVG export requires rebuilding element serializer; complexity is high relative to value |
| PDF export | Useful for print/presentations. react-pdf or jsPDF can render from canvas image. | Medium | Wrap PNG export in jsPDF; acceptable quality for design purposes |
| Custom resolution export (e.g., 4096px wide) | Power users need exact output dimensions. | Low | Scale multiplier in html-to-image `pixelRatio` option |

---

## Anti-Features

Features to explicitly NOT build in this milestone.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Real-time collaboration | Requires WebSocket infrastructure, conflict resolution (CRDT), presence indicators. Out of scope per PROJECT.md. Single-user is the target. | Skip entirely |
| Cloud storage / account system | Requires auth, backend, storage API. LocalStorage + export covers the use case. | Keep localStorage, improve export options |
| Video / GIF export | canvas-based tools can't trivially capture animation frames. html-to-image is static only. Massive scope increase. | Skip. Document as known limitation. |
| Full SVG editor mode (bezier, anchor points, path editing) | This is Inkscape/Illustrator territory. We have shape presets — that is the right level of abstraction. | Keep the 37 preset shapes, add more if needed |
| AI image generation on canvas | Magic Brush partially addresses this. Full generative AI integration requires API keys, cost management, moderation. | Keep Magic Brush as-is |
| Mobile-first editing | Touch drag/resize at canvas scale is a separate problem. Current mouse-based architecture would need parallel touch implementation. | Stay web/desktop focused |
| Plugins/extensions system | Extensibility architecture adds complexity with limited payoff at this stage. | Hardcode features |
| History per slide | Currently history is global. Per-slide history would complicate state management significantly and rarely matters to users. | Keep global history |
| Stroke/border on images | Image borders are usually handled with shapes layered behind. Low demand relative to effort. | Recommend layered shape workaround |

---

## Feature Dependencies

```
Zoom UI controls
  └── Zoom-to-mouse (wheel) — needs UI to show current %, needs setZoom
  └── Canvas pan — depends on zoom working correctly (translate offset)
  └── Rulers — must scale with zoom level (ruler ticks must map to canvas coordinates)

Rich inline text editing
  └── Google Fonts — font must be loaded before it can render in contenteditable
  └── Text-on-path — separate rendering approach; does NOT depend on inline editing

Image crop tool
  └── Background removal — crop should be available after background is removed

Image blend modes — independent, no dependencies
Image filter presets — depends on existing filter sliders (extend, not replace)

Command palette
  └── All other features — palette must enumerate actions, so depends on actions existing first

Eyedropper — independent, integrates into any color picker field
Copy/paste style — depends on element types having stable property schemas

Slide thumbnails (real)
  └── Slide preview mode — thumbnails must work before fullscreen preview makes sense
  └── Copy between slides — independent of thumbnails, depends only on slide store actions

Export PNG transparent — independent
Export JPEG quality — independent
Export watermark — depends on export pipeline
Export PDF — depends on PNG export working correctly
Export SVG — independent but HIGH complexity; likely a separate phase
```

---

## MVP Recommendation

For v2.0 milestone, prioritize in this order:

**Phase 1 — Canvas foundations (unlocks everything else)**
1. Zoom controls UI (buttons, percent display, fit/fill shortcuts)
2. Zoom-to-mouse (Ctrl+wheel)
3. Canvas pan (Space+drag)
4. Bounds checking
5. Snap-to-grid functional (snap on element drag, not just guide lines)

**Phase 2 — Text richness (highest user pain point)**
1. Rich inline text editing (per-selection bold/italic/underline/color/size/font)
2. Google Fonts integration (search, preview, dynamic load on demand)

**Phase 3 — Image power tools**
1. Image blend modes (near-zero effort, CSS one-liner)
2. Image filter presets (Instagram names, compose from existing sliders)
3. Image crop tool (modal with handles + aspect ratio lock)
4. Background removal (@imgly/background-removal)

**Phase 4 — UX productivity**
1. Command palette (Ctrl+K, fuzzy search)
2. Copy/paste style (Ctrl+Alt+C / Ctrl+Alt+V)
3. Complete context menu (flip, rotate 90, all missing actions)
4. Eyedropper (Chrome/Edge only with feature detect)

**Phase 5 — Export expansion**
1. PNG transparent background
2. JPEG quality slider
3. Custom resolution
4. Watermark
5. PDF export
6. SVG export (flag as stretch goal — high complexity)

**Phase 6 — Slides and canvas precision**
1. Real slide thumbnails (html-to-image offscreen per slide)
2. Copy background / elements between slides
3. Slide preview mode (fullscreen)
4. Rulers + draggable guides (high complexity, lower priority than thumbnails)

**Defer to future milestone:**
- Text-on-path (SVG rendering architecture change, high complexity)
- True SVG export (needs dedicated serializer)
- Rulers (complex coordinate math, niche for Instagram editor use case)

---

## Complexity Notes

**HIGH complexity features** (require architecture changes or new rendering approach):
- Rich inline text editing: current `InlineTextEditor` uses a basic textarea. Per-selection styling requires `contenteditable` + `document.execCommand` (deprecated but still works) or Range API + span injection. Cross-browser consistency is hard. Plan for ~2-3 days implementation + testing.
- Image crop tool: needs a separate cropping UI layer (modal or in-canvas overlay), coordinate transforms between display space and image space, and must store crop state non-destructively.
- Real slide thumbnails: must render each slide's DOM to image without switching active slide. Approaches: (a) temporarily render each slide offscreen using html-to-image with a hidden canvas element; (b) cache thumbnail on each slide mutation. Option (b) is cleaner but requires debounced re-render on every edit.
- Text-on-path: requires switching text elements from HTML div to SVG `<text>/<textPath>`. Cannot use `html-to-image` for this element type without a workaround (render SVG inline, then capture). Major architecture change.
- Rulers with draggable guides: requires coordinate transform math (canvas space vs screen space vs zoom level). Guide state must live in Zustand and participate in snap calculations.

**LOW complexity features** (CSS properties or small store additions):
- Blend modes: `mix-blend-mode` CSS property. Add `blendMode` field to `ImageElement` type, apply in render.
- Filter presets: named tuples stored in `constants/editor.ts`, picker UI in ImagePanel.
- PNG transparent: `html-to-image` option `backgroundColor: null`.
- JPEG quality: `html-to-image` option `quality: 0.0-1.0`.
- Eyedropper: 15 lines of code with feature detection.
- Copy/paste style: extract subset of element props to a style clipboard in store.
- Copy between slides: two new store actions.

---

## Sources

- [Figma zoom and view options](https://help.figma.com/hc/en-us/articles/360041065034-Adjust-your-zoom-and-view-options) — MEDIUM confidence (official Figma docs)
- [Figma guides documentation](https://help.figma.com/hc/en-us/articles/360040449713-Add-guides-to-the-canvas-or-frames) — MEDIUM confidence (official Figma docs)
- [EyeDropper API browser support — Chrome 95+, no Firefox/Safari](https://caniuse.com/mdn-api_eyedropper) — HIGH confidence (Can I Use)
- [EyeDropper API MDN](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API) — HIGH confidence (MDN)
- [@imgly/background-removal npm](https://www.npmjs.com/package/@imgly/background-removal) — HIGH confidence (official npm)
- [imgly background removal GitHub](https://github.com/imgly/background-removal-js) — HIGH confidence (official repo)
- [SVG textPath browser support](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/textPath) — HIGH confidence (MDN)
- [CSS mix-blend-mode MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode) — HIGH confidence (MDN)
- [Command palette UX patterns](https://medium.com/design-bootcamp/command-palette-ux-patterns-1-d6b6e68f30c1) — MEDIUM confidence (community article)
- [Figma copy/paste properties](https://help.figma.com/hc/en-us/articles/4412765442967-Copy-and-paste-properties-between-layers) — MEDIUM confidence (official Figma docs)
- [html-to-image alternatives 2025](https://portalzine.de/best-html-to-canvas-solutions-in-2025/) — MEDIUM confidence (third-party review)
- [Wheel zoom handling trackpad vs mouse](https://tigerabrodi.blog/how-to-handle-trackpad-pinch-to-zoom-vs-two-finger-scroll-in-javascript-canvas-apps) — MEDIUM confidence (technical blog)
- [Top React image cropping libraries](https://blog.logrocket.com/top-react-image-cropping-libraries/) — MEDIUM confidence (LogRocket)
- [RulersGuides.js](https://mark-rolich.github.io/RulersGuides.js/) — MEDIUM confidence (community library)
