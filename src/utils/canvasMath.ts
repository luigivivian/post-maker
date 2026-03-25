export function screenToCanvas(
  clientX: number, clientY: number,
  wrapperRect: { left: number; top: number },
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

export function canvasToScreen(
  canvasX: number, canvasY: number,
  zoom: number,
  panOffset: { x: number; y: number }
): { x: number; y: number } {
  return {
    x: panOffset.x + canvasX * zoom,
    y: panOffset.y + canvasY * zoom,
  }
}

export function fitToScreen(
  canvasWidth: number, canvasHeight: number,
  viewportWidth: number, viewportHeight: number,
  padding = 40
): number {
  const scaleX = (viewportWidth - padding * 2) / canvasWidth
  const scaleY = (viewportHeight - padding * 2) / canvasHeight
  return Math.round(Math.min(scaleX, scaleY) * 100) / 100
}

export function clampToBounds(
  x: number, y: number,
  w: number, h: number,
  canvasW: number, canvasH: number
): { x: number; y: number; hitBounds: boolean } {
  const minVisibleW = w * 0.2
  const minVisibleH = h * 0.2
  const clampedX = Math.min(canvasW - minVisibleW, Math.max(-(w - minVisibleW), x))
  const clampedY = Math.min(canvasH - minVisibleH, Math.max(-(h - minVisibleH), y))
  return { x: clampedX, y: clampedY, hitBounds: clampedX !== x || clampedY !== y }
}
