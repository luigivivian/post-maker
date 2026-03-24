# Phase 1: Types & Store Foundation - Research

**Researched:** 2026-03-24
**Domain:** TypeScript type extension, Zustand store augmentation, React keyboard hook
**Confidence:** HIGH

## Summary

Phase 1 is a pure data-layer scaffolding phase: extend `src/types/editor.ts` and
`src/store/useEditorStore.ts` with all new fields required by v2.0 features, then add
no-op keyboard stubs in `src/hooks/useKeyboardShortcuts.ts`. Zero UI code is written here.

The codebase already has a fully functioning `applyDefaults()` normalizer inside
`useEditorStore.ts` that runs on every element loaded from templates or auto-save. The
right approach for new optional fields is to extend that normalizer — no migration
scripts, no breaking changes, backwards-compatible by design. The existing Zustand store
uses a flat-field pattern; new state fields must follow that same pattern.

The keyboard shortcut hook uses a single `useEffect` with a `keydown` handler; new
stubs fit naturally as additional `if` branches that call `e.preventDefault()` and
return silently.

**Primary recommendation:** Extend types with optional fields, expand `applyDefaults()`,
add flat store fields, and insert silent keyboard stubs — all following existing patterns.
No new dependencies required.

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

None explicitly locked by user — all technical decisions deferred to Claude.

### Claude's Discretion

- **D-01:** Pick the RichSpan structure (offset+length runs vs consecutive text runs) that
  best fits Zustand + JSON.parse/stringify history. Research locked RichSpan[] run-based
  model (execCommand rejected). Internal shape is open.
- **D-02:** Choose between optional fields with `??` fallbacks at read-time vs an
  `applyDefaults()` normalizer at load-time. Key constraint: existing saved projects in
  localStorage must load without migration scripts.
- **D-03:** Follow the existing flat-field pattern (zoom, showGrid, editingId) or group
  into sub-objects. The existing store uses flat top-level fields consistently.
- **D-04:** Silent no-op — Ctrl+K, Ctrl+Alt+C, Ctrl+Alt+V stubs must `preventDefault()`
  and return silently. No console logs, no toast messages.

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| Foundation: TEXT-02 enabler | TextElement type includes `richSpans` field (RichSpan[]) | RichSpan run-based model confirmed; field is optional for back-compat, added to applyDefaults |
| Foundation: TEXT-05 enabler | TextElement includes `textPath` configuration | New optional sub-object on TextElement; back-compat via applyDefaults default of undefined/null |
| Foundation: IMG-01/02 enabler | ImageElement includes `cropBox` and `maskShape` fields | Optional fields; cropBox is a {x,y,w,h} rect; maskShape mirrors ShapeType union |
| Foundation: IMG-03 enabler | ImageElement includes `blendMode` field | CSS blend-mode string; optional, default 'normal' in applyDefaults |
| Foundation: IMG-05 enabler | ImageElement includes `hasBgRemoved` field | boolean flag; optional, default false in applyDefaults |
| Foundation: UX-01 enabler | Store exposes `commandPaletteOpen` boolean + Ctrl+K stub | New flat bool field in EditorState; no-op action; keyboard stub with preventDefault |
| Foundation: UX-03 enabler | Store exposes `styleClipboard` + Ctrl+Alt+C / Ctrl+Alt+V stubs | New field holding partial element style; stubs wire shortcuts without implementing logic |
| Phase 1 SC-1 | TypeScript strict compilation passes with no errors anywhere | All new fields typed correctly; `?` optional markers; applyDefaults cast pattern preserved |
| Phase 1 SC-2 | Existing saved projects load without migration scripts | applyDefaults spreads defaults before existing data — old fields are never overwritten |
| Phase 1 SC-3 | Store exposes `cropModeId` and `panOffset` fields with initial values | Two new flat state fields; cropModeId: string\|null, panOffset: {x:number,y:number} |
| Phase 1 SC-4 | Keyboard stubs do not throw errors | Silent return after preventDefault(); no store action needed for stubs |
</phase_requirements>

---

## Project Constraints (from CLAUDE.md)

