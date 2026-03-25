---
phase: 02-canvas-infrastructure
plan: "03"
subsystem: canvas-snap-system
tags: [snap, grid, bounds, distance-labels, toolbar]
dependency_graph:
  requires: [02-01, 02-02]
  provides: [grid-snap, custom-guide-snap, bounds-clamping, distance-labels, grid-size-dropdown]
  affects: [canvas-interaction, drag-resize, smart-guides]
tech_stack:
  added: []
  patterns:
    - nearest-wins snap priority across all snap target types
    - bounds clamping with 20% minimum visibility rule
    - Figma-style distance labels from guide distance data
    - type-based guide color differentiation
key_files:
  created:
    - src/hooks/useSmartGuides.ts
    - src/components/canvas/DistanceLabel.tsx
    - src/components/canvas/SmartGuides.tsx
    - src/hooks/__tests__/useSmartGuides.test.ts
    - src/hooks/__tests__/useDragResize.test.ts
  modified:
    - src/hooks/useDragResize.ts
    - src/components/canvas/Canvas.tsx
    - src/components/canvas/DraggableElement.tsx
    - src/components/canvas/index.ts
    - src/components/layout/Toolbar.tsx
decisions:
  - Grid snap only activates when showGrid is true — prevents invisible snap confusion
  - Nearest-wins implemented via bestDx/bestDy tracking reset on each better match
  - Canvas center snap runs first but can be overridden by closer grid/guide/element targets
  - Distance label data attached directly to GuideLine interface (distance/labelStart/labelEnd optional fields)
  - bounds clamping in useDragResize only when canvasWidth/canvasHeight provided (backward compatible)
metrics:
  duration: "~8 minutes"
  completed_date: "2026-03-25"
  tasks_completed: 2
  files_created: 5
  files_modified: 5
---

# Phase 02 Plan 03: Snap System Extension, Bounds Checking, and Distance Labels Summary

Unified snap system with grid snap + custom guide snap + element-to-element snap (nearest-wins priority), bounds clamping to 20% minimum visibility with red glow, Figma-style distance labels between aligned elements, and grid size preset dropdown (8/16/32/64).

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Extend useSmartGuides with grid snap, custom guide snap, distance data | b6e2aa1 | useSmartGuides.ts, Canvas.tsx, useSmartGuides.test.ts |
| 2 | Bounds checking, BoundsGlow, DistanceLabel, grid size dropdown | d67cda0 | useDragResize.ts, DistanceLabel.tsx, SmartGuides.tsx, Canvas.tsx, DraggableElement.tsx, Toolbar.tsx |

## What Was Built

### Task 1: Extended Snap System

`src/hooks/useSmartGuides.ts` was created fresh (new file in the worktree). The hook provides `computeSnap()` with a unified snap pipeline:

1. **Canvas center snap** — element center aligns to canvas center X/Y
2. **Element-to-element snap** — edges and centers align with other elements, with distance label data computed when elements have a vertical/horizontal gap
3. **Grid snap** (new) — element left/center/right edges snap to nearest gridSize multiple when `gridEnabled=true`
4. **Custom guide snap** (new) — element edges snap to `CustomGuide` positions from the store

Nearest-wins priority: `bestDx` / `bestDy` variables track the closest match and are only replaced when a strictly smaller diff is found.

`GuideLine` interface extended with:
- `type: 'center' | 'edge' | 'canvas-center' | 'grid' | 'custom-guide'`
- `distance?: number` — gap in px between aligned element edges
- `labelStart?: number` — perpendicular axis start for measurement line
- `labelEnd?: number` — perpendicular axis end for measurement line

`Canvas.tsx` updated to pass `gridEnabled: showGrid`, `gridSize`, and `customGuides` to `useSmartGuides`.

### Task 2: Bounds Checking, Visual Feedback, and Toolbar

**useDragResize.ts** — imports `clampToBounds` from `@/utils/canvasMath`, adds `canvasWidth`, `canvasHeight`, and `onBoundsHit` to options interface. After snap is applied in the drag handler, `clampToBounds()` enforces 20% minimum visibility. `onBoundsHit()` is called when clamping occurs.

**Canvas.tsx** — `handleBoundsHit` callback sets `boundsGlow` state for 500ms, applying `inset 0 0 12px 4px rgba(255, 69, 58, 0.6)` box-shadow to the canvas div. Distance labels rendered by filtering `activeGuides` for guides with `distance != null`.

**DistanceLabel.tsx** — Renders measurement line + label pill (`rgba(255, 69, 58, 0.85)` background, `fontSize: 10`, `padding: '2px 4px'`, `zIndex: 9991`) between two aligned element edges during drag.

**SmartGuides.tsx** — Type-based color differentiation:
- `grid` → `var(--accent)` (#0A84FF)
- `custom-guide` → `#00BFFF`
- `center`, `edge`, `canvas-center` → `#FF00FF` (magenta)

**Toolbar.tsx** — Grid size `<select>` dropdown with options 8px/16px/32px/64px. Calls `setGridSize` on change. Disabled (opacity 0.4, pointerEvents none) when `showGrid` is false.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Canvas center snap interfered with custom guide snap test**
- **Found during:** Task 1 test (useSmartGuides.test.ts)
- **Issue:** Test placed element at x=197 with guide at 200. Canvas center at x=250, element center=247, diff=3. Custom guide diff=3. Same diff, canvas-center ran first and won.
- **Fix:** Moved test element to x=97 with guide at 100 (element center far from canvas center 250), so custom guide wins unambiguously.
- **Files modified:** src/hooks/__tests__/useSmartGuides.test.ts

## Known Stubs

None. All snap targets are wired to live store data. Distance labels render from real snap computation. Grid size dropdown reads/writes actual `gridSize` store field.

## Self-Check: PASSED

All files verified present:
- FOUND: src/hooks/useSmartGuides.ts
- FOUND: src/hooks/__tests__/useSmartGuides.test.ts
- FOUND: src/hooks/__tests__/useDragResize.test.ts
- FOUND: src/components/canvas/DistanceLabel.tsx
- FOUND: src/components/canvas/SmartGuides.tsx

All commits verified:
- 4df8b18: test(02-03): add failing tests for useSmartGuides
- b6e2aa1: feat(02-03): extend useSmartGuides
- d67cda0: feat(02-03): add bounds checking, DistanceLabel, BoundsGlow, grid size dropdown
