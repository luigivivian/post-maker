# Phase 1: Types & Store Foundation - Context

**Gathered:** 2026-03-24
**Status:** Ready for planning

<domain>
## Phase Boundary

Extend TypeScript type definitions and Zustand store actions to scaffold all v2.0 features. Zero UI work — pure data layer foundation. Every subsequent phase (2-8) builds on these types and store fields without TypeScript conflicts.

</domain>

<decisions>
## Implementation Decisions

### RichSpan Data Shape
- **D-01:** Claude's Discretion — pick the RichSpan structure (offset+length runs vs consecutive text runs) that best fits Zustand + JSON.parse/stringify history. Research already locked RichSpan[] run-based model (execCommand rejected). The internal shape is open.

### Default Values Strategy
- **D-02:** Claude's Discretion — choose between optional fields with `??` fallbacks at read-time vs an `applyDefaults()` normalizer at load-time. Key constraint: existing saved projects in localStorage must load without migration scripts.

### Store Field Granularity
- **D-03:** Claude's Discretion — follow the existing flat-field pattern (zoom, showGrid, editingId) or group into sub-objects. The existing store uses flat top-level fields consistently.

### Keyboard Stub Behavior
- **D-04:** Silent no-op — Ctrl+K, Ctrl+Alt+C, Ctrl+Alt+V stubs must `preventDefault()` and return silently. No console logs, no toast messages. Success criteria: pressing them does not throw errors.

### Claude's Discretion
Claude has flexibility on D-01, D-02, D-03 — the user deferred these technical decisions. Key constraints to honor:
- JSON.parse/stringify compatibility (history system uses deep clone)
- Backwards compatibility with existing localStorage projects
- Consistency with existing codebase patterns (flat store, nanoid IDs, etc.)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Type System
- `src/types/editor.ts` — All current type definitions (BaseElement, TextElement, ImageElement, ShapeElement, StickerElement, CanvasElement union, Slide, etc.)

### Store
- `src/store/useEditorStore.ts` — Zustand store with ~37 actions, EditorState/EditorActions interfaces, history system

### Keyboard Shortcuts
- `src/hooks/useKeyboardShortcuts.ts` — Current shortcut handler with Ctrl+Z/Y, Delete, Ctrl+D, arrows, brackets, Ctrl+G

### Project Context
- `.planning/PROJECT.md` — Key decisions (JSON clone for history, localStorage for projects)
- `.planning/REQUIREMENTS.md` — Requirement traceability (Phase 1 enables TEXT-01/02/05, IMG-01/02/03/05, UX-01/03)
- `.planning/ROADMAP.md` — Phase 1 success criteria (4 checkpoints)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `BaseElement` interface — common fields (id, x, y, width, height, rotation, opacity, locked, visible, groupId) shared by all element types
- `CanvasElementWithoutId` — DistributiveOmit pattern for creating elements without pre-assigned IDs
- `nanoid()` — ID generation already in place for elements, groups, slides

### Established Patterns
- **Type unions**: `CanvasElement = TextElement | ImageElement | ShapeElement | StickerElement` — new fields extend individual interfaces, not the base
- **Store structure**: Flat state fields + separate EditorActions interface, all in one `create()` call
- **History**: `HistoryEntry { background, elements, label?, timestamp? }` — JSON deep clone, max 50 entries
- **Keyboard shortcuts**: Single `useEffect` handler in `useKeyboardShortcuts.ts`, checks `isInput` for contentEditable/input exclusion

### Integration Points
- New type fields → `src/types/editor.ts` (extend TextElement, ImageElement interfaces)
- New store fields → `src/store/useEditorStore.ts` (extend EditorState + EditorActions + initialState)
- New keyboard stubs → `src/hooks/useKeyboardShortcuts.ts` (add Ctrl+K, Ctrl+Alt+C/V handlers)
- `applyDefaults()` or optional fields → affects `projectStorage.ts` load path if normalizer approach chosen

</code_context>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches. User deferred all technical structure decisions to Claude's judgment, constrained by existing patterns and JSON history compatibility.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 01-types-store-foundation*
*Context gathered: 2026-03-24*
