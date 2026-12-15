'use client'

import { useEffect } from 'react'

/**
 * Luz que sigue al cursor sobre tarjetas e interfaces (ronda 9). Un solo
 * escuchador delegado; escribe --mx/--my en la tarjeta bajo el puntero y el
 * CSS pinta un degradado radial. Solo puntero fino y sin movimiento reducido.
 */
const SEL = '.r9-spot, .vis-win, .v8-fc, .pv-mock-window, .r5-demo'

export function Spotlight() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cur: HTMLElement | null = null
    let frame = 0
    let last: PointerEvent | null = null
    const apply = () => {
      frame = 0
      if (!last) return
      const el = (last.target as Element | null)?.closest?.(SEL) as HTMLElement | null
      if (el !== cur) {
        cur?.removeAttribute('data-lit')
        cur = el
      }
      if (!el) return
      const b = el.getBoundingClientRect()
      el.style.setProperty('--mx', (last.clientX - b.left).toFixed(0) + 'px')
      el.style.setProperty('--my', (last.clientY - b.top).toFixed(0) + 'px')
      el.setAttribute('data-lit', '')
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !fine.matches || calm.matches) return
      last = e
      if (!frame) frame = requestAnimationFrame(apply)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      cur?.removeAttribute('data-lit')
    }
  }, [])
  return null
}
