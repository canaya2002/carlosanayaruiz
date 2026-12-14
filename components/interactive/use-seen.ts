'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Estado de entrada de un bloque: `idle` (estado final, el del HTML servido),
 * `armed` (estaba fuera de vista al hidratar: se prepara para dibujarse) y
 * `seen` (entró en vista: se dibuja). Si al hidratar ya está a la vista, o el
 * visitante pidió menos movimiento, se queda en `idle` y no se anima nada:
 * nunca se «borra» algo que la persona ya estaba leyendo.
 */
export type SeenState = 'idle' | 'armed' | 'seen'

export function useSeen<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null)
  const [state, setState] = useState<SeenState>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight && box.bottom > 0) return
    let io: IntersectionObserver | null = null
    const frame = requestAnimationFrame(() => {
      setState('armed')
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return
          setState('seen')
          io?.disconnect()
        },
        { threshold }
      )
      io.observe(el)
    })
    return () => {
      cancelAnimationFrame(frame)
      io?.disconnect()
    }
  }, [threshold])

  return [ref, state] as const
}

/** true si el visitante pidió menos movimiento (se lee en el momento). */
export function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