| Directive | Impact on Phase 1 |
|-----------|-------------------|
| Stack: React 19 + TypeScript 5.9 + Vite 7 | No new runtime dependencies — this phase is types only |
| State: Zustand 5 (`src/store/useEditorStore.ts`) | All new store fields go here, no separate slice |
| IDs: nanoid() | Not relevant for this phase — no new elements created |
| History: `JSON.parse/stringify`, max 50 entries | RichSpan[] must be plain JSON (no class instances, no Dates, no Maps) |
| Testes: Vitest + React Testing Library + jsdom | New store fields need test coverage in `useEditorStore.test.ts` |
| Path alias: `@/` → `./src/` | Use in imports |
| CSS inline with CSS variables | Not relevant — no UI in this phase |
| UI labels in Portuguese Brazilian | Not relevant — no UI in this phase |
| Testes em `__tests__/` próximos aos componentes | Test file already exists: `src/store/__tests__/useEditorStore.test.ts` |

---

## Standard Stack

### Core (no new installations required)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| TypeScript | ~5.9.3 | Type definitions | Already in project |
| Zustand | ^5.0.11 | Store augmentation | Project's state manager |
| React | ^19.2.0 | Keyboard hook context | Already in project |

No `npm install` required for this phase. All changes are pure TypeScript in existing files.

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Extending existing `applyDefaults()` | Separate migration scripts | applyDefaults runs on every load path (addElement, loadTemplate, loadAutoSave) — migration scripts would need to cover all three paths separately |
| Flat store fields (D-03 discretion → flat) | Nested sub-object (e.g., `uiState.commandPaletteOpen`) | Flat is consistent with existing `zoom`, `showGrid`, `editingId` pattern; avoids partial update complexity with nested Zustand state |
| Optional fields with `??` at read-time | Non-optional fields with required defaults | Optional fields + applyDefaults is the established project pattern (see `textEffect?`, `filter?` in existing types) — safest for backwards compat |

---

## Architecture Patterns

### Pattern 1: Extending TextElement with Optional Fields

**What:** Add `richSpans` and `textPath` as optional fields on the existing `TextElement`
interface. Mark them `?` so old projects that lack them do not break TypeScript exhaustiveness
checks or runtime reads.

**When to use:** Any time a new feature requires extra data on an element type.

**Example** (from existing codebase — same pattern as `textEffect?`):
```typescript
// src/types/editor.ts — existing optional field pattern
export interface TextElement extends BaseElement {
  type: 'text'
  // ... existing fields ...
  textEffect?: TextEffect       // optional — old projects omit it safely
  textGradient?: [string, string]
  textBackground?: string
  // NEW Phase 1 additions follow this exact pattern:
  richSpans?: RichSpan[]
  textPath?: TextPathConfig
}
```

### Pattern 2: RichSpan Run-Based Data Model

**What:** A `RichSpan` describes a styled segment of the text string using offset + length
(run-based, not node-based). This matches how text editors internally represent selections
and is JSON-serializable.

**Why offset+length over a consecutive-run array:**
- Compatible with `JSON.parse/stringify` history clone — no circular refs, no Symbol keys
- Start/length indexing allows any future Phase 3 selection logic to address spans by
  character position without walking the array
- Standard in rich-text libraries (Slate, Draft.js, ProseMirror all use a similar concept)

**Recommended shape:**
```typescript
// src/types/editor.ts
export interface RichSpan {
  offset: number       // character index where this span starts
  length: number       // number of characters covered
  bold?: boolean
  italic?: boolean
  underline?: boolean
  color?: string
  fontSize?: number
  fontFamily?: string
}
```

`richSpans?: RichSpan[]` on TextElement. When `undefined` or `[]`, the element renders
using the element-level `bold`, `italic`, `color`, `fontSize` fields (backwards-compatible).

### Pattern 3: TextPath Configuration

**What:** An optional sub-object describing text-on-path parameters for TEXT-05.

```typescript
export interface TextPathConfig {
  enabled: boolean
  shape: 'arc' | 'circle' | 'wave'
  radius: number           // px, relative to canvas units
  startAngle: number       // degrees
  direction: 'clockwise' | 'counterclockwise'
}
```

