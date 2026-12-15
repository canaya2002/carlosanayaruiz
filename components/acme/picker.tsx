'use client'

import { useEffect, useRef, useState } from 'react'
import { Av, PEOPLE, type PersonId } from './acme'

/**
 * Selector apilado de perfiles (referencia de Carlos): la fila elegida al
 * frente, nítida y con el radio verde; las de atrás, desenfocadas y tenues.
 * Cambia sola cada 2.8 s mientras está en vista y responde al clic. Con
 * movimiento reducido no rota.
 */
export function ProfilePicker({ ids, en, title, className = '' }: { ids: PersonId[]; en: boolean; title: string; className?: string }) {
  const [sel, setSel] = useState(1)
  const [held, setHeld] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || held) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer)
      if (e.isIntersecting) timer = window.setInterval(() => setSel((s) => (s + 1) % ids.length), 2800)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [held, ids.length])
  return (
    <div ref={ref} className={'r9-picker r9-spot ' + className}>
      <p className="r9-picker-title">{title}</p>
      <div className="r9-picker-stack" role="radiogroup" aria-label={title}>
        {ids.map((id, i) => {
          const off = i - sel
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={off === 0}
              tabIndex={off === 0 ? 0 : -1}
              className="r9-picker-row"
              data-off={Math.max(-2, Math.min(2, off))}
              onClick={() => {
                setSel(i)
                setHeld(true)
              }}
            >
              <Av id={id} size={34} />
              <span>
                <b>{PEOPLE[id].name}</b>
                <small>{en ? PEOPLE[id].en : PEOPLE[id].es}</small>
              </span>
              <i className="r9-radio" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
