'use client'

import { useAutoPlay } from './use-auto'
import { Children, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/**
 * Pestañas accesibles (patrón ARIA «tabs» con activación automática): Tab
 * entra a la pestaña activa, flechas izquierda/derecha cambian, Inicio y Fin
 * van a los extremos. Los paneles vienen del SERVIDOR como hijos, así que todo
 * su contenido está en el HTML servido: las pestañas solo muestran y ocultan.
 * Sin JavaScript se ven todos los paneles (ver `.r5-tabs-nojs` en el CSS).
 *
 * `ids`: si la URL trae `#id` de un panel, se abre ese. Hay enlaces internos
 * que apuntan a esos anclajes y no pueden caer en un panel oculto.
 */
export function Tabs({
  label,
  tabs,
  children,
  className = '',
}: {
  label: string
  tabs: { id: string; label: ReactNode }[]
  children: ReactNode
  className?: string
}) {
  const panels = Children.toArray(children)
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  // r7: las pestañas cambian solas mientras el bloque está a la vista.
  useAutoPlay(rootRef, () => setActive((a) => (a + 1) % Math.max(1, tabs.length)), 4200)

  useEffect(() => {
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      const i = tabs.findIndex((tab) => tab.id === hash)
      if (i >= 0) setActive(i)
    }
    const frame = requestAnimationFrame(() => {
      setReady(true)
      fromHash()
    })
    window.addEventListener('hashchange', fromHash)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', fromHash)
    }
  }, [tabs])

  const go = (i: number) => {
    const n = tabs.length
    const next = (i + n) % n
    setActive(next)
    refs.current[next]?.focus()
  }
  const onKey = (event: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 }
    if (!(event.key in map)) return
    event.preventDefault()
    go(map[event.key]!)
  }

  return (
    <div ref={rootRef} className={`r5-tabs ${ready ? '' : 'r5-tabs-nojs'} ${className}`}>
      <div className="r5-tablist" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-controls={`${base}-p${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
        <span className="r5-tab-ink" aria-hidden="true" style={{ ['--i' as string]: active, ['--n' as string]: tabs.length }} />
      </div>
      {panels.map((panel, i) => (
        <div
          key={tabs[i]?.id ?? i}
          role="tabpanel"
          id={`${base}-p${i}`}
          aria-labelledby={`${base}-t${i}`}
          tabIndex={0}
          hidden={ready ? i !== active : false}
          className="r5-tabpanel"
          data-panel={tabs[i]?.id}
        >
          {panel}
        </div>
      ))}
    </div>
  )
}
