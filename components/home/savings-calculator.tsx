'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { track } from '@vercel/analytics'
import { pushDataLayer } from '@/lib/datalayer'
import { track as trackEvent } from '@/lib/measure'

/**
 * Estimación con los datos que escribe el visitante.
 * No es un ahorro medido. El evento calculator_use sale una vez por sesión,
 * en el primer cambio, no al pintar.
 */
export function SavingsCalculator({ en }: { en: boolean }) {
  const pathname = usePathname()
  const [hours, setHours] = useState('20')
  const [people, setPeople] = useState('2')
  const [rate, setRate] = useState(en ? '10' : '150')
  const sent = useRef(false)

  const hoursYear = clamp(hours, 168) * clamp(people, 500) * 52
  const moneyYear = hoursYear * clamp(rate, 100000)
  // Sin Intl: el agrupado de es-MX depende de la versión de ICU/CLDR del
  // motor (ICU 66 pinta «2080», Node «2,080»), así que el HTML del servidor
  // no casaba con el primer render del cliente — error #418 de hidratación y
  // el árbol remontado. MXN y USD se escriben igual: «$» y comas.
  const money = `$${group(moneyYear)}`
  const hoursLabel = group(hoursYear)

  const onEdit = () => {
    if (sent.current) return
    try {
      if (sessionStorage.getItem('calculator_use') === '1') {
        sent.current = true
        return
      }
      sessionStorage.setItem('calculator_use', '1')
    } catch {
      /* modo privado: el ref basta para esta carga */
    }
    sent.current = true
    const page = pathname || '/'
    trackEvent('calculator_use', { location: 'calculadora', page })
  }

  const agenda = `${en ? '/en' : '/es'}/agenda?utm_content=calculadora`

  return (
    <section className="saas-section calc" aria-labelledby="calc-title">
      <div className="calc-copy">
        <h2 id="calc-title">{en ? 'Estimate the freed time' : 'Calcula tu ahorro'}</h2>
        <p>
          {en
            ? 'An estimate from your figures; the real saving is confirmed by measuring.'
            : 'Estimación con tus datos; el ahorro real se confirma midiendo.'}
        </p>
      </div>
      <form className="calc-form" onSubmit={(event) => event.preventDefault()}>
        <Field
          id="calc-hours"
          label={en ? 'Manual hours per week' : 'Horas manuales por semana'}
          value={hours}
          min={0}
          max={80}
          step={1}
          onChange={(value) => {
            setHours(value)
            onEdit()
          }}
        />
        <Field
          id="calc-people"
          label={en ? 'People involved' : 'Personas involucradas'}
          value={people}
          min={0}
          max={40}
          step={1}
          onChange={(value) => {
            setPeople(value)
            onEdit()
          }}
        />
        <Field
          id="calc-rate"
          label={en ? 'Cost per hour (USD)' : 'Costo por hora (MXN)'}
          value={rate}
          min={0}
          max={en ? 80 : 800}
          step={en ? 1 : 10}
          onChange={(value) => {
            setRate(value)
            onEdit()
          }}
        />
        <div className="calc-out" aria-live="polite">
          <p>
            <strong>{hoursLabel}</strong>
            <span>{en ? 'hours a year freed' : 'horas al año liberadas'}</span>
          </p>
          <p>
            <strong>{money}</strong>
            <span>{en ? 'dollars a year' : 'pesos al año'}</span>
          </p>
        </div>
        <a
          className="btn-primary"
          href={agenda}
          onClick={() => {
            const page = pathname || '/'
            track('agenda_click', { page, location: 'calculadora' })
            pushDataLayer({ event: 'schedule_click', page, location: 'calculadora' })
          }}
        >
          {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </form>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  id: string
  label: string
  value: string
  min: number
  max: number
  step: number
  onChange: (value: string) => void
}) {
  const numeric = Number(value)
  const rangeValue = Number.isFinite(numeric) ? Math.min(max, Math.max(min, numeric)) : min
  return (
    <div className="calc-field">
      <label className="calc-field-top" htmlFor={id}>
        <span>{label}</span>
        <input
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <input
        className="calc-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={rangeValue}
        aria-label={label}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

function clamp(value: string, max: number) {
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.min(n, max)
}

/** Entero con separador de miles fijo: idéntico en servidor y cliente. */
function group(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
