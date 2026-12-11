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
      const frames = new Map<HTMLElement, number>()
      const snap = (el: HTMLElement) => {
        const finalText = el.dataset.countFinal
        if (!finalText || el.dataset.countDone === '1') return
        const frame = frames.get(el)
        if (frame !== undefined) cancelAnimationFrame(frame)
        frames.delete(el)
        el.dataset.countDone = '1'
        el.textContent = finalText
      }
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (el.children.length > 0) {
            io.unobserve(el)
            continue
          }
          if (!el.dataset.countFinal) {
            const raw = (el.textContent ?? '').trim()
            if (!/^(\d+)/.test(raw)) continue
            el.dataset.countFinal = raw
          }
          const raw = el.dataset.countFinal
          const match = raw.match(/^(\d+)/)
          if (!match) continue
          const target = Number(match[1])
          const rest = raw.slice(match[1].length)
          const finalText = `${target}${rest}`
          el.dataset.countFinal = finalText
          if (!entry.isIntersecting) {
            if (frames.has(el)) snap(el)
            continue
          }
          if (el.dataset.countDone === '1' || frames.has(el)) continue
          const start = performance.now()
          const frame = (now: number) => {
            const progress = Math.min(1, (now - start) / 900)
            if (progress >= 1) {
              snap(el)
              return
            }
            el.textContent = `${Math.round(target * progress)}${rest}`
            frames.set(el, requestAnimationFrame(frame))
          }
          frames.set(el, requestAnimationFrame(frame))
        }
      }, { threshold: 0.35 })
      nodes.forEach((node) => io.observe(node))
      return () => {
        io.disconnect()
        nodes.forEach((node) => snap(node))
      }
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
