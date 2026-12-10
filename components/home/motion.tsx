'use client'

import { useLayoutEffect, useRef, useState } from 'react'

function reduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Counts from 0 to `to` once, on load. The final digits size the box. */
export function LoadCounter({ to, label }: { to: number; label: string }) {
  const [n, setN] = useState(to)

  useLayoutEffect(() => {
    if (reduceMotion()) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900)
      const eased = 1 - (1 - p) ** 3
      setN(Math.round(to * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame((now) => {
      setN(0)
      tick(now)
    })
    return () => cancelAnimationFrame(frame)
  }, [to])

  return (
    <p className="portal-count">
      <span className="count-num">
        <span className="count-sizer">{to}</span>
        <span className="count-val">{n}</span>
      </span>
      <span>{label}</span>
    </p>
  )
}

/**
 * The sentence stays the real outcome. Each number counts up when the
 * card enters the viewport, and the final glyphs reserve the width.
 */
export function CountOutcome({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [t, setT] = useState(1)

  useLayoutEffect(() => {
    if (reduceMotion()) return
    const el = ref.current
    if (!el) return
    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 900)
          setT(1 - (1 - p) ** 3)
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        setT(0)
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.45 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const parts = text.split(/(\d+(?:[.,]\d+)?)/g)
  return (
    <p ref={ref} className="saas-metric">
      {parts.map((part, i) => {
        if (!/^\d+(?:[.,]\d+)?$/.test(part)) return <span key={i}>{part}</span>
        const comma = part.includes(',')
        const decimals = (part.split(/[.,]/)[1] ?? '').length
        const target = Number(part.replace(',', '.'))
        const shown =
          t >= 1
            ? part
            : (decimals ? (target * t).toFixed(decimals) : String(Math.round(target * t))).replace(
                '.',
                comma ? ',' : '.'
              )
        return (
          <span key={i} className="count-num">
            <span className="count-sizer" aria-hidden="true">
              {part}
            </span>
            <span className="count-val" aria-hidden="true">
              {shown}
            </span>
            <span className="sr-only">{part}</span>
          </span>
        )
      })}
    </p>
  )
}
