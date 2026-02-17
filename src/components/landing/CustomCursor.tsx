import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * CustomCursor Component
 * Creates a custom cursor with lagging animation and magnetic hover effects
 * Disabled on touch devices for better UX
 */
export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)

  const springConfig = { stiffness: 50, damping: 20 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Detect touch devices
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    setIsTouchDevice(hasTouch)

    if (hasTouch) return

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('[data-magnetic="true"]')
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('[data-magnetic="true"]')
      ) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [cursorX, cursorY])

  if (isTouchDevice) return null

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="custom-cursor fixed rounded-full bg-ink dark:bg-paper"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          width: isHovering ? 32 : 8,
          height: isHovering ? 32 : 8,
          x: '-50%',
          y: '-50%',
          transition: 'width 0.3s ease, height 0.3s ease',
        }}
      />

      {/* Outer ring */}
      <motion.div
        className="custom-cursor fixed rounded-full border-2 border-highlight opacity-40"
        style={{
          left: cursorXSpring,
          top: cursorYSpring,
          width: isHovering ? 60 : 32,
          height: isHovering ? 60 : 32,
          x: '-50%',
          y: '-50%',
          transition: 'width 0.3s ease, height 0.3s ease',
        }}
      />
    </>
  )
}