`textPath?: TextPathConfig` — when `undefined`, element renders normally (no path).

### Pattern 4: ImageElement New Fields

**What:** Add `blendMode`, `cropBox`, `maskShape`, and `hasBgRemoved` to `ImageElement`.

```typescript
// src/types/editor.ts
export interface CropBox {
  x: number        // relative to element origin, 0-1 or px (use px — matches existing coordinate system)
  y: number
  width: number
  height: number
}

export interface ImageElement extends BaseElement {
  type: 'image'
  // ... existing fields ...
  blendMode?: string          // CSS mix-blend-mode value; default 'normal'
  cropBox?: CropBox           // undefined = no crop applied
  maskShape?: ShapeType       // undefined = no mask; reuses existing ShapeType union
  hasBgRemoved?: boolean      // default false
}
```

**Note:** `maskShape` reuses `ShapeType` directly — no new type needed.

### Pattern 5: Extending applyDefaults()

**What:** The existing `applyDefaults()` function in `useEditorStore.ts` is the authoritative
path for backwards compatibility. It runs on `addElement`, `loadTemplate`, and is called on
the load path. Extend each branch with new field defaults.

**Established pattern (existing code):**
```typescript
// useEditorStore.ts — existing applyDefaults pattern
function applyDefaults(el: Record<string, unknown>): Record<string, unknown> {
  if (el.type === 'text') {
    return {
      textEffect: 'none',                             // default first
      textGradient: ['#667eea', '#764ba2'],
      textBackground: '',
      ...el,                                          // existing data wins
    }
  }
  // ...
}
```

**Phase 1 extension:** Add new fields as defaults in the same spread-before-`...el` position:
```typescript
if (el.type === 'text') {
  return {
    textEffect: 'none',
    textGradient: ['#667eea', '#764ba2'],
    textBackground: '',
    richSpans: [],            // NEW — empty array = no rich formatting
    textPath: undefined,      // NEW — undefined = no path
    ...el,
  }
}
if (el.type === 'image') {
  return {
    filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0 },
    blendMode: 'normal',      // NEW
    cropBox: undefined,       // NEW
    maskShape: undefined,     // NEW
    hasBgRemoved: false,      // NEW
    ...el,
  }
}
```

### Pattern 6: New Store Fields (Flat)

**What:** Add `styleClipboard`, `commandPaletteOpen`, `cropModeId`, and `panOffset` to
`EditorState`. Follow the flat-field pattern of existing fields.

```typescript
// Extension of EditorState interface:
interface EditorState {
  // ... all existing fields preserved ...
  styleClipboard: Partial<CanvasElement> | null   // holds copied style; null = nothing copied
  commandPaletteOpen: boolean                      // UX-01: command palette visibility
  cropModeId: string | null                        // IMG-01: element ID currently being cropped
  panOffset: { x: number; y: number }             // Canvas-02/03: pan displacement in px
}
```

**Initial values:**
```typescript
const initialState: EditorState = {
  // ... existing fields preserved ...
  styleClipboard: null,
  commandPaletteOpen: false,
  cropModeId: null,
  panOffset: { x: 0, y: 0 },
}
```

**Corresponding actions in EditorActions:**
```typescript
interface EditorActions {
  // ... existing actions preserved ...
  setStyleClipboard: (style: Partial<CanvasElement> | null) => void
  setCommandPaletteOpen: (open: boolean) => void
  setCropModeId: (id: string | null) => void
  setPanOffset: (offset: { x: number; y: number }) => void
}
```

### Pattern 7: Keyboard Stubs (Silent No-Op)

**What:** Add three new `if` branches in `useKeyboardShortcuts.ts`. They must call
`e.preventDefault()` and return. No store action calls, no console output.

