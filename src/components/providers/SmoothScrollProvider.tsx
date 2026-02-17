import { useEffect, useRef, ReactNode } from 'react'
import Lenis from 'lenis'

interface SmoothScrollProviderProps {
  children: ReactNode
}

/**
 * Provider component that initializes Lenis smooth scrolling
 * Handles RAF loop and cleanup
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Initialize Lenis with slower, weightier configuration for Dark Academia feel
    lenisRef.current = new Lenis({
      duration: 1.6,
      easing: (t) => 1 - Math.pow(1 - t, 3), // Cubic easeOut for weightier feel
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    // Store instance globally for programmatic access
    ;(window as any).lenis = lenisRef.current

    // Request animation frame loop
    function raf(time: number) {
      lenisRef.current?.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Cleanup on unmount
    return () => {
      lenisRef.current?.destroy()
      delete (window as any).lenis
    }
  }, [])

  return <>{children}</>
}
