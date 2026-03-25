import { useEditorStore } from '@/store/useEditorStore'

interface CustomGuidesProps {
  canvasWidth: number
  canvasHeight: number
}

export function CustomGuides({ canvasWidth, canvasHeight }: CustomGuidesProps) {
  const { customGuides, removeCustomGuide } = useEditorStore()

  return (
    <>
      {customGuides.map(guide => {
        const isHorizontal = guide.orientation === 'horizontal'
        const lineLength = (isHorizontal ? canvasWidth : canvasHeight) + 100

        return (
          <div
            key={guide.id}
            onDoubleClick={(e) => { e.stopPropagation(); removeCustomGuide(guide.id) }}
            style={{
              position: 'absolute',
              [isHorizontal ? 'top' : 'left']: guide.position,
              [isHorizontal ? 'left' : 'top']: -50,
              [isHorizontal ? 'width' : 'height']: lineLength,
              [isHorizontal ? 'height' : 'width']: 1,
              background: isHorizontal
                ? 'repeating-linear-gradient(to right, #00BFFF 0, #00BFFF 4px, transparent 4px, transparent 7px)'
                : 'repeating-linear-gradient(to bottom, #00BFFF 0, #00BFFF 4px, transparent 4px, transparent 7px)',
              pointerEvents: 'auto',
              // Expanded hit area for easier interaction
              padding: isHorizontal ? '2px 0' : '0 2px',
              margin: isHorizontal ? '-2px 0' : '0 -2px',
              cursor: isHorizontal ? 'row-resize' : 'col-resize',
              zIndex: 9985,
              boxSizing: 'content-box',
            }}
          />
        )
      })}
    </>
  )
}