**Pattern (matching existing branches):**
```typescript
// Ctrl+K — Command Palette stub
if ((e.metaKey || e.ctrlKey) && e.key === 'k' && !e.altKey) {
  e.preventDefault()
  return
}

// Ctrl+Alt+C — Copy Style stub
if ((e.metaKey || e.ctrlKey) && e.altKey && e.key === 'c') {
  e.preventDefault()
  return
}

// Ctrl+Alt+V — Paste Style stub
if ((e.metaKey || e.ctrlKey) && e.altKey && e.key === 'v') {
  e.preventDefault()
  return
}
```

**Placement:** Insert before the `if (isInput) return` guard so they also fire when an
input is focused (command palette in particular should open from anywhere). For
Ctrl+Alt+C and Ctrl+Alt+V, insert after the `isInput` guard if style paste should be
blocked inside text fields — but the conservative choice (consistent with existing
Ctrl+C/V behavior) is to place them after the isInput guard check.

**D-04 compliance:** Zero console logs. Zero toast messages. No store state touched.

### Anti-Patterns to Avoid

- **Adding non-serializable values to store state:** `RichSpan[]`, `CropBox`,
  `TextPathConfig` must be plain objects — no class instances, no Date objects, no Map/Set.
  History uses `JSON.parse(JSON.stringify(...))`.
- **Making new fields required:** Old projects will not have them. Required fields without
  defaults cause TypeScript errors when `CanvasElement` union narrowing encounters old data.
- **Putting defaults in component render code:** If a component does `el.blendMode ?? 'normal'`
  instead of relying on `applyDefaults`, a loaded project will briefly render wrong before
  the value is set. Centralise all defaults in `applyDefaults`.
- **Grouping new store fields into a sub-object:** Zustand's `set()` does shallow merge at
  the top level. Nested updates require spread (`set(s => ({ panOffset: { ...s.panOffset, x: 5 } }))`),
  which adds boilerplate inconsistent with the current store style.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Type-safe partial element style | Custom style-snapshot type | `Partial<CanvasElement>` | Already covers all element fields; no maintenance burden |
| Backwards-compat loading | Version migration scripts | Extend `applyDefaults()` | Already called on every load path; migration scripts require coordinating three entry points |
| Keyboard handler registration | Second `useEffect` | Single handler in existing `useKeyboardShortcuts.ts` | One listener; avoids order-of-registration issues and duplicate preventDefault conflicts |

---

## Common Pitfalls

### Pitfall 1: `richSpans: undefined` vs `richSpans: []`

**What goes wrong:** If `applyDefaults` sets `richSpans: undefined`, component code in
Phase 3 will need to null-check before every `Array.map()`. If it sets `richSpans: []`,
code can always call `.map()` safely.
**Why it happens:** Undefined is the natural TypeScript "not present" value, but empty
arrays simplify downstream consumer code.
**How to avoid:** Default to `[]` in `applyDefaults`; keep the type as `RichSpan[]`
(non-optional at runtime after normalisation, optional in the interface for old data).
**Warning signs:** Phase 3 implementation constantly doing `richSpans?.map(...)`.

### Pitfall 2: `panOffset` Not Excluded from History

**What goes wrong:** If `panOffset` is included in `HistoryEntry`, undo/redo will
teleport the canvas viewport back to where it was when the action occurred — jarring UX.
**Why it happens:** `HistoryEntry` currently captures `background` and `elements` only,
so `panOffset` is safe. But if someone accidentally includes it in a future push, viewport
resets on undo.
**How to avoid:** `panOffset` is a UI state field, not a document state field. Keep it
out of `HistoryEntry`. Document this in a comment.
**Warning signs:** Canvas jumps to unexpected position after Ctrl+Z.

### Pitfall 3: `cropModeId` Left Non-Null After Element Delete

**What goes wrong:** If an element is deleted while `cropModeId` equals its ID, the crop
UI will reference a stale ID forever.
**Why it happens:** `deleteElement` and `deleteSelected` don't know about `cropModeId`.
**How to avoid:** In Phase 4 implementation (not Phase 1), `deleteElement` and
`deleteSelected` must clear `cropModeId` if it matches the deleted ID. For Phase 1,
document this requirement as a comment in the new store action.
**Warning signs:** Crop handles appear on the canvas with no element selected.

