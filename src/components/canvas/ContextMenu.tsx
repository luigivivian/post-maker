import { useEffect, useRef } from 'react'
import { useEditorStore } from '@/store/useEditorStore'

interface ContextMenuProps {
  x: number
  y: number
  elementId: string | null
  onClose: () => void
}

interface MenuItem {
  label: string
  shortcut?: string
  action: () => void
  disabled?: boolean
  danger?: boolean
  separator?: false
}

interface Separator {
  separator: true
}

type MenuEntry = MenuItem | Separator

export function ContextMenu({ x, y, elementId, onClose }: ContextMenuProps) {
  const store = useEditorStore()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    setTimeout(() => {
      window.addEventListener('mousedown', handler)
      window.addEventListener('keydown', keyHandler)
    }, 0)
    return () => {
      window.removeEventListener('mousedown', handler)
      window.removeEventListener('keydown', keyHandler)
    }
  }, [onClose])

  const hasClipboard = store.clipboard.length > 0
  const multiSelected = store.selectedIds.length > 1

  const items: MenuEntry[] = elementId ? [
    {
      label: multiSelected ? `Copiar ${store.selectedIds.length} elementos` : 'Copiar',
      shortcut: 'Ctrl+C',
      action: () => { store.copySelected(); onClose() },
    },
    {
      label: 'Colar',
      shortcut: 'Ctrl+V',
      action: () => { store.pasteClipboard(); onClose() },
      disabled: !hasClipboard,
    },
    {
      label: 'Duplicar',
      shortcut: 'Ctrl+D',
      action: () => { store.duplicateElement(elementId); onClose() },
    },
    { separator: true },
    {
      label: 'Trazer para Frente',
      shortcut: ']',
      action: () => { store.moveElementUp(elementId); onClose() },
    },
    {
      label: 'Enviar para Trás',
      shortcut: '[',
      action: () => { store.moveElementDown(elementId); onClose() },
    },
    { separator: true },
    ...(multiSelected ? [{
      label: 'Agrupar',
      shortcut: 'Ctrl+G',
      action: () => { store.groupSelected(); onClose() },
    }] : []),
    ...(() => {
      const el = store.elements.find((e) => e.id === elementId)
      if (el?.groupId) {
        return [{
          label: 'Desagrupar',
          shortcut: 'Ctrl+Shift+G',
          action: () => { store.ungroupSelected(); onClose() },
        }]
      }
      return []
    })(),
    ...((multiSelected || store.elements.find((e) => e.id === elementId)?.groupId) ? [{ separator: true as const }] : []),
    {
      label: multiSelected ? `Deletar ${store.selectedIds.length} elementos` : 'Deletar',
      shortcut: 'Del',
      action: () => {
        if (multiSelected) store.deleteSelected()
        else store.deleteElement(elementId)
        onClose()
      },
      danger: true,
    },
  ] : [
    {
      label: 'Colar',
      shortcut: 'Ctrl+V',
      action: () => { store.pasteClipboard(); onClose() },
      disabled: !hasClipboard,
    },
    { separator: true },
    {
      label: 'Selecionar Tudo',
      shortcut: 'Ctrl+A',
      action: () => { store.selectAll(); onClose() },
    },
  ]

  const menuW = 220
  const estimatedMenuH = items.length * 36 + 16
  const clampedX = Math.min(x, window.innerWidth - menuW - 8)
  const clampedY = Math.min(y, window.innerHeight - estimatedMenuH - 8)

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        left: clampedX,
        top: clampedY,
        zIndex: 99999,
        background: 'rgba(30,30,40,0.97)',
        border: '1px solid var(--border-primary)',
        borderRadius: 10,
        boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
        padding: '4px 0',
        minWidth: menuW,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, i) => {
        if ('separator' in item && item.separator) {
          return (
            <div
              key={i}
              style={{ height: 1, background: 'var(--border-primary)', margin: '4px 0' }}
            />
          )
        }
        const mi = item as MenuItem
        return (
          <button
            key={i}
            onClick={mi.disabled ? undefined : mi.action}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 14px',
              border: 'none',
              background: 'transparent',
              color: mi.danger ? '#ff453a' : mi.disabled ? 'var(--text-tertiary)' : 'var(--text-primary)',
              fontSize: 13,
              cursor: mi.disabled ? 'default' : 'pointer',
              opacity: mi.disabled ? 0.45 : 1,
              textAlign: 'left',
              gap: 8,
            }}
            onMouseEnter={(e) => {
              if (!mi.disabled) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'transparent'
            }}
          >
            <span>{mi.label}</span>
            {mi.shortcut && (
              <span style={{ fontSize: 11, opacity: 0.35, fontFamily: 'monospace', flexShrink: 0 }}>
                {mi.shortcut}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
