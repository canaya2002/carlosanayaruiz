'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'

/**
 * Client navigations were keeping the previous scroll offset, so a menu
 * link opened the next page thousands of pixels down. Hash links are the
 * exception: the browser should land on the anchor.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  useLayoutEffect(() => {
    if (window.location.hash) return
    const root = document.documentElement
    const snap = () => {
      if (window.location.hash) return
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
      root.classList.remove('nav-snap')
    }
  }, [pathname])
  return null
}
