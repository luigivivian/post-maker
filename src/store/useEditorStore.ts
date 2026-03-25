import { create } from 'zustand'
import { nanoid } from 'nanoid'
import type { CanvasElement, CanvasElementWithoutId, Background, FormatKey, HistoryEntry, Group, AlignDirection, DistributeAxis, Slide, CustomGuide, RichSpan } from '@/types/editor'
import { GRADIENTS, MAX_HISTORY, CANVAS_BASE_SIZE, FORMATS } from '@/constants/editor'

interface EditorState {
  format: FormatKey
  background: Background
  elements: CanvasElement[]
  selectedId: string | null
  selectedIds: string[]
  clipboard: CanvasElement[]
  history: HistoryEntry[]
  historyIndex: number
  zoom: number
  // Grouping
  groups: Record<string, Group>
  // Inline editing
  editingId: string | null
  // Grid
  showGrid: boolean
  gridSize: number
  // Slides (carousel)
  slides: Slide[]
  activeSlideIndex: number
  // Style clipboard (UX-03)
  styleClipboard: Partial<CanvasElement> | null
  // Command palette (UX-01)
  commandPaletteOpen: boolean
  // Crop mode (IMG-01)
  cropModeId: string | null
  // Canvas pan (CANVAS-02/03) — UI state, NOT included in HistoryEntry
  panOffset: { x: number; y: number }
  // Custom guides (CANVAS-02) — UI state, NOT included in HistoryEntry
  customGuides: CustomGuide[]
}

interface EditorActions {
  addElement: (element: CanvasElementWithoutId) => void
  updateElement: (id: string, updates: Partial<CanvasElement>) => void
  deleteElement: (id: string) => void
  duplicateElement: (id: string) => void
  moveElementUp: (id: string) => void
  moveElementDown: (id: string) => void
  selectElement: (id: string | null) => void
  selectElements: (ids: string[]) => void
  toggleSelectElement: (id: string) => void
  copySelected: () => void
  pasteClipboard: () => void
  deleteSelected: () => void
  selectAll: () => void
  groupMove: (dx: number, dy: number) => void
  applyBrandToAll: (primaryColor: string, secondaryColor: string, font: string) => void
  setBackground: (bg: Background) => void
  setFormat: (format: FormatKey) => void
  undo: () => void
  redo: () => void
  setZoom: (zoom: number) => void
  getCanvasHeight: () => number
  loadTemplate: (background: Background, elements: CanvasElementWithoutId[]) => void
  clearCanvas: () => void
  // Grouping
  groupSelected: () => void
  ungroupSelected: () => void
  // Inline editing
  setEditingId: (id: string | null) => void
  // Grid
  setShowGrid: (show: boolean) => void
  setGridSize: (size: number) => void
  // Alignment
  alignElements: (direction: AlignDirection) => void
  distributeElements: (axis: DistributeAxis) => void
  // Batch operations
  batchUpdateElements: (ids: string[], updates: Partial<CanvasElement>) => void
  duplicateSelected: () => void
  lockSelected: () => void
  // History
  jumpToHistory: (index: number) => void
  // Slides (carousel)
  initSlides: () => void
  addSlide: () => void
  duplicateSlide: (index: number) => void
  deleteSlide: (index: number) => void
  setActiveSlide: (index: number) => void
  reorderSlides: (fromIndex: number, toIndex: number) => void
  getSlides: () => Slide[]
  setStyleClipboard: (style: Partial<CanvasElement> | null) => void
  setCommandPaletteOpen: (open: boolean) => void
  setCropModeId: (id: string | null) => void
  setPanOffset: (offset: { x: number; y: number }) => void
  addCustomGuide: (guide: Omit<CustomGuide, 'id'>) => void
  removeCustomGuide: (id: string) => void
  updateRichSpans: (id: string, spans: RichSpan[]) => void
}

const initialState: EditorState = {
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
}

