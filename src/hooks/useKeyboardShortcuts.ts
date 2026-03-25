import { useEffect } from 'react'
import { useEditorStore } from '@/store/useEditorStore'

export function useKeyboardShortcuts() {
  const store = useEditorStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isInput = (e.target as HTMLElement).tagName === 'INPUT' ||
        (e.target as HTMLElement).tagName === 'TEXTAREA' ||
        (e.target as HTMLElement).tagName === 'SELECT' ||
        (e.target as HTMLElement).contentEditable === 'true'

      // Undo
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        store.undo()
        return
      }

      // Redo
      if ((e.metaKey || e.ctrlKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault()
        store.redo()
        return
      }

      // Copy
      if ((e.metaKey || e.ctrlKey) && e.key === 'c' && !isInput) {
        e.preventDefault()
        store.copySelected()
        return
      }

      // Paste
      if ((e.metaKey || e.ctrlKey) && e.key === 'v' && !isInput) {
        e.preventDefault()
        store.pasteClipboard()
        return
      }

      // Select All
      if ((e.metaKey || e.ctrlKey) && e.key === 'a' && !isInput) {
        e.preventDefault()
        store.selectAll()
        return
      }

      // Group (Ctrl+G)
      if ((e.metaKey || e.ctrlKey) && e.key === 'g' && !e.shiftKey && !isInput) {
        e.preventDefault()
        store.groupSelected()
        return
      }

      // Ungroup (Ctrl+Shift+G)
      if ((e.metaKey || e.ctrlKey) && e.key === 'G' && e.shiftKey && !isInput) {
        e.preventDefault()
        store.ungroupSelected()
        return
      }

      // Zoom in (Ctrl+=)
      if ((e.metaKey || e.ctrlKey) && (e.key === '=' || e.key === '+')) {
        e.preventDefault()
        store.setZoom(store.zoom + 0.1)
        return
      }

      // Zoom out (Ctrl+-)
      if ((e.metaKey || e.ctrlKey) && e.key === '-') {
        e.preventDefault()
        store.setZoom(store.zoom - 0.1)
        return
      }

      // Zoom reset (Ctrl+0)
      if ((e.metaKey || e.ctrlKey) && e.key === '0') {
        e.preventDefault()
        store.setZoom(1)
        return
      }

      // Command Palette stub (Ctrl+K) — Phase 6 will implement
      if ((e.metaKey || e.ctrlKey) && e.key === 'k' && !e.altKey && !e.shiftKey) {
        e.preventDefault()
        return
      }

      if (isInput) return

      // Escape - deselect or exit editing
      if (e.key === 'Escape') {
        if (store.editingId) {
          store.setEditingId(null)
        } else {
          store.selectElement(null)
        }
        return
      }

      // Copy Style stub (Ctrl+Alt+C) — Phase 6 will implement
      if ((e.metaKey || e.ctrlKey) && e.altKey && e.key === 'c') {
        e.preventDefault()
        return
      }

      // Paste Style stub (Ctrl+Alt+V) — Phase 6 will implement
      if ((e.metaKey || e.ctrlKey) && e.altKey && e.key === 'v') {
        e.preventDefault()
        return
      }

      // Delete/Backspace - delete selected (guard against inline editing)
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (store.editingId) return
        e.preventDefault()
        if (store.selectedIds.length > 1) {
          store.deleteSelected()
        } else if (store.selectedId) {
          store.deleteElement(store.selectedId)
        }
        return
      }

      // Ctrl+D - duplicate
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault()
        if (store.selectedId) store.duplicateElement(store.selectedId)
        return
      }

      // Arrow keys - nudge element
      if (store.selectedId && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        const step = e.shiftKey ? 10 : 1
        if (store.selectedIds.length > 1) {
          switch (e.key) {
            case 'ArrowUp': store.groupMove(0, -step); break
            case 'ArrowDown': store.groupMove(0, step); break
            case 'ArrowLeft': store.groupMove(-step, 0); break
            case 'ArrowRight': store.groupMove(step, 0); break
          }
        } else {
          const el = store.elements.find(el => el.id === store.selectedId)
          if (!el) return
          switch (e.key) {
            case 'ArrowUp': store.updateElement(el.id, { y: el.y - step }); break
            case 'ArrowDown': store.updateElement(el.id, { y: el.y + step }); break
            case 'ArrowLeft': store.updateElement(el.id, { x: el.x - step }); break
            case 'ArrowRight': store.updateElement(el.id, { x: el.x + step }); break
          }
        }
        return
      }

      // Bracket keys - layer order
      if (e.key === ']' && store.selectedId) {
        store.moveElementUp(store.selectedId)
        return
      }
      if (e.key === '[' && store.selectedId) {
        store.moveElementDown(store.selectedId)
        return
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [store])
}
