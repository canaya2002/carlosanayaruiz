'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Los bucles decorativos infinitos (brillo de botones, anillos, gotas del
 * bento, malla de la banda de tinta, latido del pie…) no corren fuera de
 * vista. Varios necesitan estilo en el hilo principal en cada frame, y en la
 * portada había quince corriendo a miles de píxeles del viewport.
 *
 * SOLO bucles: `iterations: Infinity` sobre la línea de tiempo del documento.
 * Una primera versión pausaba todo por CSS y congelaba a medias las entradas
 * finitas (`.v-in`, un fundido) si la persona bajaba antes de que acabaran:
 * axe lo cazó como contraste insuficiente en 79 páginas. Las entradas y las
 * animaciones ligadas al scroll no se tocan nunca.
 *
 * Las que nacen DESPUÉS (una sección con `content-visibility: auto` crea las
 * suyas al pintarse) se atrapan con `animationstart`, que burbujea. Solo se
 * reanudan las que se pausaron aquí. `.marquee` queda fuera: su `:hover`
 * pausa por CSS y un `play()` del API anularía ese control para siempre.
 *
 * Margen de 50% del viewport: todo llega corriendo antes de verse. Arranca en
 * reposo (`requestIdleCallback`): no suma trabajo a la carga.
 */
const SCOPES =
  '#main-content section:not(section section), #main-content .hero-screen, #main-content .stack-marquee, footer'

const isLoop = (a: Animation) =>
  a.timeline === document.timeline &&
  a.playState === 'running' &&
  a.effect?.getComputedTiming().iterations === Infinity &&
  !((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest('.marquee')

export function OffscreenPause() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const offscreen = new Set<Element>()
    const paused = new Map<Element, Set<Animation>>()
    let io: IntersectionObserver | null = null

    const pauseIn = (scope: Element, list: Animation[]) => {
      const set = paused.get(scope) ?? new Set<Animation>()
      for (const a of list) {
        if (!isLoop(a)) continue
        a.pause()
        set.add(a)
      }
      paused.set(scope, set)
    }
    const resume = (scope: Element) => {
      paused.get(scope)?.forEach((a) => a.playState === 'paused' && a.play())
      paused.delete(scope)
    }
    const onStart = (event: AnimationEvent) => {
      const el = event.target as Element
      for (const scope of offscreen) {
        if (!scope.contains(el)) continue
        // Los de `::before`/`::after` solo salen con `subtree: true`.
        const pseudo = event.pseudoElement || null
        pauseIn(
          scope,
          el
            .getAnimations({ subtree: true })
            .filter(
              (a) =>
                (a as CSSAnimation).animationName === event.animationName &&
                (a.effect as KeyframeEffect | null)?.target === el &&
                ((a.effect as KeyframeEffect | null)?.pseudoElement ?? null) === pseudo
            )
        )
        return
      }
    }

    const start = () => {
      io = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) {
              offscreen.delete(target)
              resume(target)
            } else if (!offscreen.has(target)) {
              offscreen.add(target)
              pauseIn(target, target.getAnimations({ subtree: true }))
            }
          }
        },
        { rootMargin: '50% 0px' }
      )
      document.querySelectorAll(SCOPES).forEach((el) => io?.observe(el))
      document.addEventListener('animationstart', onStart, true)
    }

    const idle = window.requestIdleCallback?.(start, { timeout: 3000 })
    const timer = idle === undefined ? window.setTimeout(start, 1500) : undefined
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle)
      window.clearTimeout(timer)
      io?.disconnect()
      document.removeEventListener('animationstart', onStart, true)
      for (const scope of [...paused.keys()]) resume(scope)
      offscreen.clear()
    }
  }, [pathname])

  return null
}
