---
phase: 01-types-store-foundation
plan: 01
subsystem: types-store
tags: [typescript, zustand, types, store, foundation]
dependency_graph:
  requires: []
  provides:
    - RichSpan interface for run-based rich text (Phase 3)
    - TextPathConfig interface for text-on-path (Phase 3)
    - CropBox interface for image cropping (Phase 4)
    - styleClipboard store field for copy/paste style (Phase 6)
    - commandPaletteOpen store field for Ctrl+K UX (Phase 6)
    - cropModeId store field for image crop mode (Phase 4)
    - panOffset store field for canvas pan (Phase 2)
  affects:
    - src/types/editor.ts
    - src/store/useEditorStore.ts
tech_stack:
  added: []
  patterns:
    - Optional fields pattern for backwards compatibility (all new fields use ?)
    - Defaults-before-spread pattern in applyDefaults (richSpans:[], blendMode:'normal' before ...el)
key_files:
  created: []
  modified:
    - src/types/editor.ts
    - src/store/useEditorStore.ts
    - src/store/__tests__/useEditorStore.test.ts
decisions:
  - "All new type fields are optional (?) to maintain JSON.parse/stringify backwards compatibility for history"
  - "panOffset is UI state only — NOT included in HistoryEntry (separate from undo/redo flow)"
  - "RichSpan uses run-based offset+length model (not execCommand) for cross-browser history serialization"
  - "maskShape reuses existing ShapeType union — no new type needed"
metrics:
  duration: 2 minutes
  completed: "2026-03-24"
  tasks_completed: 2
  files_modified: 3
---

# Phase 01 Plan 01: Types & Store Foundation — Summary

**One-liner:** Extended TypeScript types with RichSpan/TextPathConfig/CropBox interfaces and Zustand store with 4 new v2.0 state fields + setters + applyDefaults normalization.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Extend type definitions with RichSpan, TextPathConfig, CropBox | 1ecb54a | src/types/editor.ts |
| 2 | Extend store with new fields, actions, applyDefaults, and tests | 8859459 | src/store/useEditorStore.ts, src/store/__tests__/useEditorStore.test.ts |

## What Was Built

### New Type Interfaces (src/types/editor.ts)

- `RichSpan` — Run-based rich text span with offset, length, and optional style overrides (bold, italic, underline, color, fontSize, fontFamily)
- `TextPathConfig` — Text-on-path configuration with enabled flag, shape (arc/circle/wave), radius, startAngle, and direction
- `CropBox` — Non-destructive image crop coordinates (x, y, width, height)
- `TextElement` extended with `richSpans?: RichSpan[]` and `textPath?: TextPathConfig`
- `ImageElement` extended with `blendMode?: string`, `cropBox?: CropBox`, `maskShape?: ShapeType`, `hasBgRemoved?: boolean`

### Store Extensions (src/store/useEditorStore.ts)

New `EditorState` fields:
- `styleClipboard: Partial<CanvasElement> | null` — stores copied style for paste-style UX (UX-03)
- `commandPaletteOpen: boolean` — controls command palette visibility (UX-01)
- `cropModeId: string | null` — tracks which element is in crop edit mode (IMG-01)
- `panOffset: { x: number; y: number }` — canvas pan offset (CANVAS-02/03), UI state only

New setter actions:
- `setStyleClipboard`, `setCommandPaletteOpen`, `setCropModeId`, `setPanOffset`

`applyDefaults` extended:
- Text branch: adds `richSpans: []` and `textPath: undefined` before `...el` spread
- Image branch: adds `blendMode: 'normal'`, `cropBox: undefined`, `maskShape: undefined`, `hasBgRemoved: false` before `...el` spread

### New Tests (src/store/__tests__/useEditorStore.test.ts)

- `describe('new v2.0 state fields')` — 5 tests covering initial values and all 4 setters
- `describe('applyDefaults v2.0 fields')` — 3 tests covering text normalization, richSpans preservation, and image normalization
- `resetStore()` updated to include `slides`, `activeSlideIndex`, and all 4 new fields

## Verification Results

- `npx tsc --noEmit` — 0 errors
- `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` — 43/43 tests passed
- `npm run test:run` — 62/62 tests passed (no regressions)

## Decisions Made

1. **Optional fields only** — All new type fields use `?` to ensure old template JSON data remains valid through `JSON.parse(JSON.stringify(...))` history operations
2. **panOffset excluded from history** — Canvas pan is a viewport property, not content; undo/redo should not affect zoom/pan position
3. **RichSpan run-based model** — offset+length model chosen over DOM execCommand path; enables JSON serialization for history and cross-browser consistency
4. **maskShape reuses ShapeType union** — No new type needed; keeps the type surface minimal

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — this plan is pure data layer (types + store). No UI rendering involved, no stubs possible.

## Self-Check: PASSED

Files verified:
- FOUND: src/types/editor.ts
- FOUND: src/store/useEditorStore.ts
- FOUND: src/store/__tests__/useEditorStore.test.ts

Commits verified:
- FOUND: 1ecb54a (feat(01-01): extend editor types with RichSpan, TextPathConfig, CropBox)
- FOUND: 8859459 (feat(01-01): extend store with v2.0 state fields, actions, and applyDefaults)
