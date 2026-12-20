'use client'

import { useRef, useEffect, useState } from 'react'

export function AnimatedCount({
  target,
  suffix = '',
}: {
  target: number
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const el = ref.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = target.toLocaleString('en-US') + suffix
      return
    }
    const duration = 1600
    const t0 = performance.now()
    const step = (now: number) => {
      const p = Math.max(0, Math.min((now - t0) / duration, 1))
      const eased = 1 - Math.pow(1 - p, 3)
      el.textContent =
        Math.round(eased * target).toLocaleString('en-US') + suffix
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, suffix])

  return (
    <span ref={ref}>
      {target.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}
