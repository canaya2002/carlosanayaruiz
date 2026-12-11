'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * GSAP and Lenis load after the page is idle, in their own chunk.
 * The first paint, including the LCP headline, does not wait for them.
 * Reduced motion never loads the chunk.
 */
export function MotionRoot() {
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktop = window.matchMedia('(min-width: 1100px)').matches
    if (reduce || !desktop) return
    let cancelled = false
    let stop = () => {}
    const start = () => {
      if (cancelled) return
      void import('./run').then((mod) => {
        if (cancelled) return
        stop = mod.startMotion()
      })
    }
    const idle = window.requestIdleCallback?.(start, { timeout: 2200 })
    const timer = window.setTimeout(start, 1600)
    return () => {
      cancelled = true
      if (idle !== undefined) window.cancelIdleCallback?.(idle)
      window.clearTimeout(timer)
      stop()
    }
  }, [pathname])

  return null
}
