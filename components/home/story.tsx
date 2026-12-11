'use client'

import { useEffect, useRef } from 'react'
import { ProductUi } from '@/components/visuals/product-ui'
import { GlassPlate } from '@/components/visuals/renders'

const LINES = [
  { es: 'Portales.', en: 'Portals.' },
  { es: 'Automatizaciones.', en: 'Automations.' },
  { es: 'Tableros.', en: 'Boards.' },
  { es: 'SEO.', en: 'SEO.' },
]

export function Story({ en }: { en: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.style.setProperty('--p', '1')
      return
    }
    let frame = 0
    const update = () => {
      const box = node.getBoundingClientRect()
      const total = node.offsetHeight - window.innerHeight
      const progress = total <= 0 ? 1 : Math.min(1, Math.max(0, -box.top / total))
      node.style.setProperty('--p', progress.toFixed(3))
      const step = String(Math.min(3, Math.floor(progress * 3.99)))
      if (node.dataset.step !== step) node.dataset.step = step
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="story" ref={ref} data-step="0" aria-labelledby="story-title">
      <div className="story-pin">
        <div className="story-copy">
          <h2 id="story-title">
            {LINES.map((line) => (
              <span key={line.en}>{en ? line.en : line.es}</span>
            ))}
          </h2>
          <div className="story-progress" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="story-stage">
          <div className="story-art" aria-hidden="true">
            <GlassPlate sizes="(max-width: 800px) 300px, 420px" />
          </div>
          <aside className="portal-mock story-window" aria-hidden="true">
            <ProductUi kind="portal" en={en} />
          </aside>
        </div>
      </div>
    </section>
  )
}
