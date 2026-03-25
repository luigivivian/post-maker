import { describe, it, expect, beforeEach } from 'vitest'
import { useEditorStore } from '../useEditorStore'
import { GRADIENTS, FORMATS, CANVAS_BASE_SIZE } from '@/constants/editor'
import type { Background, CanvasElement } from '@/types/editor'

const getState = () => useEditorStore.getState()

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
    styleClipboard: null,
    commandPaletteOpen: false,
    cropModeId: null,
    panOffset: { x: 0, y: 0 },
    customGuides: [],
  })
}

const sampleTextElement = {
  type: 'text' as const,
  text: 'Hello',
  x: 100, y: 100, width: 200, height: 50,
  fontSize: 32, fontFamily: 'Inter', color: '#fff',
  bold: false, italic: false, underline: false,
  align: 'center' as const, shadow: false,
  letterSpacing: 0, lineHeight: 1.3,
  rotation: 0, opacity: 1, locked: false, visible: true,
  strokeColor: 'transparent', strokeWidth: 0,
  textEffect: 'none' as const,
  textGradient: ['#667eea', '#764ba2'] as [string, string],
  textBackground: '',
}

const sampleShapeElement = {
  type: 'shape' as const,
  shape: 'circle' as const,
  x: 50, y: 50, width: 100, height: 100,
  color: '#ff0000', borderColor: 'transparent', borderWidth: 0,
  rotation: 0, opacity: 1, locked: false, visible: true,
  fillType: 'solid' as const,
  gradientColors: ['#667eea', '#764ba2'] as [string, string],
  cornerRadius: 0,
}

