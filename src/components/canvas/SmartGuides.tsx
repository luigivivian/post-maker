import type { GuideLine } from '@/hooks/useSmartGuides'

interface SmartGuidesProps {
  guides: GuideLine[]
  canvasWidth: number
  canvasHeight: number
}

function getGuideColor(type: string): string {
  if (type === 'grid') return 'var(--accent)'
  if (type === 'custom-guide') return '#00BFFF'
  return '#FF00FF'
}

export function SmartGuides({ guides, canvasWidth, canvasHeight }: SmartGuidesProps) {
  return (
    <>
      {guides.map((guide, i) => {
        const color = getGuideColor(guide.type)
        if (guide.orientation === 'vertical') {
          return (
            <div
              key={`guide-${i}`}
              style={{
                position: 'absolute',
                left: guide.position,
                top: 0,
                width: 1,
                height: canvasHeight,
                background: color,
                pointerEvents: 'none',
                zIndex: 9990,
                opacity: 0.8,
              }}
            />
          )
        }
        return (
          <div
            key={`guide-${i}`}
            style={{
              position: 'absolute',
              top: guide.position,
              left: 0,
              height: 1,
              width: canvasWidth,
              background: color,
              pointerEvents: 'none',
              zIndex: 9990,
              opacity: 0.8,
            }}
          />
        )
      })}
    </>
  )
}
