import { Eye, EyeOff, Lock, Unlock, Trash2, ChevronUp, ChevronDown, Copy, Layers } from 'lucide-react'
import { useEditorStore } from '@/store/useEditorStore'
import { IconButton } from '@/components/ui'

const TYPE_ICONS: Record<string, string> = {
  text: 'T',
  shape: '◆',
  image: '🖼',
  sticker: '',
}

export function LayersPanel() {
  const { elements, selectedId, selectElement, updateElement, deleteElement, moveElementUp, moveElementDown, duplicateElement } = useEditorStore()

  const reversed = [...elements].reverse()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {reversed.map((el) => {
        const isSelected = selectedId === el.id
        const displayName = el.type === 'text'
          ? (el.text || 'Texto').slice(0, 20)
          : el.type === 'sticker'
          ? el.emoji
          : el.type === 'shape'
          ? el.shape
          : 'Imagem'

        return (
          <div
            key={el.id}
            className={isSelected ? '' : 'panel-item'}
            onClick={() => selectElement(el.id)}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid',
              borderColor: isSelected ? 'var(--accent)' : 'var(--border-primary)',
              background: isSelected ? 'var(--accent-bg)' : 'var(--bg-secondary)',
              boxShadow: isSelected ? 'inset 3px 0 0 var(--accent)' : 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              color: el.visible ? 'var(--text-secondary)' : 'var(--text-tertiary)',
              opacity: el.visible ? 1 : 0.5,
              transition: 'all var(--transition-fast)',
            }}
          >
            <span style={{ fontSize: 14, width: 20, textAlign: 'center', flexShrink: 0 }}>
              {el.type === 'sticker' ? el.emoji : TYPE_ICONS[el.type]}
            </span>
            <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {displayName}
            </span>

            {isSelected && (
              <div style={{ display: 'flex', gap: 2 }}>
                <IconButton
                  size="sm"
                  icon={el.visible ? <Eye size={11} /> : <EyeOff size={11} />}
                  onClick={() => updateElement(el.id, { visible: !el.visible })}
                />
                <IconButton
                  size="sm"
                  icon={el.locked ? <Lock size={11} /> : <Unlock size={11} />}
                  onClick={() => updateElement(el.id, { locked: !el.locked })}
                />
                <IconButton size="sm" icon={<ChevronUp size={11} />} onClick={() => moveElementUp(el.id)} />
                <IconButton size="sm" icon={<ChevronDown size={11} />} onClick={() => moveElementDown(el.id)} />
                <IconButton size="sm" icon={<Copy size={11} />} onClick={() => duplicateElement(el.id)} />
                <IconButton size="sm" icon={<Trash2 size={11} />} danger onClick={() => deleteElement(el.id)} />
              </div>
            )}
          </div>
        )
      })}

      {elements.length === 0 && (
        <div style={{
          fontSize: 12, color: 'var(--text-tertiary)', textAlign: 'center',
          padding: '32px 16px', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 8,
        }}>
          <Layers size={24} style={{ opacity: 0.25 }} />
          <span>Nenhum elemento ainda</span>
          <span style={{ fontSize: 10, opacity: 0.6 }}>Adicione textos, formas ou imagens</span>
        </div>
      )}
    </div>
  )
}
