import { useEffect, useRef, useState, useCallback } from 'react'
import { useEditorStore } from '@/store/useEditorStore'
import { Plus, Copy, Trash2, ChevronLeft, ChevronRight, GripHorizontal } from 'lucide-react'
import type { Background, GradientPreset, PatternPreset } from '@/types/editor'

interface ContextMenuState {
  x: number
  y: number
  index: number
}

function getSlideBackground(bg: Background): string {
  if (bg.type === 'gradient') {
    const g = bg.value as GradientPreset
    return `linear-gradient(${g.angle || 135}deg, ${g.colors[0]}, ${g.colors[1]})`
  }
  if (bg.type === 'solid') return bg.value as string
  if (bg.type === 'pattern') return (bg.value as PatternPreset).bgColor
  if (bg.type === 'image') return `url(${bg.value as string}) center/cover`
  return '#1a1a2e'
}

export function SlideBar() {
  const {
    slides,
    activeSlideIndex,
    initSlides,
    addSlide,
    duplicateSlide,
    deleteSlide,
    setActiveSlide,
    reorderSlides,
  } = useEditorStore()

  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // Auto-init slides on mount
  useEffect(() => {
    if (slides.length === 0) {
      initSlides()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Close context menu on outside click or Escape
  useEffect(() => {
    if (!contextMenu) return

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-slide-context-menu]')) {
        setContextMenu(null)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContextMenu(null)
    }

    setTimeout(() => {
      window.addEventListener('mousedown', handleMouseDown)
      window.addEventListener('keydown', handleKeyDown)
    }, 0)

    return () => {
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [contextMenu])

  // Scroll active slide into view
  useEffect(() => {
    if (!scrollRef.current) return
    const activeThumb = scrollRef.current.querySelector(`[data-slide-index="${activeSlideIndex}"]`)
    if (activeThumb) {
      activeThumb.scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
    }
  }, [activeSlideIndex])

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && activeSlideIndex > 0) {
        e.preventDefault()
        setActiveSlide(activeSlideIndex - 1)
      } else if (e.key === 'ArrowRight' && activeSlideIndex < slides.length - 1) {
        e.preventDefault()
        setActiveSlide(activeSlideIndex + 1)
      }
    },
    [activeSlideIndex, slides.length, setActiveSlide],
  )

  const handleContextMenu = (e: React.MouseEvent, index: number) => {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY, index })
  }

  // Drag handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(index))
    // Make drag image semi-transparent
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '0.5'
    }
  }

  const handleDragEnd = (e: React.DragEvent) => {
    if (e.currentTarget instanceof HTMLElement) {
      e.currentTarget.style.opacity = '1'
    }
    setDragIndex(null)
    setDragOverIndex(null)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragIndex !== null && index !== dragIndex) {
      setDragOverIndex(index)
    }
  }

  const handleDrop = (e: React.DragEvent, toIndex: number) => {
    e.preventDefault()
    if (dragIndex !== null && dragIndex !== toIndex) {
      reorderSlides(dragIndex, toIndex)
    }
    setDragIndex(null)
    setDragOverIndex(null)
  }

  const contextMenuItems = contextMenu
    ? [
        {
          label: 'Duplicar slide',
          icon: <Copy size={13} />,
          action: () => {
            duplicateSlide(contextMenu.index)
            setContextMenu(null)
          },
          disabled: false,
        },
        {
          label: 'Excluir slide',
          icon: <Trash2 size={13} />,
          action: () => {
            deleteSlide(contextMenu.index)
            setContextMenu(null)
          },
          disabled: slides.length <= 1,
          danger: true,
        },
        { separator: true as const },
        {
          label: 'Mover para esquerda',
          icon: <ChevronLeft size={13} />,
          action: () => {
            reorderSlides(contextMenu.index, contextMenu.index - 1)
            setContextMenu(null)
          },
          disabled: contextMenu.index === 0,
        },
        {
          label: 'Mover para direita',
          icon: <ChevronRight size={13} />,
          action: () => {
            reorderSlides(contextMenu.index, contextMenu.index + 1)
            setContextMenu(null)
          },
          disabled: contextMenu.index === slides.length - 1,
        },
      ]
    : []

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      style={{
        width: '100%',
        height: 80,
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 12px',
        position: 'relative',
        outline: 'none',
        flexShrink: 0,
      }}
    >
      {/* Slide counter label */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 500,
          color: 'var(--text-tertiary)',
          whiteSpace: 'nowrap',
          userSelect: 'none',
          minWidth: 72,
          textAlign: 'center',
        }}
      >
        Slide {activeSlideIndex + 1} de {slides.length}
      </div>

      {/* Scrollable slide list */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          overflowX: 'auto',
          overflowY: 'hidden',
          padding: '8px 4px',
          scrollBehavior: 'smooth',
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--bg-tertiary) transparent',
        }}
      >
        {slides.map((slide, index) => {
          const isActive = index === activeSlideIndex
          const isDragOver = dragOverIndex === index && dragIndex !== index

          return (
            <div
              key={slide.id}
              data-slide-index={index}
              draggable
              onClick={() => setActiveSlide(index)}
              onContextMenu={(e) => handleContextMenu(e, index)}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              style={{
                position: 'relative',
                width: 56,
                height: 56,
                borderRadius: 'var(--radius-md)',
                border: isActive
                  ? '2px solid var(--accent)'
                  : isDragOver
                    ? '2px dashed var(--accent)'
                    : '2px solid var(--border-secondary)',
                background: getSlideBackground(slide.background),
                cursor: 'pointer',
                flexShrink: 0,
                transition: `all var(--transition-fast)`,
                boxShadow: isActive
                  ? '0 0 8px var(--accent-shadow), 0 0 0 1px var(--accent)'
                  : 'none',
                overflow: 'hidden',
                opacity: dragIndex === index ? 0.5 : 1,
                transform: isDragOver ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {/* Drag grip indicator */}
              <div
                style={{
                  position: 'absolute',
                  top: 2,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: 0.3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <GripHorizontal size={10} color="var(--text-tertiary)" />
              </div>

              {/* Slide number badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 3,
                  right: 3,
                  background: isActive ? 'var(--accent)' : 'rgba(0, 0, 0, 0.6)',
                  color: isActive ? '#fff' : 'var(--text-secondary)',
                  fontSize: 9,
                  fontWeight: 600,
                  lineHeight: 1,
                  padding: '2px 4px',
                  borderRadius: 'var(--radius-sm)',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  transition: `all var(--transition-fast)`,
                }}
              >
                {index + 1}
              </div>

              {/* Element count indicator */}
              {slide.elements.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    pointerEvents: 'none',
                  }}
                >
                  {slide.elements.slice(0, 3).map((el, i) => (
                    <div
                      key={el.id}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.5)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        opacity: 1 - i * 0.2,
                      }}
                    />
                  ))}
                  {slide.elements.length > 3 && (
                    <div
                      style={{
                        fontSize: 7,
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontWeight: 600,
                      }}
                    >
                      +{slide.elements.length - 3}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}

        {/* Add slide button */}
        <button
          onClick={addSlide}
          title="Adicionar slide"
          style={{
            width: 56,
            height: 56,
            borderRadius: 'var(--radius-md)',
            border: '2px dashed var(--border-secondary)',
            background: 'transparent',
            color: 'var(--text-tertiary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: `all var(--transition-fast)`,
            padding: 0,
          }}
          onMouseEnter={(e) => {
            const target = e.currentTarget
            target.style.borderColor = 'var(--accent)'
            target.style.color = 'var(--accent)'
            target.style.background = 'var(--accent-bg)'
          }}
          onMouseLeave={(e) => {
            const target = e.currentTarget
            target.style.borderColor = 'var(--border-secondary)'
            target.style.color = 'var(--text-tertiary)'
            target.style.background = 'transparent'
          }}
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Context menu */}
      {contextMenu && (
        <div
          data-slide-context-menu
          style={{
            position: 'fixed',
            top: contextMenu.y,
            left: contextMenu.x,
            zIndex: 1000,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: '4px 0',
            minWidth: 180,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
          }}
        >
          {contextMenuItems.map((item, i) => {
            if ('separator' in item && item.separator) {
              return (
                <div
                  key={`sep-${i}`}
                  style={{
                    height: 1,
                    background: 'var(--border-primary)',
                    margin: '4px 8px',
                  }}
                />
              )
            }

            const menuItem = item as {
              label: string
              icon: React.ReactNode
              action: () => void
              disabled?: boolean
              danger?: boolean
            }

            return (
              <button
                key={menuItem.label}
                onClick={menuItem.action}
                disabled={menuItem.disabled}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 12px',
                  border: 'none',
                  background: 'transparent',
                  color: menuItem.disabled
                    ? 'rgba(255, 255, 255, 0.2)'
                    : menuItem.danger
                      ? 'var(--danger, #ef4444)'
                      : 'var(--text-primary)',
                  fontSize: 12,
                  cursor: menuItem.disabled ? 'default' : 'pointer',
                  transition: `background var(--transition-fast)`,
                  textAlign: 'left',
                }}
                onMouseEnter={(e) => {
                  if (!menuItem.disabled) {
                    e.currentTarget.style.background = 'var(--bg-tertiary)'
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                  {menuItem.icon}
                </span>
                {menuItem.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
