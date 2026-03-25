# Phase 3: Rich Text & Google Fonts - Context

**Gathered:** 2026-03-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Users can apply per-character styling within text elements (bold, italic, underline, color, font, size per selection) and choose from a curated library of ~100-150 Google Fonts with search and category browsing. Users can also apply curved/arc text paths via controls in the properties panel. Delivers: inline rich text editing with floating toolbar, Google Fonts panel with on-demand loading, and text-on-path with slider controls.

</domain>

<decisions>
## Implementation Decisions

### Inline Editing Toolbar
- **D-01:** Floating toolbar above selection (Notion/Medium style) — appears near selected text, disappears when not editing. Contextual and minimal.
- **D-02:** Toolbar contains: Bold, Italic, Underline buttons + Font picker dropdown + Color picker. No inline font size (use properties panel for size).
- **D-03:** Both keyboard shortcuts (Ctrl+B/I/U) AND toolbar buttons work during inline editing. Power users use keys, casual users use buttons.
- **D-04:** Double-click text element places cursor at click position (not select-all). Natural text editing behavior like Canva/Figma.

### Google Fonts Browsing
- **D-05:** Dedicated fonts panel in sidebar (like existing panels) with search bar, category tabs (Sans, Serif, Display, Handwriting, Mono), and scrollable font list. Each font previewed in its own typeface.
- **D-06:** Curated top ~100-150 popular Google Fonts. Static JSON list with font metadata — no API key needed. Ship bundled.
- **D-07:** Recent fonts section at top of panel showing last 5-8 used fonts. Auto-tracked, no user action needed.
- **D-08:** Fonts loaded on-demand via FontFace API when selected or scrolled into preview view.

### Per-Span Styling Scope
- **D-09:** Full per-span styling — users can select a word and change its color, font, AND size independently. Matches the existing RichSpan type fields exactly (bold, italic, underline, color, fontSize, fontFamily).
- **D-10:** When selection spans multiple styles, toolbar shows "Mixed" indicator (dash or label). Clicking a button applies uniformly to entire selection. Standard behavior (Google Docs, Canva).

### Text-on-Path Controls
- **D-11:** Shape selector (arc/circle/wave) plus radius slider and direction toggle (CW/CCW). Controls live in a "Texto Curvo" section in the properties panel when a text element is selected.
- **D-12:** Plain text only when curved — RichSpans ignored when textPath is enabled. Uses element's base font/color/size. Much simpler SVG rendering, consistent with how most editors handle this.
- **D-13:** Live preview updates as user adjusts slider/shape/direction.

### Claude's Discretion
Claude has flexibility on:
- Internal rendering approach for rich spans (contentEditable vs custom cursor implementation)
- Font loading strategy details (intersection observer for preview vs eager load on scroll)
- Floating toolbar positioning logic (above vs below selection, viewport edge handling)
- Category classification of the curated font list
- SVG path generation math for text-on-path

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Type System & Store
- `src/types/editor.ts` — RichSpan interface (offset, length, bold, italic, underline, color, fontSize, fontFamily), TextPathConfig interface (enabled, shape, radius, startAngle, direction), TextElement with richSpans? and textPath? fields
- `src/store/useEditorStore.ts` — Zustand store with applyDefaults() that normalizes richSpans to [] for old elements

### Existing Text Components
- `src/components/canvas/InlineTextEditor.tsx` — Current plain-text inline editor using contentEditable. Must be upgraded to support rich span rendering and floating toolbar.
- `src/components/panels/` — Existing panel pattern to follow for new Fonts panel

### Constants & Fonts
- `src/constants/editor.ts` — Current FONTS array (25 static FontPreset entries), TEXT_PRESETS, CREATIVE_TEXTS. FontPreset has name, label, style, url fields.

### Prior Phase Context
- `.planning/phases/01-types-store-foundation/01-CONTEXT.md` — Phase 1 decisions: RichSpan[] run-based model, optional fields with applyDefaults(), flat store pattern
- `.planning/phases/02-canvas-infrastructure/02-CONTEXT.md` — Phase 2 decisions: zoom/pan transform model (affects text element coordinate math)

### Project Context
- `.planning/PROJECT.md` — Constraints: Google Fonts via CSS import (no self-hosting), client-side only
- `.planning/REQUIREMENTS.md` — TEXT-01 through TEXT-05 requirements for this phase

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `InlineTextEditor.tsx` — Current contentEditable editor with text effect rendering. Must be extended, not replaced.
- `FONTS` array — 25 curated fonts already defined with name/label/style. Expand to ~100-150 with same FontPreset shape.
- `RichSpan` type — Already defined in types/editor.ts with all needed fields (offset, length, bold, italic, underline, color, fontSize, fontFamily)
- `TextPathConfig` type — Already defined with arc/circle/wave shapes, radius, startAngle, direction
- `applyDefaults()` in store — Already normalizes richSpans to [] for backwards compatibility
- Panel component pattern — Sidebar panels follow consistent pattern (BackgroundPanel, ImagePanel, etc.)

### Established Patterns
- **Store**: Flat state fields, actions on EditorActions interface
- **History**: JSON.parse/stringify deep clone — richSpans must serialize cleanly (no functions, no circular refs)
- **Components**: Panels in `src/components/panels/`, canvas overlays in `src/components/canvas/`
- **CSS**: Dark theme with CSS variables (--bg-primary, --accent, --text-primary)
- **IDs**: nanoid() for all generated identifiers

### Integration Points
- `InlineTextEditor.tsx` — Primary file to upgrade for rich text editing + floating toolbar
- `src/components/panels/` — New FontsPanel component
- `src/components/canvas/ElementContent.tsx` — Must render richSpans visually on canvas (non-editing mode)
- `src/hooks/useKeyboardShortcuts.ts` — Ctrl+B/I/U stubs already exist from Phase 1, need actual implementation
- `src/store/useEditorStore.ts` — New actions: updateRichSpans, setTextPath, addRecentFont
- Export pipeline (`useExport.ts`, html-to-image) — Must verify Google Fonts render in exports

</code_context>

<specifics>
## Specific Ideas

- Floating toolbar styled consistently with dark theme (--bg-secondary background, subtle shadow)
- Font panel with category tabs similar to existing panel tab patterns
- "Texto Curvo" section in properties panel with visual shape selector icons
- Mixed-state indicator in toolbar when multi-style selection is active

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 03-rich-text-google-fonts*
*Context gathered: 2026-03-24*
