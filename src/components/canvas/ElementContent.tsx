import type { CSSProperties } from 'react'
import type { CanvasElement, TextEffect } from '@/types/editor'
import { ShapeRenderer } from './ShapeRenderer'
import { emojiToTwemojiUrl } from '@/components/panels/EmojiPicker'

interface ElementContentProps {
  el: CanvasElement
}

function getTextEffectStyles(
  effect: TextEffect | undefined,
  color: string,
  textGradient?: [string, string],
): CSSProperties {
  if (!effect || effect === 'none') return {}

  switch (effect) {
    case 'neon':
      return {
        textShadow: [
          `0 0 7px ${color}`,
          `0 0 10px ${color}`,
          `0 0 21px ${color}`,
          `0 0 42px ${color}`,
          `0 0 82px ${color}`,
        ].join(', '),
      }

    case 'outline':
      return {
        WebkitTextStroke: `2px ${color}`,
        WebkitTextFillColor: 'transparent',
      }

    case '3d':
      return {
        textShadow: [
          `1px 1px 0 rgba(0,0,0,0.2)`,
          `2px 2px 0 rgba(0,0,0,0.18)`,
          `3px 3px 0 rgba(0,0,0,0.15)`,
          `4px 4px 0 rgba(0,0,0,0.12)`,
          `5px 5px 0 rgba(0,0,0,0.1)`,
          `6px 6px 8px rgba(0,0,0,0.15)`,
        ].join(', '),
      }

    case 'gradient': {
      const [c1, c2] = textGradient || ['#ff6b6b', '#4ecdc4']
      return {
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }
    }

    case 'shadow-depth':
      return {
        textShadow: `3px 6px 6px rgba(0,0,0,0.4), 1px 2px 2px rgba(0,0,0,0.3)`,
      }

    case 'glow':
      return {
        textShadow: [
          `0 0 4px ${color}`,
          `0 0 11px ${color}`,
          `0 0 19px ${color}`,
        ].join(', '),
      }

    default:
      return {}
  }
}

function buildImageFilterString(filters: {
  brightness?: number
  contrast?: number
  saturation?: number
  hue?: number
  blur?: number
}): string | undefined {
  const b = filters.brightness ?? 100
  const c = filters.contrast ?? 100
  const s = filters.saturation ?? 100
  const h = filters.hue ?? 0
  const bl = filters.blur ?? 0

  const isDefault = b === 100 && c === 100 && s === 100 && h === 0 && bl === 0
  if (isDefault) return undefined

  const parts: string[] = []
  if (b !== 100) parts.push(`brightness(${b}%)`)
  if (c !== 100) parts.push(`contrast(${c}%)`)
  if (s !== 100) parts.push(`saturate(${s}%)`)
  if (h !== 0) parts.push(`hue-rotate(${h}deg)`)
  if (bl !== 0) parts.push(`blur(${bl}px)`)

  return parts.join(' ')
}

export function ElementContent({ el }: ElementContentProps) {
  if (el.type === 'text') {
    const effect = el.textEffect ?? 'none'
    const effectStyles = getTextEffectStyles(effect, el.color, el.textGradient)

    // For outline effect, don't apply the default stroke settings since the effect handles it
    const isOutlineEffect = effect === 'outline'

    const hasTextBackground = el.textBackground && el.textBackground !== '' && el.textBackground !== 'transparent'

    // Base text shadow from the shadow boolean (only if effect doesn't set its own textShadow)
    const hasEffectShadow = effect === 'neon' || effect === '3d' || effect === 'shadow-depth' || effect === 'glow'
    const baseShadow = el.shadow && !hasEffectShadow
      ? '0 2px 8px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.3)'
      : undefined

    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: el.align === 'left' ? 'flex-start' : el.align === 'right' ? 'flex-end' : 'center',
          padding: '8px 12px',
          boxSizing: 'border-box',
          fontSize: el.fontSize,
          fontFamily: el.fontFamily,
          color: el.color,
          fontWeight: el.bold ? 'bold' : 'normal',
          fontStyle: el.italic ? 'italic' : 'normal',
          textDecoration: el.underline ? 'underline' : 'none',
          textAlign: el.align,
          lineHeight: el.lineHeight || 1.3,
          wordBreak: 'break-word',
          whiteSpace: 'pre-wrap',
          textShadow: baseShadow || 'none',
          letterSpacing: el.letterSpacing ? `${el.letterSpacing}px` : 'normal',
          WebkitTextStroke: !isOutlineEffect && el.strokeWidth > 0
            ? `${el.strokeWidth}px ${el.strokeColor}`
            : 'unset',
          overflow: 'hidden',
          backgroundColor: hasTextBackground ? el.textBackground : undefined,
          ...effectStyles,
        }}
      >
        {el.text || 'Texto aqui'}
      </div>
    )
  }

  if (el.type === 'sticker') {
    const stickerType = el.stickerType ?? 'emoji'

    if (stickerType === 'svg' && el.svgContent) {
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
            color: el.color || 'currentColor',
          }}
          dangerouslySetInnerHTML={{ __html: el.svgContent }}
        />
      )
    }

    return (
      <img
        src={emojiToTwemojiUrl(el.emoji)}
        alt={el.emoji}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        onError={(e) => {
          const target = e.currentTarget
          const parent = target.parentElement
          if (parent) {
            const span = document.createElement('span')
            span.style.fontSize = `${Math.min(el.width, el.height) * 0.7}px`
            span.style.lineHeight = '1'
            span.style.display = 'flex'
            span.style.alignItems = 'center'
            span.style.justifyContent = 'center'
            span.style.width = '100%'
            span.style.height = '100%'
            span.style.userSelect = 'none'
            span.textContent = el.emoji
            parent.replaceChild(span, target)
          }
        }}
      />
    )
  }

  if (el.type === 'shape') {
    return (
      <ShapeRenderer
        shape={el.shape}
        color={el.color}
        borderColor={el.borderColor}
        borderWidth={el.borderWidth}
        fillType={el.fillType}
        gradientColors={el.gradientColors}
        cornerRadius={el.cornerRadius}
      />
    )
  }

  if (el.type === 'image') {
    const composedFilter = el.filters
      ? buildImageFilterString(el.filters)
      : undefined

    return (
      <img
        src={el.src}
        alt=""
        draggable={false}
        style={{
          width: '100%',
          height: '100%',
          objectFit: el.objectFit || 'cover',
          borderRadius: el.borderRadius || 0,
          filter: composedFilter || el.filter || 'none',
          pointerEvents: 'none',
        }}
      />
    )
  }

  return null
}
