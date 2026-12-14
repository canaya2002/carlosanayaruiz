'use client'

import { useEffect, useRef, type RefObject } from 'react'

/**
 * Ronda 7: las demos y pestañas cambian solas, sin botones de pausa ni de
 * desplegar. Mientras el bloque está a la vista y la pestaña del navegador al
 * frente, llama a `tick` cada `ms`. Con `prefers-reduced-motion: reduce`
 * no arranca (el CSS se encarga del resto). Si el visitante toca o hace clic
 * dentro del bloque, se detiene un rato (`holdMs`) para no pisarle la acción.
 */
export function useAutoPlay<T extends Element>(ref: RefObject<T | null>, tick: () => void, ms = 2200, holdMs = 9000) {
  const tickRef = useRef(tick)
  useEffect(() => {
    tickRef.current = tick
  })
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let heldUntil = 0
    let timer = 0
    const hold = () => {
      heldUntil = performance.now() + holdMs
    }
    const run = () => {
      if (timer) return
      timer = window.setInterval(() => {
        if (!visible || calm.matches || document.visibilityState !== 'visible' || performance.now() < heldUntil) return
        tickRef.current()
      }, ms)
    }
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting)
        if (visible) run()
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    el.addEventListener('pointerdown', hold)
    el.addEventListener('keydown', hold)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
      el.removeEventListener('pointerdown', hold)
      el.removeEventListener('keydown', hold)
    }
  }, [ref, ms, holdMs])
}
