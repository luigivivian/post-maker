---
phase: 03-rich-text-google-fonts
plan: 03
subsystem: canvas/text-on-path
tags: [text-on-path, svg, curved-text, properties-panel, textPath]
dependency_graph:
  requires: [03-01]
  provides: [svg-text-on-path-rendering, TextoCurvo-controls]
  affects: [ElementContent, PropertiesPanel]
tech_stack:
  added: []
  patterns: [SVG-textPath-element, generateTextPath-helper, disabled-controls-opacity]
key_files:
  created: []
  modified:
    - src/components/canvas/ElementContent.tsx
    - src/components/panels/PropertiesPanel.tsx
decisions:
  - generateTextPath returns SVG path d-string for arc/circle/wave shapes with CW/CCW variants
  - SVG shadow uses feDropShadow filter (defs per element id) rather than CSS textShadow
  - ToggleButton style prop not supported — removed flex:1 style override, accepted default flex layout
  - IconButton uses icon prop not children — SVG icons passed via icon prop
  - Tooltip wrapping via title prop on IconButton — works since main repo ui/ is used at build time
  - Disabled controls use opacity:0.4 + pointerEvents:none CSS inline on wrapper divs
metrics:
  duration: ~10min
  completed: 2026-03-25T03:06:38Z
  tasks: 2
  files: 2
---

# Phase 03 Plan 03: Text-on-Path SVG Rendering + Texto Curvo Controls Summary

SVG text-on-path rendering for arc/circle/wave paths with live-preview "Texto Curvo" controls in PropertiesPanel — delivers TEXT-05 requirement for curved text.

## What Was Built

**Task 1 — SVG text-on-path rendering in ElementContent:**
- Added `generateTextPath(shape, radius, direction, width, height): string` helper function
- Generates arc, circle, and wave SVG path strings with clockwise/counterclockwise variants
- Arc: semicircular arc at given radius from element center
- Circle: two-arc full circle path for complete text wrapping
- Wave: S-curve quadratic bezier spanning element width
- SVG rendering block when `el.textPath?.enabled` — returns SVG element with `<defs>`, `<path>`, and `<text><textPath>` structure
- `startOffset="50%"` + `textAnchor="middle"` for centered text on path
- Shadow support via SVG `feDropShadow` filter in `<defs>`
- Stroke support via `stroke` and `strokeWidth` attributes on `<text>`
- RichSpans ignored for path text (plain text only, D-12 guard preserved in renderRichText)

**Task 2 — Texto Curvo controls in PropertiesPanel:**
- Imported `TextPathConfig` from `@/types/editor`
- Added "Texto Curvo" collapsible Section (defaultOpen=false) after Espacamento section
- Enable toggle using ToggleButton (Ativado/Desativado labels)
- Shape selector: arc/circle/wave with inline SVG icons and Arco/Circulo/Onda labels (title tooltip)
- Radius Slider (min=50, max=400) for path curvature control
- Direction toggles: Horario (clockwise) / Anti-Horario (counterclockwise)
- All controls wrapped with opacity:0.4 + pointerEvents:none when textPath is disabled
- All updateElement calls spread full TextPathConfig to prevent field loss on partial update

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Fixed ToggleButton style prop not supported**
- **Found during:** Task 2 implementation
- **Issue:** ToggleButton component interface does not accept `style` prop — would cause TypeScript error
- **Fix:** Removed `style={{ flex: 1 }}` from direction ToggleButtons. Default flex layout from parent container provides equivalent UI.
- **Files modified:** `src/components/panels/PropertiesPanel.tsx`
- **Commit:** ec51dbb

**2. [Rule 1 - Bug] Fixed IconButton API — uses `icon` prop not children**
- **Found during:** Task 2 implementation
- **Issue:** IconButton component takes `icon: ReactNode` prop, not children. Plan spec showed `<IconButton>...svg...</IconButton>` pattern which would fail TypeScript.
- **Fix:** Moved SVG icon to `icon={...}` prop. Added `aria-label` to the SVG element directly for accessibility. Used `title` prop on IconButton for Tooltip (Arco/Circulo/Onda).
- **Files modified:** `src/components/panels/PropertiesPanel.tsx`
- **Commit:** ec51dbb

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | 9d2da30 | feat(03-03): SVG text-on-path rendering in ElementContent |
| 2 | ec51dbb | feat(03-03): Texto Curvo controls section in PropertiesPanel |

## Known Stubs

None — `generateTextPath` produces real SVG path data, ElementContent renders SVG textPath, and PropertiesPanel controls wire directly to `updateElement` with TextPathConfig. No placeholder values flow to UI.

## Self-Check: PASSED

- FOUND: src/components/canvas/ElementContent.tsx (contains generateTextPath, textPath?.enabled, textPath SVG rendering)
- FOUND: src/components/panels/PropertiesPanel.tsx (contains Texto Curvo, TextPathConfig import, 6 textPath refs, Arco/Circulo/Onda, Raio, Horario/Anti-Horario, min={50} max={400})
- FOUND: commit 9d2da30 (Task 1)
- FOUND: commit ec51dbb (Task 2)
- Build: npm run build exits 0
