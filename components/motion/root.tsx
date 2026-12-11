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
    if (reduce) return
    if (!desktop) {
      const nodes = document.querySelectorAll<HTMLElement>('.stat-row strong, .kpi-row b, .count-num')
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          const raw = el.textContent ?? ''
          const match = raw.match(/^(\d+)/)
          if (!match) continue
          const target = Number(match[1])
          const rest = raw.slice(match[1].length)
          const start = performance.now()
          const frame = (now: number) => {
            const progress = Math.min(1, (now - start) / 900)
            el.textContent = `${Math.round(target * progress)}${rest}`
            if (progress < 1) requestAnimationFrame(frame)
          }
          requestAnimationFrame(frame)
          io.unobserve(el)
        }
      }, { threshold: 0.5 })
      nodes.forEach((node) => io.observe(node))
      return () => io.disconnect()
    }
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
