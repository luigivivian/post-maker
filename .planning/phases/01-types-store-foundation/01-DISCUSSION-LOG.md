# Phase 1: Types & Store Foundation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-24
**Phase:** 01-types-store-foundation
**Areas discussed:** RichSpan data shape, Default values strategy, Store field granularity, Keyboard stub behavior

---

## RichSpan Data Shape

| Option | Description | Selected |
|--------|-------------|----------|
| Offset + length | Each span has { start, end, bold, italic, ... }. Simple, flat, easy to serialize. Used by ProseMirror/Tiptap internally. | |
| Consecutive runs | Text split into ordered segments, each with its own style. Used by Google Docs model. No gaps allowed. | |
| You decide | Claude picks based on what works best with Zustand + JSON history + future inline editor. | ✓ |

**User's choice:** You decide
**Notes:** User deferred to Claude's technical judgment. Research already locked RichSpan[] run-based model.

---

## Default Values Strategy

| Option | Description | Selected |
|--------|-------------|----------|
| Optional fields + defaults at read | Fields are optional (blendMode?: string). Components use ?? fallback. No migration needed. | |
| applyDefaults() normalizer | Function normalizes elements on load, filling missing fields. Guarantees all fields exist at runtime. | |
| You decide | Claude picks the approach that best fits the existing codebase patterns. | ✓ |

**User's choice:** You decide
**Notes:** Key constraint: existing localStorage projects must load without migration scripts.

---

## Store Field Granularity

| Option | Description | Selected |
|--------|-------------|----------|
| Flat fields | Keep adding top-level fields like existing pattern. Consistent, simple selectors, no refactoring. | |
| Grouped sub-objects | Group into toolState, uiState. Cleaner but breaks existing patterns. | |
| You decide | Claude picks based on existing store conventions. | ✓ |

**User's choice:** You decide
**Notes:** Current store uses flat top-level fields consistently.

---

## Keyboard Stub Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Silent no-op | preventDefault + return. Zero user feedback. Clean. | ✓ |
| Console log only | Logs to devtools. Useful for dev, invisible to users. | |
| Toast "Em breve" | Shows notification that shortcut is recognized but not ready. | |

**User's choice:** Silent no-op
**Notes:** Success criteria says "does not throw errors" — silent no-op is the minimal correct behavior.

---

## Claude's Discretion

D-01 (RichSpan shape), D-02 (defaults strategy), D-03 (store granularity) — all deferred to Claude's judgment with constraints.

## Deferred Ideas

None — discussion stayed within phase scope.
