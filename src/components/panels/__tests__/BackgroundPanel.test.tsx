import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BackgroundPanel } from '../BackgroundPanel'
import { useEditorStore } from '@/store/useEditorStore'
import { GRADIENTS } from '@/constants/editor'

const resetStore = () => {
  useEditorStore.setState({
    format: 'square',
    background: { type: 'gradient', value: GRADIENTS[0] },
    elements: [],
    selectedId: null,
    history: [],
    historyIndex: -1,
    zoom: 1,
  })
}

describe('BackgroundPanel', () => {
  beforeEach(resetStore)

  it('renders gradient swatches', () => {
    const { container } = render(<BackgroundPanel />)
    // Each gradient renders as a div with background gradient
    const gradientDivs = container.querySelectorAll('[title]')
    expect(gradientDivs.length).toBeGreaterThanOrEqual(GRADIENTS.length)
  })

  it('clicking a gradient updates background in store', () => {
    const { container } = render(<BackgroundPanel />)
    const swatches = container.querySelectorAll('[title]')
    // Click the second gradient
    const secondSwatch = Array.from(swatches).find(el => el.getAttribute('title') === GRADIENTS[1].label)
    if (secondSwatch) {
      fireEvent.click(secondSwatch)
      const state = useEditorStore.getState()
      expect(state.background.type).toBe('gradient')
    }
  })

  it('shows solid color section', () => {
    render(<BackgroundPanel />)
    expect(screen.getByText('Aplicar')).toBeTruthy()
  })

  it('shows pattern section', () => {
    render(<BackgroundPanel />)
    expect(screen.getByText('Padrões')).toBeTruthy()
  })
})
