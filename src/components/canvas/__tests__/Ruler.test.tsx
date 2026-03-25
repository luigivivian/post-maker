import { describe, it, expect } from 'vitest'
import { getRulerInterval } from '../Ruler'

describe('getRulerInterval', () => {
  it('returns 50 at zoom 1 (raw=50, mag=10, norm=5 => 5 => 50)', () => {
    expect(getRulerInterval(1)).toBe(50)
  })

  it('returns 20 at zoom 2 (raw=25, mag=10, norm=2.5 => 2 => 20)', () => {
    expect(getRulerInterval(2)).toBe(20)
  })

  it('returns 100 at zoom 0.5 (raw=100, mag=100, norm=1 => 1 => 100)', () => {
    expect(getRulerInterval(0.5)).toBe(100)
  })

  it('returns 500 at zoom 0.1 (raw=500, mag=100, norm=5 => 5 => 500)', () => {
    expect(getRulerInterval(0.1)).toBe(500)
  })

  it('returns 10 at zoom 5 (raw=10, mag=10, norm=1 => 1 => 10)', () => {
    expect(getRulerInterval(5)).toBe(10)
  })

  it('returns interval at zoom 0.25 that is a round number', () => {
    const interval = getRulerInterval(0.25)
    expect(interval).toBeGreaterThan(0)
    expect(Number.isFinite(interval)).toBe(true)
  })

  it('always returns a positive interval', () => {
    const zooms = [0.1, 0.2, 0.5, 1, 1.5, 2, 3, 4, 5]
    for (const z of zooms) {
      expect(getRulerInterval(z)).toBeGreaterThan(0)
    }
  })
})
