import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '@/App'

describe('App', () => {
  it('renders without crashing', () => {
    const { container } = render(<App />)
    expect(container).toBeTruthy()
  })

  it('renders the canvas area', () => {
    render(<App />)
    const canvas = document.getElementById('editor-canvas')
    expect(canvas).toBeTruthy()
  })

  it('shows empty canvas message when no elements', () => {
    render(<App />)
    expect(screen.getByText('Comece seu design')).toBeTruthy()
  })

  it('renders format buttons', () => {
    render(<App />)
    expect(screen.getByText('1:1')).toBeTruthy()
    expect(screen.getByText('4:5')).toBeTruthy()
    expect(screen.getByText('9:16')).toBeTruthy()
  })

  it('renders export buttons', () => {
    render(<App />)
    expect(screen.getByText('PNG')).toBeTruthy()
    expect(screen.getByText('JPG')).toBeTruthy()
  })
})
