import { describe, it, expect } from 'vitest'
import { clampToBounds } from '@/utils/canvasMath'

// These tests verify the bounds-clamping integration that useDragResize relies on.
// The clampToBounds function is the core utility used in the drag handler for bounds checking.

describe('bounds clamping integration (clampToBounds used by useDragResize)', () => {
  it('clamps element pushed too far right to keep 20% visible', () => {
    // element at x=600, w=100, canvasW=500 => minVisible=20, maxX=480
    const result = clampToBounds(600, 0, 100, 100, 500, 500)
    expect(result.x).toBe(480)
    expect(result.y).toBe(0)
    expect(result.hitBounds).toBe(true)
  })

  it('clamps element pushed too far left to keep 20% visible', () => {
    // element at x=-90, w=100, canvasW=500 => minVisible=20, minX=-80
    const result = clampToBounds(-90, 0, 100, 100, 500, 500)
    expect(result.x).toBe(-80)
    expect(result.y).toBe(0)
    expect(result.hitBounds).toBe(true)
  })

  it('does not clamp when element is within canvas bounds', () => {
    const result = clampToBounds(200, 200, 100, 100, 500, 500)
    expect(result.x).toBe(200)
    expect(result.y).toBe(200)
    expect(result.hitBounds).toBe(false)
  })

  it('clamps element pushed too far down', () => {
    const result = clampToBounds(0, 600, 100, 100, 500, 500)
    expect(result.y).toBe(480)
    expect(result.hitBounds).toBe(true)
  })

  it('clamps element pushed too far up', () => {
    const result = clampToBounds(0, -90, 100, 100, 500, 500)
    expect(result.y).toBe(-80)
    expect(result.hitBounds).toBe(true)
  })

  it('clamps both axes simultaneously when element hits corner', () => {
    const result = clampToBounds(600, 600, 100, 100, 500, 500)
    expect(result.x).toBe(480)
    expect(result.y).toBe(480)
    expect(result.hitBounds).toBe(true)
  })

  it('handles element exactly at bounds edge (no clamping)', () => {
    // maxX = 500 - 20 = 480, element exactly there
    const result = clampToBounds(480, 0, 100, 100, 500, 500)
    expect(result.x).toBe(480)
    expect(result.hitBounds).toBe(false)
  })
})
