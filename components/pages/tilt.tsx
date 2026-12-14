'use client'

import { useEffect } from 'react'

/**
 * Inclinación sutil (máx. 3°) para los elementos con `data-tilt`. Un solo
 * listener delegado por página; no hace nada con puntero grueso (touch) ni
 * con `prefers-reduced-motion: reduce`. Escribe dos variables CSS y el
 * `transform` lo pone r5-pages.css: nada de layout.
 */
export function Tilt({ max = 3 }: { max?: number }) {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || calm.matches) return
    let current: HTMLElement | null = null
    let frame = 0
    const reset = (el: HTMLElement) => {
      el.style.removeProperty('--tx')
      el.style.removeProperty('--ty')
      el.removeAttribute('data-tilting')
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const el = (event.target as Element | null)?.closest<HTMLElement>('[data-tilt]') ?? null
      if (current && current !== el) reset(current)
      current = el
      if (!el) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (event.clientX - r.left) / r.width - 0.5
        const y = (event.clientY - r.top) / r.height - 0.5
        el.setAttribute('data-tilting', '')
        el.style.setProperty('--ty', `${(x * 2 * max).toFixed(2)}deg`)
        el.style.setProperty('--tx', `${(-y * 2 * max).toFixed(2)}deg`)
      })
    }
    const onLeave = () => {
      if (current) reset(current)
      current = null
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [max])
  return null
}
