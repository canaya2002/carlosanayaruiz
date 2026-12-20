'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Ronda 7: las preguntas frecuentes siguen siendo <details> (el contenido está
 * en el HTML y se indexa), pero se abren solas al entrar en pantalla mientras
 * se baja, sin aspecto de botón de desplegar. Si alguien cierra una a mano, se
 * respeta hasta que la página cambie.
 */
export function FaqAutoOpen() {
  const pathname = usePathname()
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...document.querySelectorAll<HTMLDetailsElement>('main details:not(.menu-fold):not([data-manual])')]
    if (!items.length) return
    const closedByUser = new WeakSet<HTMLDetailsElement>()
    const onToggle = (event: Event) => {
      const d = event.currentTarget as HTMLDetailsElement
      if (!d.open && d.dataset.auto !== '1') closedByUser.add(d)
    }
    items.forEach((d) => {
      d.classList.add('r7-faq')
      d.addEventListener('toggle', onToggle)
    })
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const d = entry.target as HTMLDetailsElement
          if (!entry.isIntersecting || d.open || closedByUser.has(d)) continue
          d.dataset.auto = '1'
          d.open = true
          window.setTimeout(() => delete d.dataset.auto, 50)
        }
      },
      { rootMargin: '0px 0px -18% 0px', threshold: 0.35 }
    )
    items.forEach((d) => io.observe(d))
    return () => {
      io.disconnect()
      items.forEach((d) => d.removeEventListener('toggle', onToggle))
    }
  }, [pathname])
  return null
}
