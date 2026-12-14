'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef } from 'react'

/**
 * Las secciones de abajo usan `content-visibility: auto` con un alto
 * ESTIMADO hasta que se acercan al viewport. Un salto a un ancla aterriza
 * bien, pero las secciones vecinas se calculan justo después y cambian de
 * alto, así que el destino se desplaza (medido: 856 px en /es#trayectoria a
 * 1440). Esto re-alinea el ancla mientras el layout se asienta, y se rinde
 * en cuanto la persona toca la rueda, la pantalla o el teclado.
 */
function settleOnHash() {
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (!id) return () => {}
  let stopped = false
  const stop = () => {
    stopped = true
  }
  const INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  INPUT.forEach((type) => window.addEventListener(type, stop, { passive: true, once: true }))
  const align = () => {
    if (stopped) return
    const el = document.getElementById(id)
    if (!el) return
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const want = Math.max(margin, padding)
    if (Math.abs(el.getBoundingClientRect().top - want) > 2) el.scrollIntoView({ block: 'start' })
  }
  const frame = requestAnimationFrame(align)
  const timers = [80, 250, 600, 1100].map((ms) => window.setTimeout(align, ms))
  return () => {
    cancelAnimationFrame(frame)
    timers.forEach((t) => window.clearTimeout(t))
    INPUT.forEach((type) => window.removeEventListener(type, stop))
  }
}

/**
 * Client navigations were keeping the previous scroll offset, so a menu
 * link opened the next page thousands of pixels down. Hash links are the
 * exception: the browser should land on the anchor.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  const first = useRef(true)
  useLayoutEffect(() => {
    // La carga inicial (y recargar, o volver con «atrás») es del navegador: él
    // restaura la posición. Forzar 0 ahí devolvía arriba a quien ya había
    // empezado a bajar durante la hidratación.
    if (first.current) {
      first.current = false
      return
    }
    if (window.location.hash) return
    const root = document.documentElement
    let touched = false
    const INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    const yieldToUser = () => {
      touched = true
    }
    INPUT.forEach((type) => window.addEventListener(type, yieldToUser, { passive: true, once: true }))
    const snap = () => {
      if (window.location.hash || touched) return
      root.classList.add('nav-snap')
      window.scrollTo(0, 0)
      window.dispatchEvent(new Event('nav-snap'))
    }
    snap()
    const frame = requestAnimationFrame(snap)
    const timers = [0, 50, 300].map((ms) => window.setTimeout(snap, ms))
    const clear = window.setTimeout(() => root.classList.remove('nav-snap'), 400)
    return () => {
      cancelAnimationFrame(frame)
      timers.forEach((id) => window.clearTimeout(id))
      window.clearTimeout(clear)
      INPUT.forEach((type) => window.removeEventListener(type, yieldToUser))
      root.classList.remove('nav-snap')
    }
  }, [pathname])

  useEffect(() => {
    let undo = settleOnHash()
    const again = () => {
      undo()
      undo = settleOnHash()
    }
    // Clic en un ancla de la misma página: `hashchange` no dispara si el hash
    // no cambia, así que se escucha el clic y se re-alinea después del salto.
    const onClick = (event: MouseEvent) => {
      const a = (event.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!a || a.origin !== window.location.origin || a.pathname !== window.location.pathname) return
      window.setTimeout(again, 0)
    }
    window.addEventListener('hashchange', again)
    document.addEventListener('click', onClick)
    return () => {
      undo()
      window.removeEventListener('hashchange', again)
      document.removeEventListener('click', onClick)
    }
  }, [pathname])
  return null
}
