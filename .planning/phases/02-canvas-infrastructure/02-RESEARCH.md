# Phase 2: Canvas Infrastructure - Research

**Researched:** 2026-03-24
**Domain:** Browser canvas interaction — zoom/pan transforms, pixel rulers, custom guides, snap-to-grid, bounds checking
**Confidence:** HIGH (this is all pure CSS/React/DOM — no external library research required; code audit is authoritative)

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Zoom controls appear as a floating mini toolbar in the bottom-right corner of the canvas area (Figma/Canva style) with −/+/reset buttons and percentage indicator
- **D-02:** Zoom range is 10%–500% with 10% step increments. Current store clamps to 50%-200% — must be updated
- **D-03:** Pan via Space+drag (hand cursor) AND middle mouse button — both methods available simultaneously
- **D-04:** Zoom-to-mouse with Ctrl+Scroll — zoom anchors to cursor position so elements don't jump
- **D-05:** "Fit to screen" button included with Ctrl+1 shortcut — calculates zoom to fit full canvas in viewport. Ctrl+0 resets to 100%
- **D-08:** Custom guides snap elements — guides are active snap targets, not just visual references
- **D-09:** Guide lines appear as cyan (#00BFFF) dashed lines, distinct from magenta smart guides
- **D-10:** All snap targets active simultaneously: grid + custom guides + element-to-element (smart guides). Nearest snap point wins. Grid snap togglable independently
- **D-11:** Grid size presets: 8, 16, 32, 64px via dropdown selector. Current gridSize store field already exists for visual overlay
- **D-12:** Distance labels show small "24px"-style measurements between element edges when aligning/snapping, with thin measurement lines (Figma-style red overlays)
- **D-13:** Elements can be partially off-canvas but at least 20% of element area must remain visible — prevents "lost" elements while allowing bleeding-edge layouts
- **D-14:** Red glow on canvas edge when element hits the bounds limit — brief highlight as visual feedback

### Claude's Discretion

- **D-06:** Ruler visual design (tick marks, intervals, labels). Must work well with dark theme and update with zoom level changes
- **D-07:** Guide creation interaction model (drag from ruler or click-to-place). Must support both horizontal and vertical guides

Constraints on D-06/D-07:
- Dark theme compatibility (--bg-primary, --accent CSS variables)
- Rulers must update tick marks as zoom changes
- Guides must support both horizontal and vertical creation
- Must feel consistent with existing SmartGuides and GridOverlay components

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CANVAS-01 | Zoom controls via +/- toolbar buttons with percentage indicator always visible | ZoomToolbar component — floating fixed-position div; setZoom updated to 0.1–5.0 range |
| CANVAS-02 | Zoom-to-mouse via Ctrl+Scroll, reset with Ctrl+0 | Wheel event handler on canvas wrapper; anchor math: newPan = cursor - (cursor - oldPan) * (newZoom/oldZoom) |
| CANVAS-03 | Pan via Space+drag or middle mouse button at any zoom level | isPanning state + mousemove delta applied to panOffset; Space keydown/keyup sets mode |
| CANVAS-04 | Pixel rulers on top and left edges that update tick marks as zoom changes | Ruler component using canvas 2D or SVG; tick interval computed from zoom |
| CANVAS-05 | User can drag guide lines from rulers onto the canvas | Ruler mousedown → document mousemove/mouseup → drop guide into customGuides store array |
| CANVAS-06 | Elements snap to real grid when dragged, with visual snap indication | useSmartGuides extended with grid snap logic; 150ms accent flash on snap |
| CANVAS-07 | Elements cannot be dragged completely off canvas (bounds checking) | Clamp in useDragResize: ensure min 20% area remains inside canvas rect |
| CANVAS-08 | Distance labels visible when aligning/snapping elements | DistanceLabel component rendered alongside guides; measures dx/dy between edges |
</phase_requirements>

---

## Summary

Phase 2 delivers the core canvas navigation infrastructure: zoom, pan, rulers, custom guides, grid snap with distance labels, and element bounds checking. All of this is implemented without any new external libraries — the entire feature set is achievable through CSS `transform`, DOM mouse events, and React state.

The most architecturally significant change is transforming the existing passive `zoom` store field into an active, viewport-aware system. Currently, `Canvas.tsx` applies `transform: scale(zoom)` on a centered div with `transformOrigin: center`. This approach breaks zoom-to-mouse (cursor anchoring requires computing panOffset delta), breaks rulers (they'd need to know about the pan/zoom transform), and doesn't support pan at all. The plan must restructure the canvas wrapper to use `transform: translate(panX, panY) scale(zoom)` with `transformOrigin: 0 0` — the canonical approach used by Figma, Excalidraw, and every other canvas tool.

The `useDragResize` hook's coordinate math is currently zoom-unaware: `getScale()` divides `CANVAS_BASE_SIZE / rect.width` which is correct for the current layout (canvas is always 500px wide, scaled by CSS `transform`), but once `transformOrigin` shifts to `0 0`, `rect.width` will reflect the zoomed size and the formula breaks. A `screenToCanvas(clientX, clientY)` utility must be derived that accounts for both zoom and panOffset.

The `setZoom` action in the store currently clamps to `[0.5, 2.0]`. This must be changed to `[0.1, 5.0]` per D-02.

**Primary recommendation:** Restructure the canvas container to use `transformOrigin: 0 0` with `translate + scale` transform, introduce a `screenToCanvas()` utility, and extend `useSmartGuides` to merge grid snap and custom guide snap into the existing nearest-point-wins algorithm.

---

## Standard Stack

### Core (all already installed — no new dependencies needed)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React 19 | 19.2.0 | Component rendering, event handlers | Project runtime |
| Zustand 5 | 5.0.11 | Store: zoom, panOffset, customGuides | Existing store pattern |
| Lucide React | 0.577.0 | ZoomToolbar icons (ZoomIn, ZoomOut, Maximize, RotateCcw) | Project icon library |
| TypeScript 5.9 | 5.9.3 | Types for GuideType, ZoomState, etc. | Project language |
| Vitest 4 | 4.0.18 | Unit tests for coordinate math, snap logic | Project test framework |

### No New Packages Required

All features in this phase (zoom transform, pan state, rulers, custom guides, snap math, bounds clamp) are pure DOM/CSS/React. The existing stack is sufficient. No `npm install` step needed.

**Installation:** (none)

---

## Architecture Patterns

### Recommended Project Structure (new files this phase)

```
src/
  components/
    canvas/
      ZoomToolbar.tsx          # Floating bottom-right zoom controls (D-01)
      Ruler.tsx                # Pixel ruler strip (top + left, D-04/D-06)
      CustomGuides.tsx         # Renders dragged guide lines (D-07/D-09)
      DistanceLabel.tsx        # Figma-style "24px" measurement overlay (D-12)
      Canvas.tsx               # MODIFIED: new transform model + pan handlers
    canvas/__tests__/
      zoomMath.test.ts         # screenToCanvas(), fitToScreen() math
      snapGrid.test.ts         # grid snap + bounds clamp logic
  hooks/
    useDragResize.ts           # MODIFIED: use screenToCanvas() for coordinate conversion
    useSmartGuides.ts          # MODIFIED: add grid snap + custom guide snap
    useKeyboardShortcuts.ts    # MODIFIED: add Ctrl+1, Space pan mode
  store/
    useEditorStore.ts          # MODIFIED: zoom clamp 0.1-5.0, add customGuides[]
  types/
    editor.ts                  # ADD: CustomGuide type
```

### Pattern 1: Zoom-to-Mouse (cursor-anchored zoom)

**What:** When zooming with Ctrl+Scroll, the canvas point under the mouse cursor stays fixed. This requires adjusting `panOffset` simultaneously with `zoom` so the cursor-relative position is preserved.

**The math:**
```
// Before zoom: point P at screen position (mouseX, mouseY)
// After zoom:  same point P must still be at (mouseX, mouseY)
//
// Invariant:  mouseX = panX + canvasX * zoom
// Solving for new panX after zoom changes:
//   newPanX = mouseX - canvasX * newZoom
//   where canvasX = (mouseX - oldPanX) / oldZoom
//
// Simplified:
newPanX = mouseX - (mouseX - oldPanX) * (newZoom / oldZoom)
newPanY = mouseY - (mouseY - oldPanY) * (newZoom / oldZoom)
```

**When to use:** Any zoom action where cursor position should anchor (Ctrl+Scroll only). Button zoom (+/-) anchors to center — no panOffset change needed if using transformOrigin center on those actions, but with the new `transformOrigin: 0 0` model, button zoom must also compute anchor from canvas center.

**Example:**
```typescript
// In Canvas.tsx wheel handler
const handleWheel = useCallback((e: WheelEvent) => {
  if (!e.ctrlKey) return
  e.preventDefault()
  const rect = wrapperRef.current!.getBoundingClientRect()
  // Mouse position relative to wrapper
  const mouseX = e.clientX - rect.left
  const mouseY = e.clientY - rect.top
  const delta = e.deltaY > 0 ? -0.1 : 0.1
  const oldZoom = zoom
  const newZoom = Math.round(Math.min(5, Math.max(0.1, oldZoom + delta)) * 10) / 10
  // Anchor pan to mouse cursor
  const newPanX = mouseX - (mouseX - panOffset.x) * (newZoom / oldZoom)
  const newPanY = mouseY - (mouseY - panOffset.y) * (newZoom / oldZoom)
  setZoom(newZoom)
  setPanOffset({ x: newPanX, y: newPanY })
}, [zoom, panOffset, setZoom, setPanOffset])
```

### Pattern 2: Canvas Transform Model

**What:** The canvas content wrapper uses `transform: translate(panX px, panY px) scale(zoom)` with `transformOrigin: 0 0`. The wrapper itself fills the viewport with `overflow: hidden`. This is the standard model used by all canvas editors.

**Critical distinction from current code:** Current code uses `transform: scale(zoom)` with `transformOrigin: center` on a centered flex child. This works for simple zoom but makes zoom-to-mouse impossible and prevents rulers from being placed outside the transformed element.

**New layout structure:**
```
<div id="canvas-viewport" style={{ overflow: hidden, position: relative, flex: 1 }}>
  {/* Rulers are OUTSIDE the transformed content — they stay in screen space */}
  <Ruler orientation="horizontal" zoom={zoom} panOffset={panOffset} />
  <Ruler orientation="vertical" zoom={zoom} panOffset={panOffset} />
  <RulerCorner /> {/* 20x20 intersection square */}

  {/* This div is the pan/zoom container */}
  <div
    ref={transformRef}
    style={{
      transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
      transformOrigin: '0 0',
      position: 'absolute',
      top: 0,
      left: 0,
    }}
  >
    {/* The actual canvas at CANVAS_BASE_SIZE, unscaled */}
    <div ref={canvasRef} id="editor-canvas" style={{ width: CANVAS_BASE_SIZE, height: canvasH }}>
      ...elements...
    </div>
  </div>

  {/* ZoomToolbar floats over everything */}
  <ZoomToolbar />
</div>
```

**Key insight:** Elements' `x, y` coordinates are always in canvas-space (unscaled 500px units). The transform displays them at the correct screen size. This means element positions in the store never change when zoom/pan changes — only `zoom` and `panOffset` change.

### Pattern 3: screenToCanvas() Coordinate Conversion

**What:** Convert a screen-space point (from a mouse event) to canvas-space coordinates. This replaces the current `clientToCanvas()` in `Canvas.tsx` and `getScale()` in `useDragResize`.

**Current code (zoom-unaware):**
```typescript
// Canvas.tsx clientToCanvas — broken once transformOrigin changes
const scale = CANVAS_BASE_SIZE / rect.width  // this becomes wrong at zoom != 1
return {
  x: (clientX - rect.left) * scale,
  y: (clientY - rect.top) * scale,
}
```

**Correct implementation:**
```typescript
// New screenToCanvas — zoom-and-pan-aware
// wrapperRect = viewport container's getBoundingClientRect()
export function screenToCanvas(
  clientX: number,
  clientY: number,
  wrapperRect: DOMRect,
  zoom: number,
  panOffset: { x: number; y: number }
): { x: number; y: number } {
  const viewportX = clientX - wrapperRect.left
  const viewportY = clientY - wrapperRect.top
  return {
    x: (viewportX - panOffset.x) / zoom,
    y: (viewportY - panOffset.y) / zoom,
  }
}
```

**Where it's used:**
- `Canvas.tsx`: marquee selection start/move (replaces `clientToCanvas`)
- `useDragResize.ts`: drag start and delta calculation (replaces `getScale()`)
- `Canvas.tsx`: guide drop position calculation

**Note on useDragResize:** The hook currently uses `CANVAS_BASE_SIZE / rect.width` as its scale factor and accesses `canvasRef` directly. After the transform model change, `canvasRef.current.getBoundingClientRect()` will return the ZOOMED size (e.g., 500px × zoom). The correct delta is `(ev.clientX - startX) / zoom` — no rect needed for delta, only for initial position.

### Pattern 4: Pan Mode (Space + Drag / Middle Mouse)

**What:** Hold Space to activate pan mode. Mouse cursor becomes `grab`. While Space is held AND mouse is dragging, update `panOffset` directly. Middle mouse button drag works the same way without needing Space.

**State needed:** `isPanMode: boolean` (local React state in Canvas.tsx, not in store — this is ephemeral UI state that doesn't belong in history or persist).

**Implementation approach:**
```typescript
// In Canvas.tsx
const [isPanMode, setIsPanMode] = useState(false)
const [isPanning, setIsPanning] = useState(false)
const panStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null)

// Space keydown/keyup — use window listener, not canvas-specific
useEffect(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'Space' && !e.repeat && !(e.target as HTMLElement).matches('input,textarea,[contenteditable]')) {
      e.preventDefault()
      setIsPanMode(true)
    }
  }
  const onKeyUp = (e: KeyboardEvent) => {
    if (e.code === 'Space') setIsPanMode(false)
  }
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  return () => { window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp) }
}, [])

// Middle mouse: button === 1 on mousedown
const handleMouseDown = (e: React.MouseEvent) => {
  if (e.button === 1 || isPanMode) {
    e.preventDefault()
    setIsPanning(true)
    panStart.current = { x: e.clientX, y: e.clientY, panX: panOffset.x, panY: panOffset.y }
    // attach window mousemove/mouseup
  }
  // ... existing marquee selection logic for button === 0 when !isPanMode
}
```

**Cursor management:** Apply `cursor: isPanMode ? (isPanning ? 'grabbing' : 'grab') : 'default'` to the viewport container.

### Pattern 5: Ruler Design and Guide Drag-From-Ruler

**Recommendation for D-06/D-07 (Claude's Discretion):**

Use a Canvas 2D element rendered inside a React component, redrawn via `useEffect` whenever `zoom` or `panOffset` changes.

**Ruler tick interval algorithm:**
```typescript
function getRulerInterval(zoom: number): number {
  // Intervals at natural sizes: 1, 2, 5, 10, 25, 50, 100, 250, 500
  const raw = 50 / zoom  // target ~50px between major ticks at zoom 1
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)))
  const normalized = raw / magnitude
  let interval: number
  if (normalized < 1.5) interval = 1
  else if (normalized < 3.5) interval = 2
  else if (normalized < 7.5) interval = 5
  else interval = 10
  return interval * magnitude
}
```

**Guide creation via drag-from-ruler (D-07 recommendation):**
- Ruler strips have `onMouseDown` handlers
- Mousedown on ruler starts a drag: show a preview line following the cursor in screen space
- On mouseup inside the canvas area: compute the canvas-space coordinate and add to `customGuides` array in store
- On mouseup outside canvas: cancel (no guide added)
- Double-click on existing guide: remove from `customGuides` array

**CustomGuide type (add to types/editor.ts):**
```typescript
export interface CustomGuide {
  id: string
  orientation: 'horizontal' | 'vertical'
  position: number  // canvas-space pixels (not screen-space)
}
```

### Pattern 6: Grid Snap Integration

**What:** Extend `useSmartGuides.computeSnap()` to also check against grid lines and custom guides in addition to element edges.

**Grid snap logic:**
```typescript
// Add to computeSnap() parameters
function computeSnap(
  dragId: string, x: number, y: number, width: number, height: number,
  gridEnabled: boolean, gridSize: number, customGuides: CustomGuide[]
): SnapResult {
  // ... existing element-to-element logic ...

  // Grid snap (if enabled)
  if (gridEnabled) {
    const snapToGrid = (val: number) => Math.round(val / gridSize) * gridSize
    const candidateX = snapToGrid(x)
    const candidateY = snapToGrid(y)
    const dxGrid = Math.abs(x - candidateX)
    const dyGrid = Math.abs(y - candidateY)
    if (dxGrid < snapThreshold && dxGrid < bestDx) {
      bestDx = dxGrid; snappedX = candidateX
      // add grid snap visual guide (optional — brief flash, not a persistent line)
    }
    if (dyGrid < snapThreshold && dyGrid < bestDy) {
      bestDy = dyGrid; snappedY = candidateY
    }
  }

  // Custom guide snap
  for (const guide of customGuides) {
    if (guide.orientation === 'vertical') {
      for (const edgeX of [x, x + width/2, x + width]) {
        const diff = Math.abs(edgeX - guide.position)
        if (diff < bestDx) {
          bestDx = diff; snappedX = x + (guide.position - edgeX)
          // add guide highlight to activeGuides
        }
      }
    } else {
      for (const edgeY of [y, y + height/2, y + height]) {
        const diff = Math.abs(edgeY - guide.position)
        if (diff < bestDy) {
          bestDy = diff; snappedY = y + (guide.position - edgeY)
        }
      }
    }
  }
}
```

### Pattern 7: Bounds Checking

**What:** Clamp element position so that at least 20% of element area remains within the canvas.

**Algorithm:**
```typescript
// Applied in useDragResize after snap
function clampToBounds(x: number, y: number, w: number, h: number, cW: number, cH: number) {
  // Minimum visible: 20% of element dimensions must be inside canvas
  const minVisibleW = w * 0.2
  const minVisibleH = h * 0.2
  const clampedX = Math.min(cW - minVisibleW, Math.max(-(w - minVisibleW), x))
  const clampedY = Math.min(cH - minVisibleH, Math.max(-(h - minVisibleH), y))
  const hitBounds = clampedX !== x || clampedY !== y
  return { x: clampedX, y: clampedY, hitBounds }
}
```

**BoundsGlow trigger:** When `hitBounds === true`, set a local state in Canvas.tsx that applies `box-shadow: inset 0 0 12px 4px rgba(255,69,58,0.6)` for 500ms then clears.

### Pattern 8: Distance Labels

**What:** When an element snaps to another element's edge, show the pixel distance between them as a small red label with a measurement line.

**Data:** `SnapResult` already returns `guides: GuideLine[]`. Extend `GuideLine` with optional distance information:

```typescript
export interface GuideLine {
  orientation: 'horizontal' | 'vertical'
  position: number
  type: 'center' | 'edge' | 'canvas-center' | 'grid' | 'custom-guide'
  // Optional: distance label data
  distance?: number         // px value to display
  labelStart?: number       // perpendicular axis start of measurement line
  labelEnd?: number         // perpendicular axis end of measurement line
}
```

**DistanceLabel rendering:** A separate component rendered in canvas-space (inside the canvas div), positioned absolutely at the midpoint of the measurement line.

### Anti-Patterns to Avoid

- **Re-using `transformOrigin: center` for zoom:** Makes cursor-anchored zoom math impossible. Use `0 0` with explicit panOffset instead.
- **Putting `isPanMode` in the Zustand store:** Pan mode is ephemeral UI state — it should not trigger history entries or persist across reloads. Keep it in local `useState` inside Canvas.tsx.
- **Attaching wheel event with `onWheel` React prop:** React wheel events are passive by default in modern browsers; `e.preventDefault()` throws a warning and may not work. Attach via `addEventListener` with `{ passive: false }`.
- **Storing panOffset in pixels at zoom 1:** panOffset must be in SCREEN-space pixels (the translation applied before the scale), not canvas-space. This is consistent with the `translate(panX, panY) scale(zoom)` model.
- **Applying guides as absolute divs in canvas-space during ruler drag preview:** During drag, the preview line should be in SCREEN space (following mouse directly), not inside the transformed canvas div.
- **Calling `canvasRef.current.getBoundingClientRect()` from useDragResize:** After the transform change, the canvas rect will be in zoomed coordinates. The viewport wrapper rect is more reliable for coordinate conversion. Pass `zoom` and `panOffset` into the hook instead.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Zoom-to-mouse math | Custom proprietary anchor formula | Standard `newPan = cursor - (cursor - oldPan) * (newZoom/oldZoom)` | Well-established algorithm; hand-rolling risks off-by-one errors in edge cases |
| Ruler tick intervals | Hard-coded breakpoints | `10^floor(log10(50/zoom))` magnitude rounding | Naturally produces "nice" numbers (1, 2, 5, 10, 25, 50...) at all zoom levels |
| Snap priority | Multiple independent snap passes | Single-pass nearest-wins algorithm (already in `useSmartGuides`) | Multiple passes can produce conflicting snaps; existing code structure is correct |
| Canvas coordinate conversion | Direct `rect.left/top` subtraction | `screenToCanvas(clientX, clientY, wrapperRect, zoom, panOffset)` | Without accounting for panOffset the formula produces wrong coordinates when panned |

**Key insight:** All the hard problems in this phase (coordinate math, snap algorithms, ruler intervals) have well-known solutions that fit in ~10 lines each. The complexity is in wiring them together correctly, not in the algorithms themselves.

---

## Common Pitfalls

### Pitfall 1: Passive Wheel Event Blocking

**What goes wrong:** `onWheel={handler}` in JSX creates a passive event listener. Calling `e.preventDefault()` inside throws a console warning and the browser may ignore it, causing the page to scroll while the user tries to zoom.

**Why it happens:** React 17+ registers wheel events as passive by default for performance. There is no React-level way to change this.

**How to avoid:** Attach the wheel handler directly with `addEventListener`:
```typescript
useEffect(() => {
  const el = wrapperRef.current
  if (!el) return
  const handler = (e: WheelEvent) => {
    if (!e.ctrlKey) return
    e.preventDefault()
    // zoom logic
  }
  el.addEventListener('wheel', handler, { passive: false })
  return () => el.removeEventListener('wheel', handler)
}, [zoom, panOffset]) // deps needed to read current values
```
Or use a ref-based approach with `useRef` to capture current zoom/panOffset without re-registering the listener.

### Pitfall 2: Stale Closure in Wheel Handler

**What goes wrong:** If the wheel handler is registered in a `useEffect` with empty deps (`[]`), it captures the initial `zoom` and `panOffset` values. Every Ctrl+Scroll will zoom from the same starting point, not from the current state.

**Why it happens:** JavaScript closures capture values at the time of function creation. Without re-registering, the handler uses stale values.

**How to avoid:** Use `useRef` to hold a callback:
```typescript
const handleWheelRef = useRef<(e: WheelEvent) => void>(() => {})
handleWheelRef.current = (e: WheelEvent) => {
  // can safely read zoom, panOffset from outer scope — they're in the render closure
  // ...
}
useEffect(() => {
  const el = wrapperRef.current!
  const fn = (e: WheelEvent) => handleWheelRef.current(e)
  el.addEventListener('wheel', fn, { passive: false })
  return () => el.removeEventListener('wheel', fn)
}, []) // register once; handler ref is always current
```

### Pitfall 3: Space Key Intercepted by Input Fields

**What goes wrong:** User is typing in a text element (inline editor), presses Space — the canvas activates pan mode and prevents normal typing.

**Why it happens:** The Space keydown listener is on `window`, so it fires regardless of focused element.

**How to avoid:** Guard with the same `isInput` check used in `useKeyboardShortcuts.ts`:
```typescript
if (e.code === 'Space') {
  const target = e.target as HTMLElement
  if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') return
  e.preventDefault()
  setIsPanMode(true)
}
```

### Pitfall 4: Middle Mouse Button Triggering Autoscroll

**What goes wrong:** On Windows/Linux browsers, middle mouse button activates browser autoscroll (the scroll-wheel icon that appears when you hold middle mouse). This intercepts the mousedown event before React sees it.

**Why it happens:** `mousedown` with `button === 1` triggers the browser's built-in autoscroll behavior on `overflow: auto` or `overflow: scroll` containers.

**How to avoid:** Call `e.preventDefault()` on `mousedown` with `button === 1`. Ensure the canvas viewport container does NOT have `overflow: auto` or `overflow: scroll` — use `overflow: hidden` instead. The existing `Canvas.tsx` has `overflow: auto` on the outer wrapper — this must change to `overflow: hidden` in the new transform model.

### Pitfall 5: Ruler Canvas / Element Coordinate Mismatch

**What goes wrong:** The ruler's tick marks appear offset from the actual element positions because the ruler uses screen-space pixels but element positions are in canvas-space.

**Why it happens:** At zoom 2x, canvas pixel 100 maps to screen pixel 200 (plus panOffset). If the ruler naively draws a tick every 100 screen pixels, it won't align with canvas grid lines.

**How to avoid:** Rulers must compute tick positions in canvas-space and then apply the zoom/pan transform to get screen-space positions:
```typescript
// Tick at canvasPos (canvas-space px) is drawn at screenPos:
const screenPos = panOffset.x + canvasPos * zoom  // for horizontal ruler
```

### Pitfall 6: DraggableElement Scale Calculation Breaking After Transform Change

**What goes wrong:** `useDragResize.getScale()` currently computes `CANVAS_BASE_SIZE / canvasRef.current.getBoundingClientRect().width`. After switching to `transformOrigin: 0 0`, `getBoundingClientRect().width` returns `CANVAS_BASE_SIZE * zoom` (the actual rendered width), so `getScale()` returns `1/zoom` instead of `1`. All drag movements will be scaled wrong.

**Why it happens:** `getBoundingClientRect()` returns dimensions in CSS pixels, including the effect of `transform: scale()`.

**How to avoid:** Pass `zoom` explicitly to `useDragResize` instead of computing it from rect. The delta in drag is simply:
```typescript
const dx = (ev.clientX - startX) / zoom
const dy = (ev.clientY - startY) / zoom
```
No rect lookup needed for delta — only for the initial mousedown position (which uses `screenToCanvas`).

### Pitfall 7: Fit-to-Screen Calculation

**What goes wrong:** "Fit to screen" computes the wrong zoom if the viewport size isn't known, or forgets to account for ruler/toolbar chrome.

**How to avoid:**
```typescript
function computeFitZoom(
  canvasWidth: number, canvasHeight: number,
  viewportWidth: number, viewportHeight: number,
  padding = 40
): number {
  const scaleX = (viewportWidth - padding * 2) / canvasWidth
  const scaleY = (viewportHeight - padding * 2) / canvasHeight
  return Math.min(scaleX, scaleY)
}
// Then center the canvas: panOffset = { x: (viewport - canvas*zoom)/2, y: (viewport - canvas*zoom)/2 }
```
The viewport dimensions come from `wrapperRef.current.getBoundingClientRect()`.

---

## Code Examples

Verified from audit of existing codebase + standard DOM patterns:

### Existing setZoom (needs update)
```typescript
// Current — wrong clamp range
setZoom: (zoom) => set({ zoom: Math.round(Math.min(2, Math.max(0.5, zoom)) * 10) / 10 }),

// Updated — correct range per D-02
setZoom: (zoom) => set({ zoom: Math.round(Math.min(5, Math.max(0.1, zoom)) * 10) / 10 }),
```

### Adding customGuides to Store

In `EditorState`:
```typescript
customGuides: CustomGuide[]  // NOT in HistoryEntry — visual state only, like panOffset
```

In `initialState`:
```typescript
customGuides: [],
```

In actions:
```typescript
addCustomGuide: (guide: Omit<CustomGuide, 'id'>) => set(s => ({
  customGuides: [...s.customGuides, { ...guide, id: nanoid() }]
})),
removeCustomGuide: (id: string) => set(s => ({
  customGuides: s.customGuides.filter(g => g.id !== id)
})),
```

### Marquee Selection Fix After Transform Change

The marquee selection in `Canvas.tsx` currently calls `clientToCanvas(ev.clientX, ev.clientY)`. After the transform change, replace with `screenToCanvas()`:
```typescript
const onMove = (ev: MouseEvent) => {
  const pos = screenToCanvas(ev.clientX, ev.clientY, wrapperRef.current!.getBoundingClientRect(), zoom, panOffset)
  setMarquee(prev => prev ? { ...prev, currentX: pos.x, currentY: pos.y, active: ... } : null)
}
```

---

## State of the Art

| Old Approach | Current Approach | Notes |
|--------------|------------------|-------|
| `transform: scale(zoom)` centered | `translate(panX, panY) scale(zoom)` with `transformOrigin: 0 0` | Standard for all canvas editors |
| Fixed `overflow: auto` scroll for pan | CSS transform + pointer events for pan | Allows exact cursor anchoring |
| Ruler as static component | Ruler redrawn on zoom/pan change | Ensures alignment |

---

## Open Questions

1. **Ruler implementation: Canvas 2D vs SVG**
   - What we know: `GridOverlay` uses SVG; tick marks can be done either way
   - What's unclear: Canvas 2D gives more control over antialiasing and label rendering; SVG is more React-idiomatic
   - Recommendation: Use SVG for consistency with `GridOverlay` pattern. A single `<svg>` with `<line>` and `<text>` elements, recomputed from zoom/panOffset on each render. Performance is fine at ruler complexity levels.

2. **Guide creation UX: pure drag vs click-to-place fallback**
   - What we know: D-07 says "must support both horizontal and vertical guides"
   - Recommendation: Drag-from-ruler only (no click-to-place). The cursor hint (`col-resize`/`row-resize`) on the ruler body communicates the interaction model clearly. Click-to-place adds complexity for marginal UX gain.

3. **Snap-to-grid visual flash implementation**
   - What we know: D-10 says "snap-to-grid confirmation flash" per UI-SPEC (150ms accent bg on element)
   - Recommendation: Apply a CSS class or inline style transition in `DraggableElement` that adds/removes a border highlight when a snap event fires. A `useRef` timer in `useDragResize` clears it after 150ms.

---

## Environment Availability

Step 2.6: SKIPPED — this phase has no external dependencies beyond the project's own code. All features are implemented with DOM APIs and the existing React stack.

---

## Validation Architecture

> `workflow.nyquist_validation` key is absent from `.planning/config.json` — treating as enabled.

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Vitest 4.0.18 |
| Config file | `vite.config.ts` (test section with jsdom environment) |
| Quick run command | `npm run test:run` |
| Full suite command | `npm run test:run` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CANVAS-01 | setZoom clamps to [0.1, 5.0] | unit | `npx vitest run src/store/__tests__/useEditorStore.test.ts` | ❌ Wave 0 |
| CANVAS-02 | zoom-to-mouse panOffset math correct | unit | `npx vitest run src/components/canvas/__tests__/zoomMath.test.ts` | ❌ Wave 0 |
| CANVAS-03 | screenToCanvas() returns correct canvas coords with pan | unit | `npx vitest run src/components/canvas/__tests__/zoomMath.test.ts` | ❌ Wave 0 |
| CANVAS-04 | Ruler renders correct tick count at given zoom | unit | `npx vitest run src/components/canvas/__tests__/Ruler.test.tsx` | ❌ Wave 0 |
| CANVAS-05 | addCustomGuide/removeCustomGuide store actions | unit | `npx vitest run src/store/__tests__/useEditorStore.test.ts` | ❌ Wave 0 |
| CANVAS-06 | Grid snap returns snapped position within gridSize | unit | `npx vitest run src/hooks/__tests__/useSmartGuides.test.ts` | ❌ Wave 0 |
| CANVAS-07 | clampToBounds keeps 20% visible | unit | `npx vitest run src/hooks/__tests__/useDragResize.test.ts` | ❌ Wave 0 |
| CANVAS-08 | SnapResult includes distance label data when snapping | unit | `npx vitest run src/hooks/__tests__/useSmartGuides.test.ts` | ❌ Wave 0 |

### Sampling Rate

- **Per task commit:** `npm run test:run`
- **Per wave merge:** `npm run test:run`
- **Phase gate:** Full suite green before `/gsd:verify-work`

### Wave 0 Gaps

- [ ] `src/store/__tests__/useEditorStore.test.ts` — covers CANVAS-01, CANVAS-05
- [ ] `src/components/canvas/__tests__/zoomMath.test.ts` — covers CANVAS-02, CANVAS-03
- [ ] `src/components/canvas/__tests__/Ruler.test.tsx` — covers CANVAS-04
- [ ] `src/hooks/__tests__/useSmartGuides.test.ts` — covers CANVAS-06, CANVAS-08
- [ ] `src/hooks/__tests__/useDragResize.test.ts` — covers CANVAS-07

---

## Project Constraints (from CLAUDE.md)

All directives below are mandatory and override any research recommendations:

| Directive | Constraint |
|-----------|------------|
| Runtime | React 19 + TypeScript 5.9 + Vite 7 — no downgrades |
| State | Zustand 5, store at `src/store/useEditorStore.ts` |
| Animations | Framer Motion 12 (available if needed for BoundsGlow, though CSS animation is simpler) |
| Icons | Lucide React only |
| UI text | Portuguese (pt-BR) for all visible strings |
| CSS | Inline styles with CSS variables (`--bg-primary`, `--accent`, etc.) — no Tailwind, no raw hex outside existing var definitions |
| IDs | `nanoid()` for all new entity IDs (CustomGuide.id) |
| History | JSON.parse/stringify deep clone; max 50 entries; `customGuides` and `panOffset` must NOT enter HistoryEntry |
| Tests | Vitest + React Testing Library + jsdom in `__tests__/` folders adjacent to components |
| Path alias | `@/` → `./src/` |
| New optional fields | Must use `?` for backwards compatibility with JSON.parse history |

---

## Sources

### Primary (HIGH confidence)

- Direct code audit of `src/` — authoritative for current implementation state
- `src/components/canvas/Canvas.tsx` — zoom transform model, clientToCanvas
- `src/hooks/useDragResize.ts` — scale calculation, drag delta math
- `src/hooks/useSmartGuides.ts` — existing snap algorithm structure
- `src/store/useEditorStore.ts` — setZoom clamp, panOffset, state shape
- `src/types/editor.ts` — all existing types
- `.planning/phases/02-canvas-infrastructure/02-CONTEXT.md` — all decisions
- `.planning/phases/02-canvas-infrastructure/02-UI-SPEC.md` — component specs, colors, spacing

### Secondary (MEDIUM confidence)

- Standard zoom-to-mouse anchor formula — well-established across Figma, Excalidraw, and canvas editor literature. The formula `newPan = cursor - (cursor - oldPan) * (newZoom / oldZoom)` is the canonical derivation.
- `{ passive: false }` wheel event requirement — documented browser behavior (Chrome 56+)

### Tertiary (LOW confidence — not needed, standard DOM only)

- None. All techniques used are standard DOM/CSS/React with no framework-specific nuances beyond the passive wheel event issue.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — code audit is authoritative, no new packages
- Architecture: HIGH — transform model and coordinate math are standard; verified against existing code
- Pitfalls: HIGH — passive wheel and stale closure are known documented issues; scale calculation breaking is directly derivable from the proposed change
- Snap algorithms: HIGH — logic extends existing `useSmartGuides` which is already verified working

**Research date:** 2026-03-24
**Valid until:** 2026-09-01 (stable DOM APIs — not time-sensitive)
