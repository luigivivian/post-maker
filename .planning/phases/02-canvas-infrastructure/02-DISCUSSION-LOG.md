# Phase 2: Canvas Infrastructure - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-03-24
**Phase:** 02-canvas-infrastructure
**Areas discussed:** Zoom & Pan controls, Rulers & custom guides, Snap & grid behavior, Bounds checking

---

## Zoom & Pan Controls

### Zoom UI Placement

| Option | Description | Selected |
|--------|-------------|----------|
| Bottom-right toolbar | Floating mini toolbar with −/+/reset buttons and percentage indicator, like Figma/Canva | ✓ |
| Main toolbar integrated | Zoom controls in top toolbar alongside other tools | |
| Bottom-center bar | Horizontal bar centered below canvas | |

**User's choice:** Bottom-right toolbar (Recommended)
**Notes:** None

### Zoom Range

| Option | Description | Selected |
|--------|-------------|----------|
| 10%–500%, steps of 10% | Wide range for overview and detail work | ✓ |
| 25%–300%, steps of 25% | Simpler, fewer stops | |
| 10%–800%, adaptive steps | Maximum flexibility with variable step sizes | |

**User's choice:** 10%–500%, steps of 10% (Recommended)
**Notes:** None

### Pan Navigation

| Option | Description | Selected |
|--------|-------------|----------|
| Space+drag AND middle mouse | Both methods available, Space shows hand cursor | ✓ |
| Space+drag only | Single method, simpler | |
| Scroll to pan + Ctrl+Scroll to zoom | Google Maps style | |

**User's choice:** Space+drag AND middle mouse (Recommended)
**Notes:** None

### Fit to Screen

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, with Ctrl+1 shortcut | Calculates zoom to fit full canvas in viewport | ✓ |
| No, just manual zoom | User adjusts manually, Ctrl+0 resets to 100% | |

**User's choice:** Yes, with Ctrl+1 shortcut (Recommended)
**Notes:** None

---

## Rulers & Custom Guides

### Ruler Style

| Option | Description | Selected |
|--------|-------------|----------|
| Pixel rulers with major/minor ticks | Major ticks every 50px with labels, minor every 10px | |
| Simple rulers with numbers only | Number labels every 100px, no tick marks | |
| You decide | Claude picks ruler design for dark theme | ✓ |

**User's choice:** You decide
**Notes:** Claude has discretion on ruler visual design

### Guide Creation Interaction

| Option | Description | Selected |
|--------|-------------|----------|
| Drag from ruler + click to place | Drag from ruler area to create guide, double-click to remove | |
| Right-click ruler to set position | Type pixel position manually | |
| You decide | Claude picks interaction model | ✓ |

**User's choice:** You decide
**Notes:** Claude has discretion on guide creation model

### Guide Snapping

| Option | Description | Selected |
|--------|-------------|----------|
| Yes, snap to guides too | Custom guides become additional snap targets | ✓ |
| No, guides are visual only | Reference lines without magnetic snapping | |

**User's choice:** Yes, snap to guides too (Recommended)
**Notes:** None

### Guide Color

| Option | Description | Selected |
|--------|-------------|----------|
| Cyan dashed | Cyan (#00BFFF) dashed line, high contrast on dark canvas | ✓ |
| Match smart guides (magenta) | Same as existing SmartGuides | |
| You decide | Claude picks color for dark theme | |

**User's choice:** Cyan dashed (Recommended)
**Notes:** None

---

## Snap & Grid Behavior

### Snap Priority

| Option | Description | Selected |
|--------|-------------|----------|
| Grid + guides + elements all active | All snap targets simultaneous, nearest wins, grid togglable | ✓ |
| Grid OR element snap (toggle) | One mode at a time | |
| You decide | Claude picks snap priority logic | |

**User's choice:** Grid + guides + elements all active (Recommended)
**Notes:** None

### Grid Size Options

| Option | Description | Selected |
|--------|-------------|----------|
| Presets: 8, 16, 32, 64px | Common design grid sizes via dropdown | ✓ |
| Custom input only | User types any grid size | |
| You decide | Claude picks grid sizes | |

**User's choice:** Presets: 8, 16, 32, 64px (Recommended)
**Notes:** None

### Distance Labels

| Option | Description | Selected |
|--------|-------------|----------|
| Small px labels between edges | "24px" style measurements with thin lines, Figma-style | ✓ |
| No distance labels | Just snap lines, no measurements | |
| You decide | Claude picks approach | |

**User's choice:** Small px labels between edges (Recommended)
**Notes:** None

---

## Bounds Checking

### Bounds Strictness

| Option | Description | Selected |
|--------|-------------|----------|
| Keep at least 20% visible | Partial off-canvas allowed, 20% minimum visible area | ✓ |
| Fully contained | Elements cannot leave canvas at all | |
| Soft resistance at edge | Rubber-band effect, no hard limit | |
| You decide | Claude picks bounds behavior | |

**User's choice:** Keep at least 20% visible (Recommended)
**Notes:** None

### Bounds Visual Feedback

| Option | Description | Selected |
|--------|-------------|----------|
| Red edge highlight | Canvas edge glows red briefly when limit hit | ✓ |
| No visual cue | Element simply stops moving | |
| You decide | Claude picks visual feedback | |

**User's choice:** Red edge highlight (Recommended)
**Notes:** None

---

## Claude's Discretion

- D-06: Ruler visual design (tick marks, intervals, labels)
- D-07: Guide creation interaction model (drag from ruler or click-to-place)

## Deferred Ideas

None — discussion stayed within phase scope.
