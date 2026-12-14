'use client'

import { useEffect, useRef } from 'react'

/**
 * Índice activo. Marca con `aria-current="location"` el enlace del índice
 * cuya sección está leyéndose. Los enlaces ya están en el HTML servido (son
 * anclas normales): esto solo añade el estado. Un IntersectionObserver, sin
 * listener de scroll.
 */
export function ScrollSpy({ nav }: { nav: string }) {
  useEffect(() => {
    const root = document.querySelector(nav)
    if (!root) return
    const links = [...root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    const targets = links
      .map((a) => {
        try {
          return document.getElementById(decodeURIComponent(a.hash.slice(1)))
        } catch {
          return null
        }
      })
      .filter((el): el is HTMLElement => Boolean(el))
    if (!targets.length) return
    const visible = new Map<Element, boolean>()
    const pick = () => {
      // La última sección cuyo encabezado ya cruzó el tercio superior.
      let current: HTMLElement | null = null
      const line = window.innerHeight * 0.33
      for (const t of targets) if (t.getBoundingClientRect().top <= line) current = t
      if (!current) current = targets[0]
      for (const a of links) {
        const on = a.hash.slice(1) === current.id || decodeURIComponent(a.hash.slice(1)) === current.id
        if (on) a.setAttribute('aria-current', 'location')
        else a.removeAttribute('aria-current')
      }
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target, e.isIntersecting)
        pick()
      },
      { rootMargin: '0px 0px -60% 0px', threshold: [0, 1] }
    )
    targets.forEach((t) => io.observe(t))
    // Al saltar por un enlace del índice el observador puede no disparar si
    // el destino ya estaba en la franja; se recalcula al cambiar el hash.
    window.addEventListener('hashchange', pick)
    pick()
    return () => {
      io.disconnect()
      window.removeEventListener('hashchange', pick)
    }
  }, [nav])
  return null
}

/**
 * Barra de progreso de lectura del artículo. Fija arriba, 3 px, escala en X
 * (solo `transform`). Con `prefers-reduced-motion` se sigue mostrando, pero
 * sin transición: es información, no adorno.
 */
export function ReadProgress({ target, label }: { target: string; label: string }) {
  const bar = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(target)
    const b = bar.current
    if (!el || !b) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight * 0.6
      const done = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(1, total)))
      b.style.transform = `scaleX(${done.toFixed(4)})`
      b.parentElement?.setAttribute('aria-valuenow', String(Math.round(done * 100)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [target])
  return (
    <span
      className="article-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <span ref={bar} className="article-progress-bar" />
    </span>
  )
}
