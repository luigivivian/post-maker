# Phase 3: Rich Text & Google Fonts - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-24
**Phase:** 03-rich-text-google-fonts
**Areas discussed:** Inline editing toolbar, Google Fonts browsing, Per-span styling scope, Text-on-path controls

---

## Inline Editing Toolbar

### Q1: How should the rich text formatting toolbar appear?

| Option | Description | Selected |
|--------|-------------|----------|
| Floating above selection | Appears near selected text like Notion/Medium — contextual, minimal, disappears when not editing | ✓ |
| Fixed mini toolbar above canvas | Always visible strip above canvas when text selected (Google Docs style) | |
| Sidebar text panel | Formatting controls in existing right-side properties panel | |

**User's choice:** Floating above selection
**Notes:** Best for canvas editors where screen space matters

### Q2: What controls should appear in the floating toolbar?

| Option | Description | Selected |
|--------|-------------|----------|
| B/I/U + Font + Color | Bold, Italic, Underline plus font picker and color picker | ✓ |
| B/I/U only | Just bold/italic/underline toggles | |
| B/I/U + Font + Color + Size | Everything plus inline font size adjustment | |

**User's choice:** B/I/U + Font + Color
**Notes:** None

### Q3: Keyboard shortcuts during inline editing?

| Option | Description | Selected |
|--------|-------------|----------|
| Both keyboard + toolbar | Ctrl+B/I/U work on selection + toolbar buttons also work | ✓ |
| Toolbar only | Formatting only via clicking toolbar buttons | |

**User's choice:** Both keyboard + toolbar
**Notes:** Power users use keys, casual users use buttons

### Q4: Double-click to edit behavior?

| Option | Description | Selected |
|--------|-------------|----------|
| Place cursor at click position | Double-click places cursor where you clicked (Canva/Figma) | ✓ |
| Select all text first | Double-click selects all text, click again to place cursor | |

**User's choice:** Place cursor at click position
**Notes:** Natural text editing behavior

---

## Google Fonts Browsing

### Q1: How should users browse Google Fonts?

| Option | Description | Selected |
|--------|-------------|----------|
| Dedicated fonts panel | New sidebar panel with search, category tabs, scrollable font list | ✓ |
| Dropdown in floating toolbar | Font picker in inline toolbar as dropdown | |
| Both panel + toolbar dropdown | Full panel for browsing plus quick dropdown in toolbar | |

**User's choice:** Dedicated fonts panel
**Notes:** Each font previewed in its own typeface

### Q2: How many Google Fonts?

| Option | Description | Selected |
|--------|-------------|----------|
| Curated top ~100-150 | Hand-picked popular fonts, static JSON, no API key | ✓ |
| Full Google Fonts API (~1500) | Fetch from API, requires key or bundled metadata | |
| Start curated, expand later | Ship ~100 now, add API later | |

**User's choice:** Curated top ~100-150
**Notes:** None

### Q3: Recent fonts or favorites section?

| Option | Description | Selected |
|--------|-------------|----------|
| Recent fonts section | Last 5-8 used fonts at top, auto-tracked | ✓ |
| Favorites (star to save) | User can star fonts to pin them | |
| No special section | Just search and categories | |
| You decide | Claude's discretion | |

**User's choice:** Recent fonts section
**Notes:** Speeds up repeat usage

---

## Per-Span Styling Scope

### Q1: How much per-span styling?

| Option | Description | Selected |
|--------|-------------|----------|
| Full per-span (B/I/U + color + font) | Color, font, and size per word/selection | ✓ |
| B/I/U + color per span | Bold/italic/underline and color per span, font/size whole-element only | |
| B/I/U only per span | Only bold/italic/underline per selection | |

**User's choice:** Full per-span (B/I/U + color + font)
**Notes:** Matches existing RichSpan type exactly

### Q2: Mixed-state toolbar behavior?

| Option | Description | Selected |
|--------|-------------|----------|
| Show mixed indicator | Dash or "Mixed" label when selection spans multiple styles | ✓ |
| Show first span's style | Toolbar reflects style at start of selection | |
| You decide | Claude's discretion | |

**User's choice:** Show mixed indicator
**Notes:** Standard behavior (Google Docs, Canva)

---

## Text-on-Path Controls

### Q1: How should users configure the text curve?

| Option | Description | Selected |
|--------|-------------|----------|
| Slider + presets | Shape selector + radius slider + direction toggle in properties panel | ✓ |
| Visual drag handles | Drag control points on canvas | |
| Presets only | Fixed preset curves, no custom radius | |
| You decide | Claude's discretion | |

**User's choice:** Slider + presets
**Notes:** None

### Q2: Where should text-on-path controls live?

| Option | Description | Selected |
|--------|-------------|----------|
| Properties panel section | "Texto Curvo" section in properties panel | ✓ |
| Floating toolbar extra button | Curve icon in toolbar opening popover | |
| You decide | Claude's discretion | |

**User's choice:** Properties panel section
**Notes:** Consistent with how other element properties work

### Q3: Curved text + rich spans?

| Option | Description | Selected |
|--------|-------------|----------|
| Plain text only when curved | RichSpans ignored when textPath enabled, uses base font/color/size | ✓ |
| Full rich spans on path | Per-character styling on curved text | |
| You decide | Claude's discretion | |

**User's choice:** Plain text only when curved
**Notes:** Much simpler SVG rendering, consistent with most editors

---

## Claude's Discretion

- Internal rendering approach for rich spans
- Font loading strategy details
- Floating toolbar positioning logic
- Category classification of curated font list
- SVG path generation math

## Deferred Ideas

None — discussion stayed within phase scope.
