# Phase 2: Canvas Infrastructure - Context

**Gathered:** 2026-03-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Users can navigate the canvas at any zoom level with precise snapping and element bounds control. Delivers: zoom controls (buttons + Ctrl+Scroll + Ctrl+0), pan (Space+drag + middle mouse), pixel rulers with draggable custom guides, snap-to-grid with distance labels, and bounds checking preventing elements from being fully dragged off-canvas.

</domain>

<decisions>
## Implementation Decisions

### Zoom & Pan Controls
- **D-01:** Zoom controls appear as a floating mini toolbar in the bottom-right corner of the canvas area (Figma/Canva style) with −/+/reset buttons and percentage indicator
- **D-02:** Zoom range is 10%–500% with 10% step increments. Current store clamps to 50%-200% — must be updated
- **D-03:** Pan via Space+drag (hand cursor) AND middle mouse button — both methods available simultaneously
- **D-04:** Zoom-to-mouse with Ctrl+Scroll — zoom anchors to cursor position so elements don't jump
- **D-05:** "Fit to screen" button included with Ctrl+1 shortcut — calculates zoom to fit full canvas in viewport. Ctrl+0 resets to 100%

### Rulers & Custom Guides
- **D-06:** Claude's Discretion — ruler visual design (tick marks, intervals, labels). Must work well with dark theme and update with zoom level changes
- **D-07:** Claude's Discretion — guide creation interaction model (drag from ruler or click-to-place). Must support both horizontal and vertical guides
- **D-08:** Custom guides snap elements — guides are active snap targets, not just visual references
- **D-09:** Guide lines appear as cyan (#00BFFF) dashed lines, distinct from magenta smart guides

### Snap & Grid Behavior
- **D-10:** All snap targets active simultaneously: grid + custom guides + element-to-element (smart guides). Nearest snap point wins. Grid snap togglable independently
- **D-11:** Grid size presets: 8, 16, 32, 64px via dropdown selector. Current gridSize store field already exists for visual overlay
- **D-12:** Distance labels show small "24px"-style measurements between element edges when aligning/snapping, with thin measurement lines (Figma-style red overlays)

### Bounds Checking
- **D-13:** Elements can be partially off-canvas but at least 20% of element area must remain visible — prevents "lost" elements while allowing bleeding-edge layouts
- **D-14:** Red glow on canvas edge when element hits the bounds limit — brief highlight as visual feedback

### Claude's Discretion
Claude has flexibility on D-06 (ruler design) and D-07 (guide creation interaction). Constraints:
- Dark theme compatibility (--bg-primary, --accent CSS variables)
- Rulers must update tick marks as zoom changes
- Guides must support both horizontal and vertical creation
- Must feel consistent with existing SmartGuides and GridOverlay components

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Canvas System
- `src/components/canvas/Canvas.tsx` — Main canvas component with clientToCanvas() (zoom-unaware, needs upgrade to screenToCanvas)
- `src/components/canvas/GridOverlay.tsx` — Existing SVG pattern grid overlay (visual only)
- `src/components/canvas/SmartGuides.tsx` — Element-to-element snap guide rendering (magenta lines)
- `src/components/canvas/DraggableElement.tsx` — Element drag/select handling

### Hooks
- `src/hooks/useDragResize.ts` — Drag + resize with 8 handles; uses CANVAS_BASE_SIZE/rect.width for scale (zoom-unaware, needs update)
- `src/hooks/useSmartGuides.ts` — Smart guide computation (snap logic for element alignment)
- `src/hooks/useKeyboardShortcuts.ts` — Keyboard handler (Ctrl+0 stub may already exist from Phase 1)

### Store & Types
- `src/store/useEditorStore.ts` — Zustand store: zoom (clamped 0.5-2.0, needs 0.1-5.0), panOffset, setZoom, setPanOffset, gridSize, showGrid
- `src/types/editor.ts` — Type definitions for elements, canvas state
- `src/constants/editor.ts` — CANVAS_BASE_SIZE = 500, FORMATS

### Project Context
- `.planning/PROJECT.md` — Key decisions, constraints (client-side only, JSON clone history)
- `.planning/REQUIREMENTS.md` — CANVAS-01 through CANVAS-08 requirements for this phase
- `.planning/phases/01-types-store-foundation/01-CONTEXT.md` — Phase 1 decisions (panOffset excluded from history, flat store pattern)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `GridOverlay` component — SVG pattern grid, can be extended with snap behavior
- `SmartGuides` component + `useSmartGuides` hook — Existing element-to-element snap logic to integrate with grid snap
- `useDragResize` hook — Core drag/resize logic, needs zoom-aware coordinate transforms
- `clientToCanvas()` in Canvas.tsx — Coordinate conversion, needs upgrade to account for zoom+panOffset

### Established Patterns
- **Store**: Flat state fields (zoom, panOffset, gridSize, showGrid) already exist from Phase 1
- **SVG overlays**: GridOverlay uses SVG pattern for rendering — rulers and guides can follow same pattern
- **Smart guides**: Magenta lines rendered as absolute-positioned divs with pointer-events: none
- **Constants**: CANVAS_BASE_SIZE = 500px, formats define aspect ratios

### Integration Points
- `Canvas.tsx` — Must wrap canvas content in zoom/pan transform container
- `useDragResize.ts` — Must use screenToCanvas() for all mouse→canvas coordinate conversions
- `useSmartGuides.ts` — Must integrate grid snap and custom guide snap alongside element snap
- `useEditorStore.ts` — setZoom clamp must be updated from 0.5-2.0 to 0.1-5.0
- `useKeyboardShortcuts.ts` — Add Ctrl+1 (fit to screen), Space (pan mode toggle)

</code_context>

<specifics>
## Specific Ideas

- Zoom controls styled as floating bottom-right toolbar (like Figma/Canva)
- Distance labels like Figma's red measurement overlays between element edges
- Cyan (#00BFFF) dashed lines for custom guides vs magenta for smart guides — clear visual distinction
- Red edge glow on canvas boundary when bounds checking triggers

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 02-canvas-infrastructure*
*Context gathered: 2026-03-24*
