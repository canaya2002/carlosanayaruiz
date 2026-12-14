'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'

export interface TimelineRole {
  id: string
  period: string
  /** Año de inicio, para la marca del eje. */
  year: string
  location: string
  position: string
  company: string
  description: string
  highlights: string[]
  technologies: string[]
}

/**
 * La trayectoria como línea de tiempo navegable. Pestañas WAI-ARIA
 * (flechas, Inicio/Fin; en teléfono el carril se desliza con el dedo), y
 * TODOS los paneles están en el HTML servido: los no elegidos van con
 * `hidden`, así que el texto existe para un crawler y para una visita sin
 * JS (que ve el primero). Sin afirmaciones nuevas: cada línea sale de
 * `data/experience.ts`.
 */
export function RoleTimeline({
  roles,
  label,
  prev,
  next,
}: {
  roles: TimelineRole[]
  label: string
  prev: string
  next: string
}) {
  const [active, setActive] = useState(0)
  const base = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const go = (i: number) => {
    const n = (i + roles.length) % roles.length
    setActive(n)
    tabs.current[n]?.focus()
    tabs.current[n]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') go(active + 1)
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') go(active - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(roles.length - 1)
    else return
    e.preventDefault()
  }

  return (
    <div className="rt">
      <div className="rt-rail">
        <div className="rt-tabs" role="tablist" aria-label={label} aria-orientation="vertical">
          {roles.map((r, i) => (
            <button
              key={r.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              id={`${base}-t${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${base}-p${i}`}
              tabIndex={i === active ? 0 : -1}
              className="rt-tab"
              onClick={() => setActive(i)}
              onKeyDown={onKey}
            >
              <span className="rt-dot" aria-hidden="true" />
              <span className="rt-year">{r.year}</span>
              <span className="rt-pos">{r.position}</span>
              <span className="rt-co">{r.company}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rt-panels">
        {roles.map((r, i) => (
          <section
            key={r.id}
            id={`${base}-p${i}`}
            role="tabpanel"
            aria-labelledby={`${base}-t${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="rt-panel"
          >
            <p className="rt-meta">
              {r.period} · {r.location}
            </p>
            <h3 className="rt-title">{r.position}</h3>
            <p className="rt-company">{r.company}</p>
            <p className="rt-desc">{r.description}</p>
            {r.highlights.length > 0 ? (
              <ul className="rt-highlights">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
            {r.technologies.length > 0 ? <p className="rt-stack">{r.technologies.join(' · ')}</p> : null}
            <p className="rt-nav">
              <button
                type="button"
                className="rt-step"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label={roles[i - 1] ? `${prev}: ${roles[i - 1].position}, ${roles[i - 1].year}` : prev}
              >
                ← {roles[i - 1]?.year ?? ''}
              </button>
              <span className="rt-count" aria-hidden="true">
                {i + 1} / {roles.length}
              </span>
              <button
                type="button"
                className="rt-step"
                onClick={() => go(active + 1)}
                disabled={active === roles.length - 1}
                aria-label={roles[i + 1] ? `${next}: ${roles[i + 1].position}, ${roles[i + 1].year}` : next}
              >
                {roles[i + 1]?.year ?? ''} →
              </button>
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
