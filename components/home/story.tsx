'use client'

import { useEffect, useRef } from 'react'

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
          <article className="story-card">
            <header>
              <strong>{en ? 'Portal' : 'Portal'}</strong>
              <em>Demo</em>
            </header>
            <ul>
              <li><b>AR</b><span>{en ? 'Ana R. · file' : 'Ana R. · expediente'}</span></li>
              <li><b>ML</b><span>{en ? 'Marco L. · note' : 'Marco L. · nota'}</span></li>
              <li><b>JG</b><span>{en ? 'Julia G. · approval' : 'Julia G. · aprobación'}</span></li>
              <li><b>CP</b><span>{en ? 'Carmen P. · invoice' : 'Carmen P. · factura'}</span></li>
            </ul>
          </article>
          <article className="story-card">
            <header>
              <strong>{en ? 'Flow' : 'Flujo'}</strong>
              <em>Demo</em>
            </header>
            <div className="story-flow">
              <span>{en ? 'Form' : 'Formulario'}</span>
              <i />
              <span>{en ? 'Rule' : 'Regla'}</span>
              <i />
              <span>{en ? 'Board' : 'Tablero'}</span>
            </div>
          </article>
          <article className="story-card">
            <header>
              <strong>{en ? 'Board' : 'Tablero'}</strong>
              <em>Demo</em>
            </header>
            <p><b>12</b><span>{en ? 'open' : 'abiertos'}</span></p>
            <p><b>24 h</b><span>{en ? 'reply' : 'respuesta'}</span></p>
            <div className="story-bars" aria-hidden="true">
              <i style={{ height: '48%' }} />
              <i style={{ height: '72%' }} />
              <i style={{ height: '60%' }} />
              <i style={{ height: '88%' }} />
            </div>
          </article>
          <article className="story-card">
            <header>
              <strong>SEO</strong>
              <em>Demo</em>
            </header>
            <div className="story-bars" aria-hidden="true">
              <i style={{ height: '42%' }} />
              <i style={{ height: '68%' }} />
              <i style={{ height: '54%' }} />
              <i style={{ height: '86%' }} />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
