'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Una cifra REAL que ya está en la página y cuenta al entrar en vista. El
 * HTML servido trae el valor final (lo lee un buscador, un lector de pantalla
 * y quien no tiene JavaScript); solo si la cifra está fuera de vista al
 * hidratar se pone en cero para contar. Con movimiento reducido no se toca.
 * El ancho se reserva con `ch` y cifras tabulares: contar no mueve nada.
 */
export function Count({ value, prefix = '', suffix = '', className = '' }: { value: number; prefix?: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight && box.bottom > 0) return
    let frame = requestAnimationFrame(() => setShown(0))
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 900)
          setShown(Math.round(value * (1 - (1 - p) ** 3)))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [value])

  return (
    <span ref={ref} className={`r5-count ${className}`} style={{ minWidth: `${String(value).length}ch` }}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}
