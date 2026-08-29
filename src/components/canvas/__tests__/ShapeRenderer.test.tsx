import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { ShapeRenderer } from '../ShapeRenderer'

describe('ShapeRenderer', () => {
  it('renders rect shape with rect SVG element', () => {
    const { container } = render(<ShapeRenderer shape="rect" color="#ff0000" />)
    const rect = container.querySelector('rect')
    expect(rect).toBeTruthy()
    expect(rect?.getAttribute('fill')).toBe('#ff0000')
  })

  it('renders circle shape with ellipse element', () => {
    const { container } = render(<ShapeRenderer shape="circle" color="#00ff00" />)
    const ellipse = container.querySelector('ellipse')
    expect(ellipse).toBeTruthy()
    expect(ellipse?.getAttribute('fill')).toBe('#00ff00')
  })

  it('renders triangle with polygon', () => {
    const { container } = render(<ShapeRenderer shape="triangle" color="#0000ff" />)
    const polygon = container.querySelector('polygon')
    expect(polygon).toBeTruthy()
    expect(polygon?.getAttribute('fill')).toBe('#0000ff')
  })

  it('renders star with polygon', () => {
    const { container } = render(<ShapeRenderer shape="star" color="#ffff00" />)
    const polygon = container.querySelector('polygon')
    expect(polygon).toBeTruthy()
  })

  it('renders heart with path', () => {
    const { container } = render(<ShapeRenderer shape="heart" color="#ff00ff" />)
    const path = container.querySelector('path')
    expect(path).toBeTruthy()
    expect(path?.getAttribute('fill')).toBe('#ff00ff')
  })

  it('renders diamond with polygon', () => {
    const { container } = render(<ShapeRenderer shape="diamond" color="#00ffff" />)
    const polygon = container.querySelector('polygon')
    expect(polygon).toBeTruthy()
  })

  it('renders hexagon with polygon', () => {
    const { container } = render(<ShapeRenderer shape="hexagon" color="#aabbcc" />)
    const polygon = container.querySelector('polygon')
    expect(polygon).toBeTruthy()
  })

  it('renders arrow with polygon', () => {
    const { container } = render(<ShapeRenderer shape="arrow" color="#112233" />)
    const polygon = container.querySelector('polygon')
    expect(polygon).toBeTruthy()
  })

  it('applies border when borderWidth > 0', () => {
    const { container } = render(
      <ShapeRenderer shape="rect" color="#fff" borderColor="#f00" borderWidth={2} />
    )
    const rect = container.querySelector('rect')
    expect(rect?.getAttribute('stroke')).toBe('#f00')
  })

  it('no border when borderWidth is 0', () => {
    const { container } = render(
      <ShapeRenderer shape="rect" color="#fff" borderColor="#f00" borderWidth={0} />
    )
    const rect = container.querySelector('rect')
    expect(rect?.getAttribute('stroke')).toBe('none')
  })
})
