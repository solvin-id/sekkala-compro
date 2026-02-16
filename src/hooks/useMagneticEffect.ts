import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

/**
 * Custom hook for creating a magnetic hover effect
 * Elements with this hook will attract the cursor toward their center
 *
 * @param strength - Multiplier for the magnetic pull effect (default: 0.4)
 * @returns Object with ref (attach to element) and spring-animated x/y values
 */
export function useMagneticEffect(strength: number = 0.4) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 15 }
  const xSpring = useSpring(x, springConfig)
  const ySpring = useSpring(y, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const distanceX = (e.clientX - centerX) * strength
      const distanceY = (e.clientY - centerY) * strength

      x.set(distanceX)
      y.set(distanceY)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    const element = ref.current
    if (element) {
      element.addEventListener('mousemove', handleMouseMove)
      element.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove)
        element.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [strength, x, y])

  return { ref, x: xSpring, y: ySpring }
}
