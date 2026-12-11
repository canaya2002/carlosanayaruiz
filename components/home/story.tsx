'use client'

import { useEffect, useRef } from 'react'

function Pane({ label }: { label: string }) {
  return (
    <div className="story-pane">
      <header>
        <i />
        <i />
        <i />
        <strong>{label}</strong>
        <em>Demo</em>
      </header>
      <div className="mini-bars">
        <span style={{ height: '46%' }} />
        <span style={{ height: '72%' }} />
        <span style={{ height: '58%' }} />
        <span style={{ height: '88%' }} />
      </div>
    </div>
  )
}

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
    <section className="story" ref={ref} aria-labelledby="story-title">
      <div className="story-pin">
        <p className="story-kicker">{en ? 'Four kinds of work' : 'Cuatro tipos de trabajo'}</p>
        <h2 id="story-title">
          {LINES.map((line, index) => (
            <span key={line.en} style={{ ['--i' as string]: index }}>
              {en ? line.en : line.es}
            </span>
          ))}
        </h2>
        <div className="story-stage" aria-hidden="true">
          <div className="story-device">
            <Pane label={en ? 'Portal' : 'Portal'} />
          </div>
          <div className="story-layer story-layer-a">
            <Pane label={en ? 'Flow' : 'Flujo'} />
          </div>
          <div className="story-layer story-layer-b">
            <Pane label={en ? 'Board' : 'Tablero'} />
          </div>
        </div>
      </div>
    </section>
  )
}
