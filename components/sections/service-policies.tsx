'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { getServicePolicies, getExecutiveQuotes } from '@/data/policies'

const QUOTE_FOR = [3, 0, 1, 2] as const
const CYCLE_MS = 8_000

export function ServicePolicies({ en }: { en: boolean }) {
  const locale = en ? 'en' : 'es'
  const policies = getServicePolicies(locale)
  const quotes = getExecutiveQuotes(locale)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (paused) return
    if (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((a) => (a + 1) % 4), CYCLE_MS)
    return () => clearInterval(id)
  }, [paused, active])

  useEffect(() => {
    const el = progressRef.current
    if (!el) return
    if (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.animation = 'none'
    void el.offsetWidth
    el.style.animation = ''
  }, [active])

  return (
    <section
      id="politicas-de-servicio"
      className="founder-band"
      aria-labelledby="policies-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="founder-stage">
        <p className="founder-kicker">
          {en ? 'Direct from the Founder & CEO' : 'Palabra del Fundador y Director General'}
        </p>
        <h2 id="policies-heading" className="founder-heading">
          {en
            ? 'How We Work & Service Policies'
            : 'Nuestra filosofía y políticas de servicio'}
        </h2>

        <div className="founder-body">
          <div className="founder-tabs" role="tablist" aria-label={en ? 'Service policies' : 'Políticas de servicio'}>
            {policies.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                className="founder-tab"
                data-active={i === active ? '' : undefined}
                aria-selected={i === active}
                aria-controls="founder-panel"
                onClick={() => { setActive(i); setPaused(true) }}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
              >
                <span className="founder-tab-num">{p.number}</span>
                <span className="founder-tab-title">{p.title}</span>
                {i === active && !paused && (
                  <span ref={progressRef} className="founder-tab-progress" />
                )}
              </button>
            ))}
          </div>

          <div id="founder-panel" className="founder-panel" role="tabpanel">
            <div className="founder-slides">
              {policies.map((p, i) => {
                const q = quotes[QUOTE_FOR[i]]
                return (
                  <div
                    key={p.id}
                    className="founder-slide"
                    data-active={i === active ? '' : undefined}
                    aria-hidden={i !== active}
                  >
                    <blockquote className="founder-blockquote">
                      <p>{q.text}</p>
                    </blockquote>
                    <p className="founder-detail">{p.detail}</p>
                  </div>
                )
              })}
            </div>

            <div className="founder-attr">
              <Image
                src="/carlos-anaya-ruiz-bn.webp"
                alt={quotes[0].author}
                width={48}
                height={48}
                className="founder-portrait"
              />
              <div>
                <strong>{quotes[0].author}</strong>
                <span>{quotes[0].role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
