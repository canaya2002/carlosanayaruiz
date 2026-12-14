'use client'

import { useEffect } from 'react'

/**
 * Inclinación muy sutil (≤ 3°) de fotos y demos bajo el puntero. Un solo
 * escuchador delegado en el documento, sin importar cuántas veces se monte.
 * Solo con puntero fino y sin `prefers-reduced-motion`; en táctil no existe.
 * Escribe dos variables (--rx, --ry) y el CSS hace el resto con `transform`.
 *
 * Qué se inclina: `[data-tilt]` (las demos, «soft», 1.2°) y las fotos al
 * margen de las secciones de texto (`.ed-split-photo .ed-photo-frame`, 3°).
 */
const SELECTOR = '[data-tilt], .ed-split-photo .ed-photo-frame, .r5-tilt, .r8-tilt'
let mounted = 0
let teardown: (() => void) | null = null

function start() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
  let current: HTMLElement | null = null
  let frame = 0
  let last: PointerEvent | null = null

  const reset = (el: HTMLElement | null) => {
    if (!el) return
    el.style.removeProperty('--rx')
    el.style.removeProperty('--ry')
    el.removeAttribute('data-tilting')
  }
  const apply = () => {
    frame = 0
    if (!last) return
    const target = (last.target as Element | null)?.closest?.(SELECTOR) as HTMLElement | null
    if (target !== current) {
      reset(current)
      current = target
    }
    if (!current) return
    const box = current.getBoundingClientRect()
    const x = (last.clientX - box.left) / box.width - 0.5
    const y = (last.clientY - box.top) / box.height - 0.5
    const max = current.classList.contains('r8-tilt') ? 9 : current.dataset.tilt === 'soft' ? 1.2 : 3
    current.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
    current.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
    current.setAttribute('data-tilting', '')
  }
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !fine.matches || calm.matches) return
    last = event
    if (!frame) frame = requestAnimationFrame(apply)
  }
  const onLeave = () => {
    reset(current)
    current = null
  }
  document.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  return () => {
    cancelAnimationFrame(frame)
    document.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    reset(current)
  }
}

export function Tilt() {
  useEffect(() => {
    mounted += 1
    if (mounted === 1) teardown = start()
    return () => {
      mounted -= 1
      if (mounted === 0) {
        teardown?.()
        teardown = null
      }
    }
  }, [])
  return null
}
