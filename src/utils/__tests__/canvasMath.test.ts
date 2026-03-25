import { describe, it, expect } from 'vitest'
import { screenToCanvas, canvasToScreen, fitToScreen, clampToBounds } from '../canvasMath'

describe('screenToCanvas', () => {
  it('converts screen coords to canvas coords with zoom=2 and panOffset', () => {
    const rect = { left: 100, top: 50, width: 800, height: 600 }
    const result = screenToCanvas(400, 300, rect, 2, { x: 50, y: 25 })
    expect(result.x).toBeCloseTo(125)
    expect(result.y).toBeCloseTo(112.5)
  })

  it('returns 0,0 for top-left corner with zoom=1 and no panOffset', () => {
    const rect = { left: 100, top: 50, width: 800, height: 600 }
    const result = screenToCanvas(100, 50, rect, 1, { x: 0, y: 0 })
    expect(result.x).toBeCloseTo(0)
    expect(result.y).toBeCloseTo(0)
  })

  it('handles zoom=0.1 (minimum zoom)', () => {
    const rect = { left: 0, top: 0, width: 800, height: 600 }
    const result = screenToCanvas(100, 100, rect, 0.1, { x: 0, y: 0 })
    expect(result.x).toBeCloseTo(1000)
    expect(result.y).toBeCloseTo(1000)
  })

  it('handles zoom=5 (maximum zoom)', () => {
    const rect = { left: 0, top: 0, width: 800, height: 600 }
    const result = screenToCanvas(500, 500, rect, 5, { x: 0, y: 0 })
    expect(result.x).toBeCloseTo(100)
    expect(result.y).toBeCloseTo(100)
  })

  it('handles negative panOffset', () => {
    const rect = { left: 0, top: 0, width: 800, height: 600 }
    const result = screenToCanvas(200, 200, rect, 1, { x: -50, y: -50 })
    expect(result.x).toBeCloseTo(250)
    expect(result.y).toBeCloseTo(250)
  })
})

describe('canvasToScreen', () => {
  it('converts canvas coords to screen coords', () => {
    const result = canvasToScreen(125, 112.5, 2, { x: 50, y: 25 })
    expect(result.x).toBeCloseTo(300)
    expect(result.y).toBeCloseTo(250)
  })

  it('returns panOffset when canvas coords are 0,0', () => {
    const result = canvasToScreen(0, 0, 1, { x: 20, y: 30 })
    expect(result.x).toBeCloseTo(20)
    expect(result.y).toBeCloseTo(30)
  })
})

describe('fitToScreen', () => {
  it('fits square canvas to viewport', () => {
    const result = fitToScreen(500, 500, 1000, 800, 40)
    // scaleX = (1000-80)/500 = 1.84, scaleY = (800-80)/500 = 1.44
    expect(result).toBeCloseTo(1.44)
  })

  it('constrains portrait canvas by height', () => {
    const result = fitToScreen(500, 625, 1000, 800, 40)
    // scaleX = (1000-80)/500 = 1.84, scaleY = (800-80)/625 = 1.152
    expect(result).toBeCloseTo(1.15)
  })

  it('uses default padding of 40', () => {
    const withPadding = fitToScreen(500, 500, 1000, 800, 40)
    const withDefault = fitToScreen(500, 500, 1000, 800)
    expect(withPadding).toBe(withDefault)
  })
})

describe('clampToBounds', () => {
  it('clamps x when element is too far right', () => {
    // element at x=600, w=100, canvasW=500 => minVisibleW=20, maxX = 500-20 = 480
    const result = clampToBounds(600, 0, 100, 100, 500, 500)
    expect(result.x).toBe(480)
    expect(result.y).toBe(0)
    expect(result.hitBounds).toBe(true)
  })

  it('clamps x when element is too far left', () => {
    // element at x=-90, w=100, canvasW=500 => minVisibleW=20, minX = -(100-20) = -80
    const result = clampToBounds(-90, 0, 100, 100, 500, 500)
    expect(result.x).toBe(-80)
    expect(result.y).toBe(0)
    expect(result.hitBounds).toBe(true)
  })

  it('does not clamp when element is within bounds', () => {
    const result = clampToBounds(200, 200, 100, 100, 500, 500)
    expect(result.x).toBe(200)
    expect(result.y).toBe(200)
    expect(result.hitBounds).toBe(false)
  })

  it('clamps y when element is too far down', () => {
    const result = clampToBounds(0, 600, 100, 100, 500, 500)
    expect(result.y).toBe(480)
    expect(result.hitBounds).toBe(true)
  })
})
