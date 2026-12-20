'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Ronda 10 — pila de «modelos» como en la referencia de Carlos: pastillas
 * apiladas en vertical, la elegida al centro con borde de luz y flechas a los
 * lados; las de los extremos, tenues. Marcas genéricas dibujadas aquí (sin
 * logotipos de terceros). Rota sola en vista; clic para elegir.
 */
type Pill = { id: string; label: string; mark: 'ring' | 'spark' | 'acme' | 'hex' | 'wave' }

function Mark({ kind }: { kind: Pill['mark'] }) {
  switch (kind) {
    case 'ring':
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" fill="none" stroke="#e5e7eb" strokeWidth="2.2" />
          <circle cx="10" cy="10" r="2.2" fill="#e5e7eb" />
        </svg>
      )
    case 'spark':
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 2.5l1.9 5.6 5.6 1.9-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9z" fill="url(#r10sp)" />
          <defs>
            <linearGradient id="r10sp" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#60a5fa" />
              <stop offset="1" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
      )
    case 'hex':
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 2.5l6.5 3.75v7.5L10 17.5l-6.5-3.75v-7.5z" fill="none" stroke="#34d399" strokeWidth="2" />
        </svg>
      )
    case 'wave':
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2.5 11c2-4 4-4 5 0s3 4 5 0 3.5-4 5 0" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="7" fill="#14132b" />
          <path d="M5.6 18.6 11 5.4h2l-2.2 5.6-3 7.6z" fill="#ff8a4c" />
          <path d="M13 5.4 18.4 18.6h-3.2l-1.1-2.9h-3.3l.9-2.4h1.5L11.9 10l1.1-4.6z" fill="#c084fc" />
          <circle cx="18.2" cy="6.2" r="1.6" fill="#e5488a" />
        </svg>
      )
  }
}

export function PillStack({ en, title, className = '' }: { en: boolean; title: string; className?: string }) {
  const items: Pill[] = [
    { id: 'a', label: en ? 'Model A' : 'Modelo A', mark: 'ring' },
    { id: 'b', label: en ? 'Model B' : 'Modelo B', mark: 'spark' },
    { id: 'acme', label: en ? 'Ops assistant' : 'Asistente operativo', mark: 'acme' },
    { id: 'c', label: en ? 'Model C' : 'Modelo C', mark: 'hex' },
    { id: 'd', label: en ? 'Voice model' : 'Modelo de voz', mark: 'wave' },
  ]
  const [sel, setSel] = useState(2)
  const [held, setHeld] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || held) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setSel((s) => (s + 1) % items.length), 2600)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [held, items.length])
  return (
    <div ref={ref} className={'r10-pills r9-spot ' + className}>
      <p className="r9-picker-title">{title}</p>
      <div className="r10-pills-stack" role="radiogroup" aria-label={title}>
        {items.map((it, i) => {
          let off = i - sel
          if (off > 2) off -= items.length
          if (off < -2) off += items.length
          return (
            <button
              key={it.id}
              type="button"
              role="radio"
              aria-checked={off === 0}
              tabIndex={off === 0 ? 0 : -1}
              className="r10-pill"
              data-off={off}
              onClick={() => {
                setSel(i)
                setHeld(true)
              }}
            >
              <span className="r10-pill-mark">
                <Mark kind={it.mark} />
              </span>
              <span>{it.label}</span>
            </button>
          )
        })}
        <i className="r10-arrow r10-arrow-l" aria-hidden="true" />
        <i className="r10-arrow r10-arrow-r" aria-hidden="true" />
      </div>
    </div>
  )
}