### Pitfall 4: TypeScript Union Narrowing with New Optional Fields

**What goes wrong:** `updateElement(id, { blendMode: 'multiply' })` may produce a
TypeScript error because `Partial<CanvasElement>` is a distributive union where
`blendMode` only exists on `ImageElement`.
**Why it happens:** TypeScript's distributive Partial of a discriminated union does not
automatically narrow based on `id`.
**How to avoid:** The existing `updateElement` signature uses `Partial<CanvasElement>`,
and the implementation casts via `{ ...el, ...updates } as CanvasElement`. This cast is
already in place and handles the narrowing. New fields on `ImageElement` will work fine.
Check that the cast line is `as CanvasElement` not `as TextElement` etc.
**Warning signs:** `Property 'blendMode' does not exist on type 'Partial<TextElement>'`
TypeScript errors when calling `updateElement`.

### Pitfall 5: `resetStore` in Tests Missing New Fields

**What goes wrong:** The test file `useEditorStore.test.ts` has a `resetStore` helper
that explicitly lists all state fields. If new fields are not added to `resetStore`, tests
will carry state between test cases.
**Why it happens:** Explicit `setState({...})` only merges — unset fields keep their
previous value.
**How to avoid:** Add all four new state fields to the `resetStore` function inside the
test file.
**Warning signs:** Tests pass in isolation but fail when run as a suite.

---

## Code Examples

Verified patterns from the existing codebase:

### Current `applyDefaults` signature and usage
```typescript
// Source: src/store/useEditorStore.ts lines 98-124
function applyDefaults(el: Record<string, unknown>): Record<string, unknown> {
  if (el.type === 'text') {
    return { textEffect: 'none', ...el }
  }
  if (el.type === 'image') {
    return { filters: { brightness: 100, ... }, ...el }
  }
  return el
}
// Called at: addElement (line 148), loadTemplate (line 361)
```

### Existing flat store field with action
```typescript
// Source: src/store/useEditorStore.ts
// State interface: editingId: string | null
// Action interface: setEditingId: (id: string | null) => void
// Implementation: setEditingId: (id) => set({ editingId: id }),
```

### Existing keyboard stub pattern (Ctrl+G already wired)
```typescript
// Source: src/hooks/useKeyboardShortcuts.ts lines 50-54
if ((e.metaKey || e.ctrlKey) && e.key === 'g' && !e.shiftKey && !isInput) {
  e.preventDefault()
  store.groupSelected()
  return
}
// For a no-op stub, omit the store call and just return after preventDefault
```

### Test reset helper (must be updated in Wave 1)
```typescript
// Source: src/store/__tests__/useEditorStore.test.ts lines 8-24
const resetStore = () => {
  useEditorStore.setState({
    // All fields must be listed here
    editingId: null,
    showGrid: false,
    // New fields must be added:
    styleClipboard: null,
    commandPaletteOpen: false,
    cropModeId: null,
    panOffset: { x: 0, y: 0 },
  })
}
```

---

## Environment Availability

Step 2.6: SKIPPED — Phase 1 is pure TypeScript type/store changes. No external tools,
services, CLIs, runtimes, or databases are required beyond the existing project stack.

