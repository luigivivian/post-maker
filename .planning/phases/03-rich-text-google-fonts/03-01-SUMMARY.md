---
phase: 03-rich-text-google-fonts
plan: 01
subsystem: canvas/rich-text
tags: [rich-text, spans, inline-editor, floating-toolbar, text-formatting]
dependency_graph:
  requires: []
  provides: [rich-span-rendering, updateRichSpans-action, InlineTextEditor-with-selection, FloatingRichToolbar]
  affects: [ElementContent, useEditorStore, DraggableElement, InlineTextEditor]
tech_stack:
  added: []
  patterns: [RichSpan-run-model, Selection-API-offset-tracking, createPortal-for-overlay, contentEditable-rich-editing]
key_files:
  created:
    - src/components/canvas/FloatingRichToolbar.tsx
    - src/components/canvas/InlineTextEditor.tsx
    - src/components/canvas/ResizeTooltip.tsx
  modified:
    - src/store/useEditorStore.ts
    - src/components/canvas/ElementContent.tsx
    - src/components/canvas/DraggableElement.tsx
    - src/components/canvas/index.ts
decisions:
  - FloatingRichToolbar uses createPortal to document.body to escape canvas transform/clip
  - Tooltip dependency removed from FloatingRichToolbar (ui/ not committed to worktree branch); native title attribute used instead
  - applySpanProperty splits existing spans around new range and adds new span — complete overlap replacement
  - getTextOffsets walks text nodes in contentEditable to compute character-level selection offsets
  - InlineTextEditor uses selectionchange event (not React onSelect) for reliable cross-browser selection tracking
metrics:
  duration: ~20min
  completed: 2026-03-25T03:00:00Z
  tasks: 2
  files: 7
---

# Phase 03 Plan 01: Rich Text Span Rendering + Inline Editor Summary

Rich text per-span rendering on canvas, upgraded inline text editor with floating formatting toolbar — the core TEXT-01 and TEXT-02 implementation.

## What Was Built

**Task 1 — Store actions + ElementContent rich span rendering:**
- Added `updateRichSpans(id, spans)` action to EditorActions interface and Zustand store
- `updateRichSpans` calls `pushHistory('Formatou texto')` before mutation for undo/redo support
- Added `renderRichText(el: TextElement)` helper to ElementContent.tsx
- Helper splits text into segments by span coverage, groups consecutive chars with identical computed styles
- D-12 guard: when `textPath?.enabled` is true, returns plain text (curved text ignores rich spans)
- Span styles override parent element styles only where different (undefined for unset to avoid redundant inline styles)
- Added ResizeTooltip.tsx to worktree (required by DraggableElement import)

**Task 2 — InlineTextEditor upgrade + FloatingRichToolbar:**
- Created FloatingRichToolbar.tsx — portal-based overlay with role="toolbar", B/I/U buttons, font picker, color swatch
- Active state via `aria-pressed`, mixed state shows em-dash indicator at opacity 0.5
- Font picker dropdown renders FONTS from constants with current font highlighted
- Color picker uses native color + text inputs
- Upgraded InlineTextEditor.tsx to track selection via `selectionchange` event
- `getTextOffsets()` walks text nodes in contentEditable to compute character-level offsets
- D-04: focus on mount without select-all — cursor placed at double-click position
- `handleFormatChange` merges properties into spans using split/merge logic
- `applySpanProperty()`: splits existing spans around new range, adds new span with property
- Ctrl+B/I/U keyboard shortcuts toggle formatting (checks current state for toggle behavior)
- `onSave` updated to pass `richSpans` parameter to caller
- Updated DraggableElement to call `updateRichSpans` when saving with spans

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Removed Tooltip dependency from FloatingRichToolbar**
- **Found during:** Task 2 implementation
- **Issue:** `@/components/ui/Tooltip` is not committed to git — only present as untracked file in main repo, not available in worktree branch
- **Fix:** Replaced `<Tooltip>` wrappers with native HTML `title` attribute on buttons. Equivalent accessibility via browser tooltips
- **Files modified:** `src/components/canvas/FloatingRichToolbar.tsx`
- **Commit:** e24db0e

**2. [Rule 3 - Blocking] Added ResizeTooltip.tsx to worktree**
- **Found during:** Task 1 setup
- **Issue:** DraggableElement.tsx imports ResizeTooltip which is not committed to git
- **Fix:** Added ResizeTooltip.tsx stub to worktree from untracked main repo source
- **Files modified:** `src/components/canvas/ResizeTooltip.tsx` (new)
- **Commit:** 5f6dd41

**3. [Rule 1 - Bug] Fixed getTextOffsets duplicate node checking**
- **Found during:** Code review before commit
- **Issue:** Initial implementation had duplicate startContainer/endContainer checks (before and inside nodeType check)
- **Fix:** Refactored to single clean walkNode function with correct counter tracking
- **Files modified:** `src/components/canvas/InlineTextEditor.tsx`
- **Commit:** e24db0e

**4. [Rule 1 - Bug] Fixed TypeScript dynamic property access on RichSpan**
- **Found during:** Code review before commit
- **Issue:** `span[property]` and `newSpan = { [property]: value }` would fail TypeScript strict type checking
- **Fix:** Replaced dynamic access with explicit if/else chains for each property type
- **Files modified:** `src/components/canvas/FloatingRichToolbar.tsx`, `src/components/canvas/InlineTextEditor.tsx`
- **Commit:** e24db0e

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | 5f6dd41 | feat(03-01): store updateRichSpans action + ElementContent rich span rendering |
| 2 | e24db0e | feat(03-01): InlineTextEditor upgrade + FloatingRichToolbar |

## Known Stubs

None — all data flows from `element.richSpans` through `renderRichText` to the canvas. The FloatingRichToolbar wires to `handleFormatChange` which updates `localSpans`. On save, spans are persisted via `updateRichSpans` to the store.

## Self-Check: PASSED

All files exist and commits verified:
- FOUND: src/components/canvas/FloatingRichToolbar.tsx
- FOUND: src/components/canvas/InlineTextEditor.tsx
- FOUND: src/store/useEditorStore.ts (with updateRichSpans)
- FOUND: .planning/phases/03-rich-text-google-fonts/03-01-SUMMARY.md
- FOUND: commit 5f6dd41 (Task 1)
- FOUND: commit e24db0e (Task 2)
