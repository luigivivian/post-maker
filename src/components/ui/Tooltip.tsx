import { useState, useRef, useCallback, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TooltipProps {
  content: string
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
}

export function Tooltip({ content, children, position = 'top', delay = 400 }: TooltipProps) {
  const [show, setShow] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const calculatePosition = useCallback(() => {
    if (!wrapperRef.current) return
    const rect = wrapperRef.current.getBoundingClientRect()
    const gap = 6

    let x: number
    let y: number

    switch (position) {
      case 'top':
        x = rect.left + rect.width / 2
        y = rect.top - gap
        break
      case 'bottom':
        x = rect.left + rect.width / 2
        y = rect.bottom + gap
        break
      case 'left':
        x = rect.left - gap
        y = rect.top + rect.height / 2
        break
      case 'right':
        x = rect.right + gap
        y = rect.top + rect.height / 2
        break
    }

    setCoords({ x, y })
  }, [position])

  const handleEnter = () => {
    timeoutRef.current = setTimeout(() => {
      calculatePosition()
      setShow(true)
    }, delay)
  }

  const handleLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setShow(false)
  }

  const getTransformStyle = (): React.CSSProperties => {
    switch (position) {
      case 'top':
        return { left: coords.x, top: coords.y, transform: 'translate(-50%, -100%)' }
      case 'bottom':
        return { left: coords.x, top: coords.y, transform: 'translate(-50%, 0)' }
      case 'left':
        return { left: coords.x, top: coords.y, transform: 'translate(-100%, -50%)' }
      case 'right':
        return { left: coords.x, top: coords.y, transform: 'translate(0, -50%)' }
    }
  }

  return (
    <div
      ref={wrapperRef}
      style={{ display: 'inline-flex' }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            style={{
              position: 'fixed',
              ...getTransformStyle(),
              padding: '5px 10px',
              borderRadius: 6,
              background: 'var(--bg-elevated)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              fontSize: 11,
              fontWeight: 500,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: 9999,
              boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
            }}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
