'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Efectos de puntero de todo el sitio, en UN solo listener pasivo y un rAF:
 *
 * - inclinación 3D con brillo y borde cónico en tarjetas (`TILT`);
 * - botones magnéticos (`.btn-primary`, `[data-magnetic]`);
 * - parálax del héroe (`--hx`, `--hy`) y foco de luz que sigue al cursor.
 *
 * Solo con puntero fino, hover real y movimiento permitido. En táctil o con
 * `prefers-reduced-motion: reduce` no se registra nada: el CSS queda en su
 * estado de reposo, que es el estado final. Solo se escriben variables CSS y
 * `transform`; nada de layout.
 */
const TILT =
  '[data-tilt], .tilt-card, .case-card, .specialty-list > li, .industry-strip > li, .pv-track-card, .saas-steps > li, .pv-calc-result, .work-phases > li, .svc-card, .pv-profile-photo'
const MAGNET = '.btn-primary, [data-magnetic]'

export function FxRoot() {
  const pathname = usePathname()

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!media.matches) return

    let frame = 0
    let last: PointerEvent | null = null
    let tilted: HTMLElement | null = null
    let magnet: HTMLElement | null = null
    const hero = document.querySelector<HTMLElement>('.hero-screen')

    const decorate = (el: HTMLElement) => {
      if (el.dataset.fx === '1') return
      el.dataset.fx = '1'
      el.classList.add('fx-tilt')
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
      const sheen = document.createElement('span')
      sheen.className = 'fx-sheen'
      sheen.setAttribute('aria-hidden', 'true')
      const ring = document.createElement('span')
      ring.className = 'fx-ring'
      ring.setAttribute('aria-hidden', 'true')
      el.append(sheen, ring)
    }

    const release = (el: HTMLElement | null) => {
      if (!el) return
      el.removeAttribute('data-tilting')
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--px', '0')
      el.style.setProperty('--py', '0')
    }

    const run = () => {
      frame = 0
      const event = last
      if (!event) return
      const target = event.target instanceof Element ? event.target : null

      const card = target?.closest<HTMLElement>(TILT) ?? null
      if (card !== tilted) {
        release(tilted)
        tilted = card
        if (card) decorate(card)
      }
      if (card) {
        const r = card.getBoundingClientRect()
        const px = (event.clientX - r.left) / r.width
        const py = (event.clientY - r.top) / r.height
        // Tarjetas grandes giran menos: el mismo ángulo en 900 px se siente mareo.
        const k = Math.min(1, 420 / Math.max(r.width, 1))
        card.dataset.tilting = '1'
        card.style.setProperty('--rx', `${((0.5 - py) * 9 * k).toFixed(2)}deg`)
        card.style.setProperty('--ry', `${((px - 0.5) * 11 * k).toFixed(2)}deg`)
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        card.style.setProperty('--px', (px - 0.5).toFixed(3))
        card.style.setProperty('--py', (py - 0.5).toFixed(3))
      }

      const btn = target?.closest<HTMLElement>(MAGNET) ?? null
      if (btn !== magnet) {
        if (magnet) magnet.style.translate = ''
        magnet = btn
      }
      if (btn) {
        const r = btn.getBoundingClientRect()
        const x = (event.clientX - (r.left + r.width / 2)) / r.width
        const y = (event.clientY - (r.top + r.height / 2)) / r.height
        btn.style.translate = `${(x * 10).toFixed(1)}px ${(y * 6).toFixed(1)}px`
      }

      if (hero) {
        const r = hero.getBoundingClientRect()
        const inside = event.clientY >= r.top && event.clientY <= r.bottom
        if (inside) {
          hero.dataset.spot = '1'
          hero.style.setProperty('--hx', (((event.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
          hero.style.setProperty('--hy', (((event.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
          hero.style.setProperty('--sx', `${Math.round(event.clientX - r.left)}px`)
          hero.style.setProperty('--sy', `${Math.round(event.clientY - r.top)}px`)
        } else if (hero.dataset.spot === '1') {
          hero.dataset.spot = '0'
          hero.style.setProperty('--hx', '0')
          hero.style.setProperty('--hy', '0')
        }
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      last = event
      if (!frame) frame = requestAnimationFrame(run)
    }
    const onLeave = () => {
      release(tilted)
      tilted = null
      if (magnet) magnet.style.translate = ''
      magnet = null
      if (hero) {
        hero.dataset.spot = '0'
        hero.style.setProperty('--hx', '0')
        hero.style.setProperty('--hy', '0')
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
      onLeave()
    }
  }, [pathname])

  return null
}
