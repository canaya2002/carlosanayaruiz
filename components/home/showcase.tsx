'use client'

import { useEffect, useState } from 'react'

const ITEMS = [
  {
    es: 'SEO técnico',
    en: 'Technical SEO',
    note: { es: 'Qué indexa y qué tarda.', en: 'What gets indexed, and how fast.' },
    ui: 'seo',
  },
  {
    es: 'Portal de clientes',
    en: 'Client portal',
    note: { es: 'El expediente, en una pantalla.', en: 'The file, on one screen.' },
    ui: 'portal',
  },
  {
    es: 'Automatización',
    en: 'Automation',
    note: { es: 'De un evento a una acción.', en: 'From an event to an action.' },
    ui: 'flow',
  },
  {
    es: 'Tablero',
    en: 'Dashboard',
    note: { es: 'Las cifras que sí se usan.', en: 'The numbers people actually use.' },
    ui: 'board',
  },
] as const

export function Showcase({ en }: { en: boolean }) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-show-i]'))
    if (nodes.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = Number((entry.target as HTMLElement).dataset.showI)
          if (!Number.isNaN(index)) setActive(index)
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0.01 }
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const item = ITEMS[active]

  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <div className="showcase-copy">
        <h2 id="showcase-title">{en ? 'Four kinds of work' : 'Cuatro tipos de trabajo'}</h2>
        <ol>
          {ITEMS.map((row, index) => (
            <li key={row.ui} data-show-i={index}>
              <button
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <strong>{en ? row.en : row.es}</strong>
                <span>{en ? row.note.en : row.note.es}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="showcase-stage">
        <div className="showcase-window" data-ui={item.ui}>
          <header>
            <span />
            <span />
            <span />
            <strong>{en ? item.en : item.es}</strong>
          </header>
          <Seo ui={item.ui} en={en} />
          <Portal ui={item.ui} en={en} />
          <Flow ui={item.ui} />
          <Board ui={item.ui} en={en} />
        </div>
      </div>
    </section>
  )
}

function Seo({ ui, en }: { ui: string; en: boolean }) {
  if (ui !== 'seo') return null
  return (
    <div className="ui-seo">
      <p>{en ? 'Indexed urls' : 'URLs indexadas'}</p>
      <div className="ui-bars" aria-hidden="true">
        {['46%', '62%', '58%', '80%', '74%', '91%'].map((h) => (
          <i key={h} style={{ height: h }} />
        ))}
      </div>
      <ul>
        <li>robots.txt</li>
        <li>sitemap</li>
        <li>canonical</li>
      </ul>
    </div>
  )
}

function Portal({ ui, en }: { ui: string; en: boolean }) {
  if (ui !== 'portal') return null
  return (
    <ul className="ui-portal">
      <li>
        <b />
        {en ? 'File reviewed' : 'Expediente revisado'}
      </li>
      <li>
        <b />
        {en ? 'Monday note sent' : 'Nota del lunes enviada'}
      </li>
      <li>
        <b />
        {en ? 'Waiting on approval' : 'Espera aprobación'}
      </li>
    </ul>
  )
}

function Flow({ ui }: { ui: string }) {
  if (ui !== 'flow') return null
  return (
    <div className="ui-flow" aria-hidden="true">
      <span>Evento</span>
      <i />
      <span>Regla</span>
      <i />
      <span>Acción</span>
    </div>
  )
}

function Board({ ui, en }: { ui: string; en: boolean }) {
  if (ui !== 'board') return null
  return (
    <div className="ui-board">
      <p>128</p>
      <span>{en ? 'open items' : 'abiertos'}</span>
      <p>24 h</p>
      <span>{en ? 'typical reply' : 'respuesta habitual'}</span>
    </div>
  )
}
