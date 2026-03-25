import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useKeyboardShortcuts } from '../useKeyboardShortcuts'
import { useEditorStore } from '@/store/useEditorStore'
import { GRADIENTS } from '@/constants/editor'

const resetStore = () => {
  useEditorStore.setState({
    format: 'square',
    background: { type: 'gradient', value: GRADIENTS[0] },
    elements: [],
    selectedId: null,
    selectedIds: [],
    clipboard: [],
    history: [],
    historyIndex: -1,
    zoom: 1,
    groups: {},
    editingId: null,
    showGrid: false,
    gridSize: 20,
    slides: [],
    activeSlideIndex: 0,
  })
}

function fireKey(key: string, opts: Partial<KeyboardEventInit> = {}) {
  const event = new KeyboardEvent('keydown', {
    key,
    bubbles: true,
    cancelable: true,
    ...opts,
  })
  const spy = vi.spyOn(event, 'preventDefault')
  window.dispatchEvent(event)
  return spy
}

describe('useKeyboardShortcuts', () => {
  beforeEach(() => {
    resetStore()
    renderHook(() => useKeyboardShortcuts())
  })

  describe('keyboard stubs (D-04: silent no-op)', () => {
    it('Ctrl+K calls preventDefault and does not throw', () => {
      const spy = fireKey('k', { ctrlKey: true })
      expect(spy).toHaveBeenCalled()
    })

    it('Ctrl+Alt+C calls preventDefault and does not throw', () => {
      const spy = fireKey('c', { ctrlKey: true, altKey: true })
      expect(spy).toHaveBeenCalled()
    })

    it('Ctrl+Alt+V calls preventDefault and does not throw', () => {
      const spy = fireKey('v', { ctrlKey: true, altKey: true })
      expect(spy).toHaveBeenCalled()
    })

    it('stubs do not modify store state', () => {
      const before = useEditorStore.getState()
      fireKey('k', { ctrlKey: true })
      fireKey('c', { ctrlKey: true, altKey: true })
      fireKey('v', { ctrlKey: true, altKey: true })
      const after = useEditorStore.getState()
      expect(after.selectedId).toBe(before.selectedId)
      expect(after.elements).toBe(before.elements)
    })
  })
})