---

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Vitest 4.x + React Testing Library 16.x |
| Config file | `vite.config.ts` (test section, jsdom environment) |
| Setup file | `src/test/setup.ts` (imports @testing-library/jest-dom) |
| Quick run command | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` |
| Full suite command | `npm run test:run` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SC-1 | TypeScript compiles with no errors | build/type-check | `npx tsc --noEmit` | N/A (compiler) |
| SC-2 | `applyDefaults` applies new image defaults to old element | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| SC-3 | `applyDefaults` applies new text defaults to old element | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| SC-4 | `commandPaletteOpen` initial value is false | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| SC-4 | `cropModeId` initial value is null | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| SC-4 | `panOffset` initial value is `{x:0, y:0}` | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| SC-4 | `styleClipboard` initial value is null | unit | `npm run test:run -- src/store/__tests__/useEditorStore.test.ts` | ✅ (extend existing) |
| D-04 | Ctrl+K does not throw | unit | `npm run test:run -- src/hooks/__tests__/useKeyboardShortcuts.test.ts` | ❌ Wave 0 |
| D-04 | Ctrl+Alt+C does not throw | unit | `npm run test:run -- src/hooks/__tests__/useKeyboardShortcuts.test.ts` | ❌ Wave 0 |
| D-04 | Ctrl+Alt+V does not throw | unit | `npm run test:run -- src/hooks/__tests__/useKeyboardShortcuts.test.ts` | ❌ Wave 0 |

### Sampling Rate
- **Per task commit:** `npx tsc --noEmit && npm run test:run -- src/store/__tests__/useEditorStore.test.ts`
- **Per wave merge:** `npm run test:run`
- **Phase gate:** Full suite green + `tsc --noEmit` clean before `/gsd:verify-work`

### Wave 0 Gaps
- [ ] `src/hooks/__tests__/useKeyboardShortcuts.test.ts` — covers D-04 keyboard stub tests
  (Ctrl+K, Ctrl+Alt+C, Ctrl+Alt+V do not throw; test simulates keydown events with
  `@testing-library/user-event` or direct `dispatchEvent`)

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| execCommand for rich text | RichSpan[] run-based model | Research phase decision | Phase 3 must build a custom controlled editor; no browser execCommand |
| Optional field defaults inline in components | `applyDefaults()` centralised normalizer | Already established in codebase | All new optional fields must be normalised here, not scattered in component JSX |

---

## Open Questions

1. **`panOffset` type: `{x, y}` object vs two flat fields (`panX`, `panY`)**
   - What we know: Existing store uses flat scalars (`zoom: number`, `gridSize: number`);
     but pan X/Y are always used together.
   - What's unclear: Whether Phase 2 (Canvas Infrastructure) will need to spread-update
     X or Y individually.
   - Recommendation: Use `panOffset: { x: number; y: number }` as a single flat field.
     Updates always replace the whole object: `setPanOffset({ x: newX, y: newY })`.
     This avoids two separate state updates that could cause double re-renders.

2. **`styleClipboard` type precision**
   - What we know: UX-03 copies "style" from one element to another; what exactly is
     "style" has not been defined yet (Phase 6 owns the UI).
   - What's unclear: Whether style copy should work across element types (e.g. copy text
     color to shape color) or only same-type.
   - Recommendation: Use `Partial<CanvasElement> | null` for Phase 1 scaffold. Phase 6
     will constrain the type when implementing the actual logic. Keeping it broad now
     avoids a breaking type change in Phase 6.

---

## Sources

### Primary (HIGH confidence)
- Direct code inspection of `src/types/editor.ts` (lines 1-159) — all existing types
- Direct code inspection of `src/store/useEditorStore.ts` (lines 1-713) — full store
  implementation including `applyDefaults`, `EditorState`, `EditorActions`, `initialState`
- Direct code inspection of `src/hooks/useKeyboardShortcuts.ts` (lines 1-153) — full
  keyboard handler
- Direct code inspection of `src/store/__tests__/useEditorStore.test.ts` — test patterns
  and `resetStore` helper
- Direct code inspection of `src/services/projectStorage.ts` — load/save paths confirming
  `applyDefaults` is the right hook for backwards compatibility

### Secondary (MEDIUM confidence)
- Zustand 5 flat-field pattern: confirmed from inspecting existing store; consistent with
  Zustand v5 docs (shallow merge via `set()`)
- RichSpan offset+length model: confirmed as standard rich-text representation (used by
  Draft.js, Slate, ProseMirror); JSON-serializable; documented in STATE.md note

### Tertiary (LOW confidence)
- None — all critical decisions grounded in direct code inspection of the target codebase

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — no new dependencies, all patterns from existing code
- Architecture: HIGH — every pattern derived from direct inspection of canonical files
- Pitfalls: HIGH — derived from existing store code analysis, TypeScript union behaviour
- Test gaps: HIGH — inspected existing test infrastructure directly

**Research date:** 2026-03-24
**Valid until:** 2026-09-24 (stable — no external APIs or libraries being introduced)
