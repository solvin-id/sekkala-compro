import { useEffect, useRef } from 'react'
import type Lenis from 'lenis'

/**
 * Custom hook to access the Lenis smooth scroll instance
 * Allows programmatic scrolling and scroll event listening
 *
 * @param callback - Optional callback function that receives the Lenis instance
 * @returns Ref to the Lenis instance
 */
export function useLenis(callback?: (lenis: Lenis) => void) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Access the global Lenis instance if available
    // This assumes Lenis is initialized in the SmoothScrollProvider
    if (callback && lenisRef.current) {
      callback(lenisRef.current)
    }
  }, [callback])

  return lenisRef
}

/**
 * Hook to programmatically scroll to a target
 * @returns scrollTo function
 */
export function useLenisScroll() {
  const scrollTo = (
    target: string | number,
    options?: { offset?: number; duration?: number },
  ) => {
    // Access the global lenis instance if it exists
    const lenis = (window as any).lenis as Lenis | undefined
    if (lenis) {
      lenis.scrollTo(target, {
        offset: options?.offset ?? 0,
        duration: options?.duration ?? 1.2,
      })
    }
  }

  return { scrollTo }
}
