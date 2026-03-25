---
phase: 02-canvas-infrastructure
plan: "02"
subsystem: ui
tags: [react, canvas, ruler, svg, custom-guides, resize-observer]

requires:
  - phase: 02-01
    provides: Canvas viewport with zoom/pan, canvasMath utilities, CustomGuide type and store actions

provides:
  - SVG-based Ruler component with zoom-aware tick marks for horizontal and vertical edges
  - RulerCorner 20x20 square at ruler intersection
  - getRulerInterval() pure function exported for testing (magnitude-based normalization)
  - CustomGuides component rendering cyan dashed lines in canvas space
  - Drag-from-ruler guide creation with live preview line
  - Double-click guide deletion
  - ResizeObserver in Canvas for reactive viewport size tracking

affects: [03-rich-text, canvas-infrastructure, any future canvas enhancement]

tech-stack:
  added: []
  patterns:
    - "SVG-based ruler with visible range calculation: only iterate ticks in viewport for performance"
    - "Magnitude-based tick interval: normalize raw interval to nearest 1/2/5/10 multiple"
    - "Canvas-space guides: render guides inside canvas div so transform applies automatically"
    - "Drag preview in screen space: live preview outside transform container"
    - "globalThis polyfill in test setup for browser APIs not in jsdom"

key-files:
  created:
    - src/components/canvas/Ruler.tsx
    - src/components/canvas/CustomGuides.tsx
    - src/components/canvas/__tests__/Ruler.test.tsx
    - src/test/setup.ts
  modified:
    - src/components/canvas/Canvas.tsx
    - src/components/canvas/index.ts

key-decisions:
  - "Rulers use SVG for precise tick positioning — consistent with GridOverlay pattern"
  - "Custom guides rendered inside canvas div (canvas-space) so transform/zoom/pan applies automatically"
  - "Drag preview rendered in viewport-space (outside transform) to avoid scale distortion during drag"
  - "ResizeObserver tracks viewport size reactively — rulers always correct even when panel width changes"
  - "globalThis instead of global for ResizeObserver polyfill — avoids TypeScript error in browser tsconfig scope"

patterns-established:
  - "Visible range optimization: getRulerInterval reduces tick count at any zoom, firstTick floors to interval"
  - "Guide z-index hierarchy: SmartGuides 9990 > CustomGuides 9985 (per UI-SPEC)"

requirements-completed: [CANVAS-04, CANVAS-05]

duration: 7min
completed: 2026-03-25
---

# Phase 02 Plan 02: Rulers and Custom Guides Summary

**Pixel rulers with zoom-aware SVG tick marks on canvas edges, plus draggable cyan custom guide lines with double-click deletion**

## Performance

- **Duration:** ~7 min
- **Started:** 2026-03-25T01:28:00Z
- **Completed:** 2026-03-25T01:32:25Z
- **Tasks:** 2
- **Files modified:** 6 (4 created, 2 modified)

## Accomplishments

- Horizontal and vertical SVG rulers with major + minor tick marks, zoom-aware interval via `getRulerInterval()`
- RulerCorner square at top-left intersection
- 7 unit tests for `getRulerInterval` covering zoom 0.1, 0.5, 1, 2, 5
- CustomGuides component renders cyan (#00BFFF) dashed lines at zIndex 9985
- Drag-from-ruler creates guides: live preview line during drag, commits on mouseup with canvas-space conversion
- Double-click on any guide removes it via `removeCustomGuide`

## Task Commits

1. **Task 1: Ruler component with zoom-aware tick marks and RulerCorner** - `79b9067` (feat)
2. **Task 2: CustomGuides component with drag-from-ruler and double-click deletion** - `7729591` (feat)
3. **Fix: globalThis polyfill for ResizeObserver in test setup** - `0cd4a32` (fix)

## Files Created/Modified

- `src/components/canvas/Ruler.tsx` - SVG ruler component (horizontal + vertical), RulerCorner, getRulerInterval
- `src/components/canvas/__tests__/Ruler.test.tsx` - 7 unit tests for getRulerInterval
- `src/components/canvas/CustomGuides.tsx` - Renders cyan dashed guide lines, handles double-click deletion
- `src/components/canvas/Canvas.tsx` - Added Ruler/RulerCorner rendering, ResizeObserver, handleGuideStart, drag preview
- `src/components/canvas/index.ts` - Export Ruler, RulerCorner, CustomGuides
- `src/test/setup.ts` - Created with @testing-library/jest-dom and ResizeObserver polyfill

## Decisions Made

- Used SVG for rulers (consistent with GridOverlay, precise positioning)
- Guides rendered in canvas-space div so transform auto-applies at any zoom
- Drag preview in screen-space (avoids zoom distortion during active drag)
- `globalThis` instead of `global` for ResizeObserver mock (TypeScript compliance)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] ResizeObserver not defined in jsdom test environment**
- **Found during:** Task 2 verification (vitest run)
- **Issue:** ResizeObserver API is unavailable in jsdom — 5 App.test.tsx tests failed with "ResizeObserver is not defined"
- **Fix:** Added globalThis polyfill to src/test/setup.ts
- **Files modified:** src/test/setup.ts
- **Verification:** All 213 tests pass after fix
- **Committed in:** 0cd4a32

---

**Total deviations:** 1 auto-fixed (Rule 1 - Bug)
**Impact on plan:** Necessary fix for test environment compatibility. No scope creep.

## Issues Encountered

None beyond the ResizeObserver polyfill (documented above).

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Rulers and custom guides fully operational
- Phase 02 Plan 03 (snap-to-grid, distance labels) can proceed
- All canvas infrastructure building blocks in place: zoom, pan, rulers, guides

---
*Phase: 02-canvas-infrastructure*
*Completed: 2026-03-25*