// Fill in default values for new fields to maintain backward compat with old templates
function applyDefaults(el: Record<string, unknown>): Record<string, unknown> {
  if (el.type === 'text') {
    return {
      textEffect: 'none', textGradient: ['#667eea', '#764ba2'], textBackground: '',
      richSpans: [],
      textPath: undefined,
      ...el,
    }
  }
  if (el.type === 'shape') {
    return {
      fillType: 'solid', gradientColors: ['#667eea', '#764ba2'], cornerRadius: 0,
      ...el,
    }
  }
  if (el.type === 'sticker') {
    return {
      stickerType: 'emoji', svgContent: undefined,
      ...el,
    }
  }
  if (el.type === 'image') {
    return {
      filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0 },
      blendMode: 'normal',
      cropBox: undefined,
      maskShape: undefined,
      hasBgRemoved: false,
      ...el,
    }
  }
  return el
}

export const useEditorStore = create<EditorState & EditorActions>((set, get) => {
  const pushHistory = (label?: string) => {
    const { background, elements, history, historyIndex } = get()
    const entry: HistoryEntry = {
      background: JSON.parse(JSON.stringify(background)),
      elements: JSON.parse(JSON.stringify(elements)),
      label,
      timestamp: Date.now(),
    }
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(entry)
    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift()
    }
    set({ history: newHistory, historyIndex: newHistory.length - 1 })
  }

  return {
    ...initialState,

    addElement: (element) => {
      pushHistory('Adicionou elemento')
      const newEl = { ...applyDefaults(element as Record<string, unknown>), id: nanoid() } as CanvasElement
      set((s) => ({
        elements: [...s.elements, newEl],
        selectedId: newEl.id,
        selectedIds: [newEl.id],
      }))
    },

    updateElement: (id, updates) => {
      set((s) => ({
        elements: s.elements.map((el) =>
          el.id === id ? ({ ...el, ...updates } as CanvasElement) : el
        ),
      }))
    },

    deleteElement: (id) => {
      pushHistory('Deletou elemento')
      set((s) => ({
        elements: s.elements.filter((el) => el.id !== id),
        selectedId: s.selectedId === id ? null : s.selectedId,
        selectedIds: s.selectedIds.filter((sid) => sid !== id),
      }))
    },

    duplicateElement: (id) => {
      pushHistory('Duplicou elemento')
      const el = get().elements.find((e) => e.id === id)
      if (!el) return
      const newEl = { ...el, id: nanoid(), x: el.x + 20, y: el.y + 20, groupId: undefined } as CanvasElement
      set((s) => ({
        elements: [...s.elements, newEl],
        selectedId: newEl.id,
        selectedIds: [newEl.id],
      }))
    },

    moveElementUp: (id) => {
      const { elements } = get()
      const idx = elements.findIndex((e) => e.id === id)
      if (idx < elements.length - 1) {
        const els = [...elements]
        ;[els[idx], els[idx + 1]] = [els[idx + 1], els[idx]]
        set({ elements: els })
      }
    },

    moveElementDown: (id) => {
      const { elements } = get()
      const idx = elements.findIndex((e) => e.id === id)
      if (idx > 0) {
        const els = [...elements]
        ;[els[idx], els[idx - 1]] = [els[idx - 1], els[idx]]
        set({ elements: els })
      }
    },

    selectElement: (id) => set({
      selectedId: id,
      selectedIds: id ? [id] : [],
      editingId: id ? get().editingId : null,
    }),

    selectElements: (ids) => set({
      selectedIds: ids,
      selectedId: ids.length > 0 ? ids[ids.length - 1] : null,
    }),

    toggleSelectElement: (id) => {
      const { selectedIds } = get()
      const isSelected = selectedIds.includes(id)
      const newIds = isSelected
        ? selectedIds.filter((sid) => sid !== id)
        : [...selectedIds, id]
      set({
        selectedIds: newIds,
        selectedId: newIds.length > 0 ? newIds[newIds.length - 1] : null,
      })
    },

    copySelected: () => {
      const { elements, selectedIds } = get()
      const copied = elements.filter((el) => selectedIds.includes(el.id))
      if (copied.length === 0) return
      set({ clipboard: JSON.parse(JSON.stringify(copied)) })
    },

    pasteClipboard: () => {
      const { clipboard } = get()
      if (clipboard.length === 0) return
      pushHistory('Colou elementos')
      const newEls = clipboard.map((el) => ({
        ...el,
        id: nanoid(),
        x: el.x + 20,
        y: el.y + 20,
      })) as CanvasElement[]
      const newIds = newEls.map((e) => e.id)
      set((s) => ({
        elements: [...s.elements, ...newEls],
        selectedIds: newIds,
        selectedId: newIds[newIds.length - 1],
      }))
    },

    deleteSelected: () => {
      const { selectedIds } = get()
      if (selectedIds.length === 0) return
      pushHistory('Deletou elementos')
      set((s) => ({
        elements: s.elements.filter((el) => !s.selectedIds.includes(el.id)),
        selectedId: null,
        selectedIds: [],
      }))
    },

    selectAll: () => {
      const { elements } = get()
      const ids = elements.map((e) => e.id)
      set({
        selectedIds: ids,
        selectedId: ids.length > 0 ? ids[ids.length - 1] : null,
      })
    },

    groupMove: (dx, dy) => {
      const { selectedIds } = get()
      set((s) => ({
        elements: s.elements.map((el) =>
          selectedIds.includes(el.id)
            ? { ...el, x: el.x + dx, y: el.y + dy }
            : el
        ),
      }))
    },

    applyBrandToAll: (primaryColor, secondaryColor, font) => {
      pushHistory('Aplicou marca')
      set((s) => ({
        elements: s.elements.map((el) => {
          if (el.type === 'text') {
            return { ...el, color: primaryColor, fontFamily: font } as CanvasElement
          }
          if (el.type === 'shape') {
            return { ...el, color: secondaryColor } as CanvasElement
          }
          return el
        }),
      }))
    },

    setBackground: (bg) => {
      pushHistory('Alterou fundo')
      set({ background: bg })
    },

    setFormat: (format) => set({ format }),

    undo: () => {
      const { history, historyIndex, background, elements } = get()
      if (historyIndex < 0) return

      const entry = history[historyIndex]
      const currentEntry: HistoryEntry = {
        background: JSON.parse(JSON.stringify(background)),
        elements: JSON.parse(JSON.stringify(elements)),
        timestamp: Date.now(),
      }
      const newHistory = [...history]
      if (historyIndex === history.length - 1) {
        newHistory.push(currentEntry)
      }

      set({
        background: JSON.parse(JSON.stringify(entry.background)),
        elements: JSON.parse(JSON.stringify(entry.elements)),
        historyIndex: historyIndex - 1,
        history: newHistory,
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    redo: () => {
      const { history, historyIndex } = get()
      if (historyIndex >= history.length - 1) return

      const nextIndex = historyIndex + 2 < history.length ? historyIndex + 2 : historyIndex + 1
      const entry = history[nextIndex]
      if (!entry) return

      set({
        background: JSON.parse(JSON.stringify(entry.background)),
        elements: JSON.parse(JSON.stringify(entry.elements)),
        historyIndex: nextIndex,
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    setZoom: (zoom) => set({ zoom: Math.round(Math.min(5, Math.max(0.1, zoom)) * 10) / 10 }),

    getCanvasHeight: () => {
      const { format } = get()
      const fmt = FORMATS[format]
      return CANVAS_BASE_SIZE * (fmt.h / fmt.w)
    },

    loadTemplate: (background, elements) => {
      pushHistory('Carregou template')
      const newElements = elements.map((el) => ({
        ...applyDefaults(el as Record<string, unknown>),
        id: nanoid(),
      })) as CanvasElement[]
      set({
        background,
        elements: newElements,
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    clearCanvas: () => {
      pushHistory('Limpou canvas')
      set({
        elements: [],
        selectedId: null,
        selectedIds: [],
        background: { type: 'gradient', value: GRADIENTS[0] },
        editingId: null,
      })
    },

    // --- Grouping ---
    groupSelected: () => {
      const { selectedIds } = get()
      if (selectedIds.length < 2) return
      pushHistory('Agrupou elementos')
      const groupId = nanoid()
      set((s) => ({
        groups: { ...s.groups, [groupId]: { id: groupId } },
        elements: s.elements.map((el) =>
          selectedIds.includes(el.id) ? { ...el, groupId } as CanvasElement : el
        ),
      }))
    },

    ungroupSelected: () => {
      const { elements, selectedIds } = get()
      const selectedEl = elements.find((e) => selectedIds.includes(e.id))
      if (!selectedEl?.groupId) return
      const gid = selectedEl.groupId
      pushHistory('Desagrupou elementos')
      set((s) => ({
        elements: s.elements.map((el) =>
          el.groupId === gid ? { ...el, groupId: undefined } as CanvasElement : el
        ),
        groups: Object.fromEntries(
          Object.entries(s.groups).filter(([k]) => k !== gid)
        ),
      }))
    },

    // --- Inline editing ---
    setEditingId: (id) => set({ editingId: id }),

    // --- Grid ---
    setShowGrid: (show) => set({ showGrid: show }),
    setGridSize: (size) => set({ gridSize: size }),

    // --- Alignment ---
    alignElements: (direction) => {
      const { selectedIds, elements } = get()
      if (selectedIds.length < 2) return
      pushHistory('Alinhou elementos')
      const selected = elements.filter((e) => selectedIds.includes(e.id))

      set((s) => ({
        elements: s.elements.map((el) => {
          if (!selectedIds.includes(el.id)) return el
          switch (direction) {
            case 'left': {
              const minX = Math.min(...selected.map((e) => e.x))
              return { ...el, x: minX } as CanvasElement
            }
            case 'centerH': {
              const minX = Math.min(...selected.map((e) => e.x))
              const maxR = Math.max(...selected.map((e) => e.x + e.width))
              const center = (minX + maxR) / 2
              return { ...el, x: center - el.width / 2 } as CanvasElement
            }
            case 'right': {
              const maxR = Math.max(...selected.map((e) => e.x + e.width))
              return { ...el, x: maxR - el.width } as CanvasElement
            }
            case 'top': {
              const minY = Math.min(...selected.map((e) => e.y))
              return { ...el, y: minY } as CanvasElement
            }
            case 'centerV': {
              const minY = Math.min(...selected.map((e) => e.y))
              const maxB = Math.max(...selected.map((e) => e.y + e.height))
              const center = (minY + maxB) / 2
              return { ...el, y: center - el.height / 2 } as CanvasElement
            }
            case 'bottom': {
              const maxB = Math.max(...selected.map((e) => e.y + e.height))
              return { ...el, y: maxB - el.height } as CanvasElement
            }
            default: return el
          }
        }),
      }))
    },

    distributeElements: (axis) => {
      const { selectedIds, elements } = get()
      if (selectedIds.length < 3) return
      pushHistory('Distribuiu elementos')
      const selected = elements.filter((e) => selectedIds.includes(e.id))

      if (axis === 'horizontal') {
        const sorted = [...selected].sort((a, b) => a.x - b.x)
        const minX = sorted[0].x
        const maxRight = sorted[sorted.length - 1].x + sorted[sorted.length - 1].width
        const totalWidth = sorted.reduce((s, e) => s + e.width, 0)
        const gap = (maxRight - minX - totalWidth) / (sorted.length - 1)
        let currentX = minX
        const positions: Record<string, number> = {}
        for (const el of sorted) {
          positions[el.id] = currentX
          currentX += el.width + gap
        }
        set((s) => ({
          elements: s.elements.map((el) =>
            positions[el.id] !== undefined ? { ...el, x: positions[el.id] } as CanvasElement : el
          ),
        }))
      } else {
        const sorted = [...selected].sort((a, b) => a.y - b.y)
        const minY = sorted[0].y
        const maxBottom = sorted[sorted.length - 1].y + sorted[sorted.length - 1].height
        const totalHeight = sorted.reduce((s, e) => s + e.height, 0)
        const gap = (maxBottom - minY - totalHeight) / (sorted.length - 1)
        let currentY = minY
        const positions: Record<string, number> = {}
        for (const el of sorted) {
          positions[el.id] = currentY
          currentY += el.height + gap
        }
        set((s) => ({
          elements: s.elements.map((el) =>
            positions[el.id] !== undefined ? { ...el, y: positions[el.id] } as CanvasElement : el
          ),
        }))
      }
    },

    // --- Batch operations ---
    batchUpdateElements: (ids, updates) => {
      const state = get()
      pushHistory('Editou em lote')
      set({
        elements: state.elements.map(el =>
          ids.includes(el.id) ? { ...el, ...updates } as CanvasElement : el
        ),
      })
    },

    duplicateSelected: () => {
      const state = get()
      const selected = state.elements.filter(el => state.selectedIds.includes(el.id))
      if (selected.length === 0) return
      pushHistory('Duplicou grupo')
      const newEls = selected.map(el => ({
        ...JSON.parse(JSON.stringify(el)),
        id: nanoid(),
        x: el.x + 20,
        y: el.y + 20,
      })) as CanvasElement[]
      set({
        elements: [...state.elements, ...newEls],
        selectedIds: newEls.map(el => el.id),
        selectedId: newEls[0].id,
      })
    },

    lockSelected: () => {
      const state = get()
      const selected = state.elements.filter(el => state.selectedIds.includes(el.id))
      const allLocked = selected.every(el => el.locked)
      pushHistory(allLocked ? 'Desbloqueou grupo' : 'Bloqueou grupo')
      set({
        elements: state.elements.map(el =>
          state.selectedIds.includes(el.id) ? { ...el, locked: !allLocked } as CanvasElement : el
        ),
      })
    },

    // --- History jump ---
    jumpToHistory: (index) => {
      const { history } = get()
      if (index < 0 || index >= history.length) return
      const entry = history[index]
      set({
        background: JSON.parse(JSON.stringify(entry.background)),
        elements: JSON.parse(JSON.stringify(entry.elements)),
        historyIndex: index,
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    // --- Slides (carousel) ---

    /** Save current background/elements into the active slide */
    _syncCurrentToSlides: () => {
      const { slides, activeSlideIndex, background, elements } = get()
      if (slides.length === 0) return
      const updated = [...slides]
      updated[activeSlideIndex] = {
        ...updated[activeSlideIndex],
        background: JSON.parse(JSON.stringify(background)),
        elements: JSON.parse(JSON.stringify(elements)),
      }
      set({ slides: updated })
    },

    initSlides: () => {
      const { slides, background, elements } = get()
      if (slides.length > 0) return // already initialized
      const slide: Slide = {
        id: nanoid(),
        background: JSON.parse(JSON.stringify(background)),
        elements: JSON.parse(JSON.stringify(elements)),
      }
      set({ slides: [slide], activeSlideIndex: 0 })
    },

    addSlide: () => {
      // Sync current work first
      const state = get() as EditorState & EditorActions & { _syncCurrentToSlides: () => void }
      state._syncCurrentToSlides()

      const newSlide: Slide = {
        id: nanoid(),
        background: { type: 'gradient', value: GRADIENTS[0] },
        elements: [],
      }
      const slides = [...get().slides, newSlide]
      const newIndex = slides.length - 1
      set({
        slides,
        activeSlideIndex: newIndex,
        background: JSON.parse(JSON.stringify(newSlide.background)),
        elements: [],
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    duplicateSlide: (index) => {
      const state = get() as EditorState & EditorActions & { _syncCurrentToSlides: () => void }
      state._syncCurrentToSlides()

      const { slides } = get()
      if (index < 0 || index >= slides.length) return
      const source = slides[index]
      const copy: Slide = {
        id: nanoid(),
        background: JSON.parse(JSON.stringify(source.background)),
        elements: JSON.parse(JSON.stringify(source.elements)).map((el: CanvasElement) => ({
          ...el,
          id: nanoid(),
        })),
      }
      const newSlides = [...slides]
      newSlides.splice(index + 1, 0, copy)
      const newIndex = index + 1
      set({
        slides: newSlides,
        activeSlideIndex: newIndex,
        background: JSON.parse(JSON.stringify(copy.background)),
        elements: JSON.parse(JSON.stringify(copy.elements)),
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    deleteSlide: (index) => {
      const { slides } = get()
      if (slides.length <= 1) return // can't delete last slide
      const newSlides = slides.filter((_, i) => i !== index)
      let newIndex = get().activeSlideIndex
      if (newIndex >= newSlides.length) newIndex = newSlides.length - 1
      if (index < newIndex) newIndex--
      if (index === get().activeSlideIndex) {
        // Switching to another slide
        const target = newSlides[newIndex]
        set({
          slides: newSlides,
          activeSlideIndex: newIndex,
          background: JSON.parse(JSON.stringify(target.background)),
          elements: JSON.parse(JSON.stringify(target.elements)),
          selectedId: null,
          selectedIds: [],
          editingId: null,
        })
      } else {
        set({ slides: newSlides, activeSlideIndex: newIndex })
      }
    },

    setActiveSlide: (index) => {
      const state = get() as EditorState & EditorActions & { _syncCurrentToSlides: () => void }
      if (index === state.activeSlideIndex) return
      state._syncCurrentToSlides()

      const { slides } = get()
      if (index < 0 || index >= slides.length) return
      const target = slides[index]
      set({
        activeSlideIndex: index,
        background: JSON.parse(JSON.stringify(target.background)),
        elements: JSON.parse(JSON.stringify(target.elements)),
        selectedId: null,
        selectedIds: [],
        editingId: null,
      })
    },

    reorderSlides: (fromIndex, toIndex) => {
      const state = get() as EditorState & EditorActions & { _syncCurrentToSlides: () => void }
      state._syncCurrentToSlides()

      const { slides, activeSlideIndex } = get()
      if (fromIndex < 0 || fromIndex >= slides.length || toIndex < 0 || toIndex >= slides.length) return
      const newSlides = [...slides]
      const [moved] = newSlides.splice(fromIndex, 1)
      newSlides.splice(toIndex, 0, moved)

      // Track active slide's new position
      let newActiveIndex = activeSlideIndex
      if (activeSlideIndex === fromIndex) {
        newActiveIndex = toIndex
      } else if (fromIndex < activeSlideIndex && toIndex >= activeSlideIndex) {
        newActiveIndex--
      } else if (fromIndex > activeSlideIndex && toIndex <= activeSlideIndex) {
        newActiveIndex++
      }
      set({ slides: newSlides, activeSlideIndex: newActiveIndex })
    },

    getSlides: () => {
      const state = get() as EditorState & EditorActions & { _syncCurrentToSlides: () => void }
      state._syncCurrentToSlides()
      return get().slides
    },

    setStyleClipboard: (style) => set({ styleClipboard: style }),
    setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
    setCropModeId: (id) => set({ cropModeId: id }),
    setPanOffset: (offset) => set({ panOffset: offset }),
    addCustomGuide: (guide) => set(s => ({
      customGuides: [...s.customGuides, { ...guide, id: nanoid() }]
    })),
    removeCustomGuide: (id) => set(s => ({
      customGuides: s.customGuides.filter(g => g.id !== id)
    })),

    updateRichSpans: (id, spans) => {
      const state = get()
      const idx = state.elements.findIndex((e) => e.id === id)
      if (idx === -1) return
      const el = state.elements[idx]
      if (el.type !== 'text') return
      pushHistory('Formatou texto')
      const newElements = [...state.elements]
      newElements[idx] = { ...el, richSpans: spans }
      set({ elements: newElements })
    },
  }
})
