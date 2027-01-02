'use client'

import { useEffect, useRef } from 'react'

export function FlowDiagram({ src, title }: { src: string; title: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = host.current
    if (!node) return
    let cancelled = false
    void fetch(src)
      .then((response) => response.text())
      .then((svg) => {
        if (cancelled || !host.current) return
        host.current.innerHTML = svg
        const groups = [...host.current.querySelectorAll('svg g')]
        groups.forEach((group, index) => {
          group.setAttribute('tabindex', '0')
          const light = () => {
            groups.forEach((item, itemIndex) => {
              item.setAttribute('opacity', itemIndex === index ? '1' : '0.45')
            })
          }
          group.addEventListener('mouseenter', light)
          group.addEventListener('focus', light)
        })
      })
    return () => {
      cancelled = true
    }
  }, [src])

  return (
    <figure className="flow-diagram">
      <div ref={host} />
      <figcaption>{title}</figcaption>
    </figure>
  )
}
