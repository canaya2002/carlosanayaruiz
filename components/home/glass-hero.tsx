'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/** Desktop pointer parallax. Mobile only floats, in CSS. */
export function GlassHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 1100px)')
    if (reduce.matches || !wide.matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect()
      const x = (event.clientX - box.left) / Math.max(box.width, 1) - 0.5
      const y = (event.clientY - box.top) / Math.max(box.height, 1) - 0.5
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        node.style.setProperty('--px', x.toFixed(3))
        node.style.setProperty('--py', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="product-stage glass-hero" ref={ref}>
      {children}
    </div>
  )
}
