'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Scene = dynamic(() => import('./scene'), { ssr: false })

/** WebGL only after idle, and only on a wide screen that asks for motion. */
export function HeroCanvas() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wide = window.matchMedia('(min-width: 1100px)').matches
    const cores = navigator.hardwareConcurrency ?? 8
    if (reduced || !wide || cores < 4) return
    let alive = true
    const start = () => {
      if (alive) setReady(true)
    }
    const idle = window.requestIdleCallback?.(start, { timeout: 2800 })
    const timer = window.setTimeout(start, 2000)
    const onScroll = () => {
      const hero = document.querySelector('.saas-hero')
      if (!hero) return
      const box = hero.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(box.height, 1)))
      document.documentElement.dataset.heroP = progress.toFixed(3)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      alive = false
      if (idle !== undefined) window.cancelIdleCallback?.(idle)
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (!ready) return null
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Scene />
    </div>
  )
}