describe('useEditorStore', () => {
  beforeEach(resetStore)

  describe('initial state', () => {
    it('has correct defaults', () => {
      const state = getState()
      expect(state.format).toBe('square')
      expect(state.elements).toEqual([])
      expect(state.selectedId).toBeNull()
      expect(state.zoom).toBe(1)
      expect(state.background.type).toBe('gradient')
      expect(state.history).toEqual([])
      expect(state.historyIndex).toBe(-1)
    })
  })

  describe('addElement', () => {
    it('adds element with generated id', () => {
      getState().addElement(sampleTextElement)
      const state = getState()
      expect(state.elements).toHaveLength(1)
      expect(state.elements[0].id).toBeDefined()
      expect(state.elements[0].type).toBe('text')
    })

    it('selects the newly added element', () => {
      getState().addElement(sampleTextElement)
      const state = getState()
      expect(state.selectedId).toBe(state.elements[0].id)
    })

    it('pushes history before adding', () => {
      getState().addElement(sampleTextElement)
      expect(getState().history.length).toBeGreaterThan(0)
    })
  })

  describe('updateElement', () => {
    it('updates element properties', () => {
      getState().addElement(sampleTextElement)
      const id = getState().elements[0].id
      getState().updateElement(id, { x: 200, y: 300 })
      expect(getState().elements[0].x).toBe(200)
      expect(getState().elements[0].y).toBe(300)
    })
  })

  describe('deleteElement', () => {
    it('removes element', () => {
      getState().addElement(sampleTextElement)
      const id = getState().elements[0].id
      getState().deleteElement(id)
      expect(getState().elements).toHaveLength(0)
    })

    it('deselects if deleted element was selected', () => {
      getState().addElement(sampleTextElement)
      const id = getState().elements[0].id
      expect(getState().selectedId).toBe(id)
      getState().deleteElement(id)
      expect(getState().selectedId).toBeNull()
    })
  })

  describe('duplicateElement', () => {
    it('creates a copy with new id', () => {
      getState().addElement(sampleTextElement)
      const origId = getState().elements[0].id
      getState().duplicateElement(origId)
      const state = getState()
      expect(state.elements).toHaveLength(2)
      expect(state.elements[1].id).not.toBe(origId)
    })

    it('offsets duplicate by 20,20', () => {
      getState().addElement(sampleTextElement)
      const origEl = getState().elements[0]
      getState().duplicateElement(origEl.id)
      const dup = getState().elements[1]
      expect(dup.x).toBe(origEl.x + 20)
      expect(dup.y).toBe(origEl.y + 20)
    })
  })

  describe('moveElementUp/Down', () => {
    it('moves element up in layer order', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      const firstId = getState().elements[0].id
      getState().moveElementUp(firstId)
      expect(getState().elements[1].id).toBe(firstId)
    })

    it('moves element down in layer order', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      const secondId = getState().elements[1].id
      getState().moveElementDown(secondId)
      expect(getState().elements[0].id).toBe(secondId)
    })
  })

  describe('selectElement', () => {
    it('sets selectedId', () => {
      getState().addElement(sampleTextElement)
      getState().selectElement(null)
      expect(getState().selectedId).toBeNull()
      getState().selectElement(getState().elements[0].id)
      expect(getState().selectedId).toBe(getState().elements[0].id)
    })
  })

  describe('setBackground', () => {
    it('changes background', () => {
      const bg: Background = { type: 'solid', value: '#ff0000' }
      getState().setBackground(bg)
      expect(getState().background).toEqual(bg)
    })
  })

  describe('setFormat', () => {
    it('changes format', () => {
      getState().setFormat('story')
      expect(getState().format).toBe('story')
    })
  })

  describe('undo/redo', () => {
    it('undo reverts last action', () => {
      getState().addElement(sampleTextElement)
      expect(getState().elements).toHaveLength(1)
      getState().undo()
      expect(getState().elements).toHaveLength(0)
    })

    it('redo re-applies undone action', () => {
      getState().addElement(sampleTextElement)
      getState().undo()
      expect(getState().elements).toHaveLength(0)
      getState().redo()
      expect(getState().elements).toHaveLength(1)
    })
  })

  describe('loadTemplate', () => {
    it('replaces background and elements', () => {
      const bg: Background = { type: 'solid', value: '#000' }
      getState().loadTemplate(bg, [sampleTextElement, sampleShapeElement])
      expect(getState().background).toEqual(bg)
      expect(getState().elements).toHaveLength(2)
      expect(getState().selectedId).toBeNull()
    })
  })

  describe('clearCanvas', () => {
    it('removes all elements', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      getState().clearCanvas()
      expect(getState().elements).toHaveLength(0)
      expect(getState().selectedId).toBeNull()
    })
  })

  describe('setZoom', () => {
    it('updates zoom level', () => {
      getState().setZoom(1.5)
      expect(getState().zoom).toBe(1.5)
    })

    it('rounds to 1 decimal', () => {
      getState().setZoom(1.333)
      expect(getState().zoom).toBe(1.3)
    })
  })

  describe('getCanvasHeight', () => {
    it('returns correct height for square', () => {
      getState().setFormat('square')
      expect(getState().getCanvasHeight()).toBe(CANVAS_BASE_SIZE)
    })

    it('returns correct height for story', () => {
      getState().setFormat('story')
      const expected = CANVAS_BASE_SIZE * (FORMATS.story.h / FORMATS.story.w)
      expect(getState().getCanvasHeight()).toBeCloseTo(expected)
    })

    it('returns correct height for landscape', () => {
      getState().setFormat('landscape')
      const expected = CANVAS_BASE_SIZE * (FORMATS.landscape.h / FORMATS.landscape.w)
      expect(getState().getCanvasHeight()).toBeCloseTo(expected)
    })
  })

  describe('groupSelected / ungroupSelected', () => {
    it('groups selected elements', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      const ids = getState().elements.map((e) => e.id)
      getState().selectElements(ids)
      getState().groupSelected()
      const gid = getState().elements[0].groupId
      expect(gid).toBeDefined()
      expect(getState().elements[1].groupId).toBe(gid)
    })

    it('ungroups elements', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      const ids = getState().elements.map((e) => e.id)
      getState().selectElements(ids)
      getState().groupSelected()
      expect(getState().elements[0].groupId).toBeDefined()
      getState().ungroupSelected()
      expect(getState().elements[0].groupId).toBeUndefined()
      expect(getState().elements[1].groupId).toBeUndefined()
    })

    it('does nothing with fewer than 2 elements', () => {
      getState().addElement(sampleTextElement)
      getState().selectElements([getState().elements[0].id])
      getState().groupSelected()
      expect(getState().elements[0].groupId).toBeUndefined()
    })
  })

  describe('alignElements', () => {
    it('aligns left', () => {
      getState().addElement({ ...sampleTextElement, x: 50 })
      getState().addElement({ ...sampleShapeElement, x: 200 })
      const ids = getState().elements.map((e) => e.id)
      getState().selectElements(ids)
      getState().alignElements('left')
      expect(getState().elements[0].x).toBe(50)
      expect(getState().elements[1].x).toBe(50)
    })

    it('aligns right', () => {
      getState().addElement({ ...sampleTextElement, x: 50, width: 200 })
      getState().addElement({ ...sampleShapeElement, x: 100, width: 100 })
      const ids = getState().elements.map((e) => e.id)
      getState().selectElements(ids)
      getState().alignElements('right')
      const maxR = Math.max(50 + 200, 100 + 100)
      expect(getState().elements[0].x + getState().elements[0].width).toBe(maxR)
      expect(getState().elements[1].x + getState().elements[1].width).toBe(maxR)
    })
  })

  describe('distributeElements', () => {
    it('distributes horizontally', () => {
      getState().addElement({ ...sampleTextElement, x: 0, width: 50 })
      getState().addElement({ ...sampleShapeElement, x: 100, width: 50 })
      getState().addElement({ ...sampleTextElement, x: 200, width: 50 })
      const ids = getState().elements.map((e) => e.id)
      getState().selectElements(ids)
      getState().distributeElements('horizontal')
      // First stays at 0, last at 200, middle should be at 100
      expect(getState().elements[0].x).toBe(0)
      expect(getState().elements[2].x).toBe(200)
      expect(getState().elements[1].x).toBeCloseTo(100)
    })
  })

  describe('jumpToHistory', () => {
    it('jumps to specific history entry', () => {
      getState().addElement(sampleTextElement)
      getState().addElement(sampleShapeElement)
      // history[0] = empty state, history[1] = one element
      expect(getState().history.length).toBe(2)
      getState().jumpToHistory(0)
      expect(getState().elements).toHaveLength(0)
    })
  })

  describe('setZoom clamping', () => {
    it('clamps zoom to min 0.1', () => {
      getState().setZoom(0.05)
      expect(getState().zoom).toBe(0.1)
    })

    it('clamps zoom to max 5', () => {
      getState().setZoom(6)
      expect(getState().zoom).toBe(5)
    })

    it('stores 1.5 without clamping', () => {
      getState().setZoom(1.5)
      expect(getState().zoom).toBe(1.5)
    })

    it('rounds to 1 decimal place', () => {
      getState().setZoom(1.333)
      expect(getState().zoom).toBe(1.3)
    })
  })

  describe('editingId', () => {
    it('sets and clears editingId', () => {
      getState().setEditingId('test-id')
      expect(getState().editingId).toBe('test-id')
      getState().setEditingId(null)
      expect(getState().editingId).toBeNull()
    })
  })

  describe('grid', () => {
    it('toggles grid visibility', () => {
      expect(getState().showGrid).toBe(false)
      getState().setShowGrid(true)
      expect(getState().showGrid).toBe(true)
    })

    it('changes grid size', () => {
      getState().setGridSize(50)
      expect(getState().gridSize).toBe(50)
    })
  })

  describe('new v2.0 state fields', () => {
    it('has correct initial values for new fields', () => {
      const state = getState()
      expect(state.styleClipboard).toBeNull()
      expect(state.commandPaletteOpen).toBe(false)
      expect(state.cropModeId).toBeNull()
      expect(state.panOffset).toEqual({ x: 0, y: 0 })
    })

    it('setStyleClipboard stores and clears style', () => {
      getState().setStyleClipboard({ opacity: 0.5 } as Partial<CanvasElement>)
      expect(getState().styleClipboard).toEqual({ opacity: 0.5 })
      getState().setStyleClipboard(null)
      expect(getState().styleClipboard).toBeNull()
    })

    it('setCommandPaletteOpen toggles state', () => {
      getState().setCommandPaletteOpen(true)
      expect(getState().commandPaletteOpen).toBe(true)
      getState().setCommandPaletteOpen(false)
      expect(getState().commandPaletteOpen).toBe(false)
    })

    it('setCropModeId sets and clears', () => {
      getState().setCropModeId('element-123')
      expect(getState().cropModeId).toBe('element-123')
      getState().setCropModeId(null)
      expect(getState().cropModeId).toBeNull()
    })

    it('setPanOffset updates offset', () => {
      getState().setPanOffset({ x: 50, y: -30 })
      expect(getState().panOffset).toEqual({ x: 50, y: -30 })
    })
  })

  describe('customGuides', () => {
    it('starts with empty customGuides', () => {
      expect(getState().customGuides).toEqual([])
    })

    it('addCustomGuide adds a guide with nanoid id', () => {
      getState().addCustomGuide({ orientation: 'vertical', position: 250 })
      const guides = getState().customGuides
      expect(guides).toHaveLength(1)
      expect(guides[0].orientation).toBe('vertical')
      expect(guides[0].position).toBe(250)
      expect(guides[0].id).toBeDefined()
      expect(typeof guides[0].id).toBe('string')
    })

    it('addCustomGuide adds horizontal guide', () => {
      getState().addCustomGuide({ orientation: 'horizontal', position: 100 })
      const guides = getState().customGuides
      expect(guides[0].orientation).toBe('horizontal')
    })

    it('removeCustomGuide removes guide by id', () => {
      getState().addCustomGuide({ orientation: 'vertical', position: 250 })
      getState().addCustomGuide({ orientation: 'horizontal', position: 100 })
      expect(getState().customGuides).toHaveLength(2)
      const id = getState().customGuides[0].id
      getState().removeCustomGuide(id)
      expect(getState().customGuides).toHaveLength(1)
      expect(getState().customGuides[0].id).not.toBe(id)
    })

    it('customGuides not included in history', () => {
      getState().addCustomGuide({ orientation: 'vertical', position: 250 })
      getState().addElement(sampleTextElement)
      getState().undo()
      // customGuides should still exist after undo
      expect(getState().customGuides).toHaveLength(1)
    })
  })

  describe('applyDefaults v2.0 fields', () => {
    it('applies text defaults for old elements without richSpans', () => {
      getState().addElement({
        ...sampleTextElement,
      })
      const el = getState().elements[0]
      expect(el.type).toBe('text')
      if (el.type === 'text') {
        expect(el.richSpans).toEqual([])
        expect(el.textPath).toBeUndefined()
      }
    })

    it('preserves existing richSpans through applyDefaults', () => {
      const spans = [{ offset: 0, length: 3, bold: true }]
      getState().addElement({
        ...sampleTextElement,
        richSpans: spans,
      } as any)
      const el = getState().elements[0]
      if (el.type === 'text') {
        expect(el.richSpans).toEqual(spans)
      }
    })

    it('applies image defaults for old elements without blendMode', () => {
      getState().addElement({
        type: 'image',
        src: 'data:image/png;base64,abc',
        objectFit: 'cover',
        borderRadius: 0,
        x: 0, y: 0, width: 100, height: 100,
        rotation: 0, opacity: 1, locked: false, visible: true,
      })
      const el = getState().elements[0]
      if (el.type === 'image') {
        expect(el.blendMode).toBe('normal')
        expect(el.cropBox).toBeUndefined()
        expect(el.maskShape).toBeUndefined()
        expect(el.hasBgRemoved).toBe(false)
      }
    })
  })
})
