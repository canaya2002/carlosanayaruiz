'use client'

import { useEffect, useRef } from 'react'

/**
 * Cifra que cuenta de 0 a su valor al entrar en pantalla. El HTML servido
 * trae el VALOR FINAL (lo lee un crawler, un lector de pantalla y una
 * visita sin JS); el conteo es solo pintura y se omite con reduce-motion.
 * Ancho fijo en `ch` + `tabular-nums`: el número crece sin mover nada (CLS 0).
 * Solo para cifras reales que ya están en la página.
 */
export function CountUp({ value, suffix = '', className }: { value: number; suffix?: string; className?: string }) {
  const el = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = el.current
    if (!node || value <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = node.getBoundingClientRect()
    // Ya visible al hidratar: no se resetea a 0 delante del usuario.
    if (r.top < window.innerHeight && r.bottom > 0) return
    let frame = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        const t0 = performance.now()
        const dur = 900
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          node.textContent = `${Math.round(value * eased)}${suffix}`
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        node.textContent = `0${suffix}`
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    io.observe(node)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, suffix])
  const width = `${String(value).length + suffix.length}ch`
  return (
    <span
      ref={el}
      className={className}
      style={{ display: 'inline-block', minWidth: width, fontVariantNumeric: 'tabular-nums' }}
    >
      {value}
      {suffix}
    </span>
  )
}
