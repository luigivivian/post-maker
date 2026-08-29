import { useEditorStore } from '@/store/useEditorStore'

interface HistoryPanelProps {
  onClose: () => void
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp
  const seconds = Math.floor(diff / 1000)
  if (seconds < 60) return 'agora'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}min atras`
  const hours = Math.floor(minutes / 60)
  return `${hours}h atras`
}

export function HistoryPanel({ onClose }: HistoryPanelProps) {
  const history = useEditorStore((s) => s.history)
  const historyIndex = useEditorStore((s) => s.historyIndex)
  const jumpToHistory = useEditorStore((s) => s.jumpToHistory)

  if (history.length === 0) {
    return (
      <div
        style={{
          position: 'absolute', top: '100%', right: 0, marginTop: 4,
          width: 220, padding: '20px 16px',
          background: 'rgba(30,30,40,0.97)', border: '1px solid var(--border-primary)',
          borderRadius: 10, backdropFilter: 'blur(12px)', zIndex: 9999,
          textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        Nenhum historico disponivel
      </div>
    )
  }

  return (
    <div
      style={{
        position: 'absolute', top: '100%', right: 0, marginTop: 4,
        width: 240, maxHeight: 300, overflow: 'auto',
        background: 'rgba(30,30,40,0.97)', border: '1px solid var(--border-primary)',
        borderRadius: 10, backdropFilter: 'blur(12px)',
        padding: '4px 0', zIndex: 9999,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div style={{ padding: '6px 12px', fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Historico ({history.length})
      </div>
      {[...history].reverse().map((entry, reversedIdx) => {
        const idx = history.length - 1 - reversedIdx
        const isCurrent = idx === historyIndex
        return (
          <button
            key={idx}
            onClick={() => { jumpToHistory(idx); onClose() }}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '8px 12px', border: 'none',
              background: isCurrent ? 'var(--accent-bg)' : 'transparent',
              color: isCurrent ? 'var(--accent)' : 'var(--text-secondary)',
              fontSize: 12, cursor: 'pointer', textAlign: 'left',
              borderLeft: isCurrent ? '2px solid var(--accent)' : '2px solid transparent',
            }}
            onMouseEnter={(e) => {
              if (!isCurrent) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'
            }}
            onMouseLeave={(e) => {
              if (!isCurrent) (e.currentTarget as HTMLElement).style.background = 'transparent'
            }}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 150 }}>
              {entry.label || `Estado ${idx + 1}`}
            </span>
            <span style={{ fontSize: 10, opacity: 0.5, flexShrink: 0, marginLeft: 8 }}>
              {entry.timestamp ? timeAgo(entry.timestamp) : ''}
            </span>
          </button>
        )
      })}
    </div>
  )
}
