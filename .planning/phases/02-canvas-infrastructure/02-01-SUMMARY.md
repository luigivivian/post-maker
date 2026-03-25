---
phase: 02-canvas-infrastructure
plan: 01
subsystem: canvas
tags: [zoom, pan, coordinate-math, canvas-transform, tdd]
dependency_graph:
  requires: [Phase 01 complete]
  provides: [screenToCanvas, canvasToScreen, fitToScreen, clampToBounds, zoom/pan infrastructure]
  affects: [Canvas.tsx, DraggableElement.tsx, useDragResize.ts, ZoomToolbar.tsx]
tech_stack:
  added: [canvasMath utilities]
  patterns: [translate+scale transformOrigin:0 0, zoom-to-mouse wheel handler, stale closure avoidance via ref, zoom param replace getScale()]
key_files:
  created:
    - src/utils/canvasMath.ts
    - src/utils/__tests__/canvasMath.test.ts
    - src/components/canvas/ZoomToolbar.tsx
  modified:
    - src/types/editor.ts
    - src/store/useEditorStore.ts
    - src/store/__tests__/useEditorStore.test.ts
    - src/components/canvas/Canvas.tsx
    - src/components/canvas/DraggableElement.tsx
    - src/components/canvas/index.ts
    - src/hooks/useDragResize.ts
    - src/components/layout/Toolbar.tsx
decisions:
  - Canvas uses translate(panOffset)+scale(zoom) with transformOrigin:0 0 (not center) to enable zoom-to-mouse math
  - canvasRef removed from useDragResize — zoom prop replaces getScale() for simpler, testable delta math
  - Ctrl+1 handler placed in Canvas.tsx useEffect (has viewport access) rather than useKeyboardShortcuts (no viewport ref)
  - handleWheelRef pattern prevents stale closure on zoom/panOffset in wheel handler
  - customGuides excluded from HistoryEntry (viewport UI state like panOffset)
metrics:
  duration: ~25 minutes
  completed: 2026-03-25T01:25:37Z
  tasks: 3
  files_created: 3
  files_modified: 8
---

# Phase 02 Plan 01: Canvas Transform Foundation Summary

**One-liner:** Replaced center-scale transform with translate+scale (transformOrigin 0 0) enabling zoom-to-mouse and pan, with screenToCanvas/canvasToScreen coordinate math utilities and a floating ZoomToolbar.

## Tasks Completed

| Task | Description | Commit | Type |
|------|-------------|--------|------|
| 1 | Types, store updates, coordinate math utilities with TDD | 0b0c842 | feat (TDD) |
| 2 | Canvas.tsx restructure with translate+scale, pan, zoom-to-mouse | 3561178 | feat |
| 3 | ZoomToolbar component and Ctrl+1 fit-to-screen shortcut | c4be639 | feat |

## What Was Built

**Coordinate Math Utilities (src/utils/canvasMath.ts):**
- `screenToCanvas(clientX, clientY, wrapperRect, zoom, panOffset)` — converts screen pixels to canvas-space coordinates
- `canvasToScreen(canvasX, canvasY, zoom, panOffset)` — inverse transform
- `fitToScreen(canvasW, canvasH, vpW, vpH, padding)` — computes zoom level to fit canvas in viewport
- `clampToBounds(x, y, w, h, canvasW, canvasH)` — enforces 20% minimum visibility rule

**Canvas Transform Model (Canvas.tsx):**
- Outer viewport `div ref={viewportRef}` with `overflow:hidden`, `position:relative`
- Transform container: `transform: translate(panOffset.x, panOffset.y) scale(zoom)`, `transformOrigin: 0 0`
- Pan mode: Space+drag (window keydown/keyup) and middle mouse button
- Zoom-to-mouse: `addEventListener('wheel', fn, { passive: false })` with ref pattern to avoid stale closure
- Center on mount and on format change
- Ctrl+1: fit-to-screen via `fitToScreen` utility + center pan calculation

**Store Updates:**
- `CustomGuide` type: `{ id, orientation: 'horizontal'|'vertical', position }`
- `customGuides: CustomGuide[]` in state (excluded from history)
- `addCustomGuide(guide)` / `removeCustomGuide(id)` actions
- `setZoom` clamp updated from [0.5, 2.0] to [0.1, 5.0]

**useDragResize.ts:**
- Removed `canvasRef` and `getScale()` callback
- Now accepts `zoom: number` directly
- Drag delta: `(ev.clientX - startX) / zoom` (screen pixels to canvas pixels)
- Resize delta: `(ev.clientX - rs.startX) / zoom`

**ZoomToolbar.tsx:**
- Position: `absolute`, `bottom: 16px`, `right: 16px`, `zIndex: 9999`
- Buttons: ZoomOut | `{Math.round(zoom * 100)}%` | ZoomIn | separator | Maximize (fit-to-screen)
- Percentage color: `var(--accent)` when zoom != 1, else `var(--text-primary)`
- Zoom +/- anchors to viewport center for smooth UX
- Tooltips in Portuguese: "Diminuir zoom", "Aumentar zoom", "Ajustar ao ecra"

**Toolbar.tsx:**
- Range updated to min=10 max=500 (was 50-200)
- ZoomOut/ZoomIn delegates clamping to store's `setZoom` (no more `Math.max(0.5, ...)`)

## Tests

- 14 unit tests for canvasMath utilities (all 4 functions with edge cases)
- 7 new store tests: zoom clamping at [0.1, 5.0], addCustomGuide, removeCustomGuide, history isolation
- 138 total tests pass, 0 failures
- Build: `npm run build` exits 0 (no TypeScript errors)

## Deviations from Plan

**Auto-added:**
1. [Rule 2 - Missing] Imported `fitToScreen` at top of Canvas.tsx statically instead of using `require()` dynamic import that was in the plan draft — static import is correct for Vite/TypeScript modules.

None that changed behavior — plan executed as written.

## Known Stubs

- `boundsGlow` state and `setBoundsGlow` are declared in Canvas.tsx but suppressed with `void` — they are placeholders per plan comment "for future use in Plan 03"
- ZoomToolbar Ctrl+1 handling is duplicated in Canvas.tsx useEffect — intentional per plan design (Canvas has viewport ref access)

## Self-Check: PASSED

All created files exist. All commit hashes confirmed in git log.
