'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import { track as trackEvent } from '@/lib/measure'

/**
 * Estimación con los datos que escribe el visitante. NO es un ahorro medido y
 * no promete retorno: lo dice en pantalla, con la fórmula y los supuestos a la
 * vista. El evento calculator_use sale una vez por sesión, en el primer cambio.
 *
 * Sin Intl a propósito: el agrupado de miles depende de la versión de ICU del
 * motor y el HTML del servidor dejaba de casar con el cliente (#418).
 */

type Currency = 'MXN' | 'USD'
type PresetId = 'invoicing' | 'reports' | 'data' | 'whatsapp' | 'custom'

/** Tipo de cambio por omisión, editable en pantalla. */
const USD_MXN_DEFAULT = 20

const PRESETS: {
  id: Exclude<PresetId, 'custom'>
  es: string
  en: string
  hours: number
  people: number
  rate: number
}[] = [
  { id: 'invoicing', es: 'Facturación', en: 'Invoicing', hours: 6, people: 2, rate: 70 },
  { id: 'reports', es: 'Reportes', en: 'Reporting', hours: 5, people: 3, rate: 75 },
  { id: 'data', es: 'Captura de datos', en: 'Data entry', hours: 10, people: 2, rate: 65 },
  { id: 'whatsapp', es: 'Atención por WhatsApp', en: 'WhatsApp support', hours: 12, people: 2, rate: 50 },
]

const COST = {
  MXN: { min: 50, max: 1500, step: 10, def: 150 },
  USD: { min: 3, max: 100, step: 1, def: 20 },
}

export function SavingsCalculator({
  en,
  idPrefix = 'calc',
  location = 'calculadora',
  sectionId,
  className = '',
}: {
  en: boolean
  /** Prefijo de los `id` internos: dos calculadoras no pueden compartirlos. */
  idPrefix?: string
  /** El `location` del clic de agenda (GA4). En la portada, «calculadora». */
  location?: string
  /** Ancla de la sección (selector de `HydrateNear` fuera de la portada). */
  sectionId?: string
  className?: string
}) {
  const pathname = usePathname()
  const [preset, setPreset] = useState<PresetId>('data')
  const [hours, setHours] = useState(10)
  const [people, setPeople] = useState(2)
  const [rate, setRate] = useState(65)
  const [currency, setCurrency] = useState<Currency>(en ? 'USD' : 'MXN')
  const [cost, setCost] = useState(en ? COST.USD.def : COST.MXN.def)
  const [weeks, setWeeks] = useState<48 | 52>(48)
  const [fx, setFx] = useState('20.00')
  const sent = useRef(false)

  const hoursYear = hours * people * weeks * (rate / 100)
  const moneyYear = hoursYear * cost
  const fte = hoursYear / (40 * weeks)

  const onEdit = () => {
    if (sent.current) return
    sent.current = true
    try {
      if (sessionStorage.getItem('calculator_use') === '1') return
      sessionStorage.setItem('calculator_use', '1')
    } catch {
      /* modo privado: el ref basta para esta carga */
    }
    trackEvent('calculator_use', { location: 'calculadora', page: pathname || '/' })
  }

  const change = (set: (value: number) => void, value: number, custom = true) => {
    set(value)
    if (custom) setPreset('custom')
    onEdit()
  }

  const choosePreset = (id: PresetId) => {
    const p = PRESETS.find((item) => item.id === id)
    setPreset(id)
    if (p) {
      setHours(p.hours)
      setPeople(p.people)
      setRate(p.rate)
    }
    onEdit()
  }

  const switchCurrency = (next: Currency) => {
    if (next === currency) return
    const range = COST[next]
    const parsedFx = Number(fx)
    const rateFx = Number.isFinite(parsedFx) && parsedFx > 0 ? parsedFx : USD_MXN_DEFAULT
    const converted = next === 'USD' ? cost / rateFx : cost * rateFx
    const snapped = Math.round(converted / range.step) * range.step
    setCost(Math.min(range.max, Math.max(range.min, snapped)))
    setCurrency(next)
    onEdit()
  }

  const people_ = en ? (people === 1 ? 'person' : 'people') : people === 1 ? 'persona' : 'personas'
  const range = COST[currency]

  return (
    <section id={sectionId} className={`pv-section pv-calc ${className}`} aria-labelledby={`${idPrefix}-title`}>
      <header className="pv-head pv-head-center">
        <p className="pv-eyebrow">{en ? 'Savings estimate' : 'Estimación de ahorro'}</p>
        <h2 id={`${idPrefix}-title`} className="pv-h2">
          {en ? 'How much time could you free up?' : '¿Cuánto tiempo podrías liberar?'}
        </h2>
        <p className="pv-lead">
          {en
            ? 'Pick a process, adjust it to your team, and see an honest estimate. The real saving is confirmed by measuring.'
            : 'Elige un proceso, ajústalo a tu equipo y ve una estimación honesta. El ahorro real se confirma midiendo.'}
        </p>
      </header>

      <div className="pv-calc-body">
        <form className="pv-calc-panel" onSubmit={(event) => event.preventDefault()}>
          <fieldset className="pv-calc-presets">
            <legend>{en ? 'Process type' : 'Tipo de proceso'}</legend>
            <div className="pv-seg pv-seg-wrap">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={preset === p.id}
                  onClick={() => choosePreset(p.id)}
                >
                  {en ? p.en : p.es}
                </button>
              ))}
              <button type="button" aria-pressed={preset === 'custom'} onClick={() => setPreset('custom')}>
                {en ? 'Custom' : 'Personalizado'}
              </button>
            </div>
          </fieldset>

          <Slider
            id={`${idPrefix}-hours`}
            label={en ? 'Manual hours per person, per week' : 'Horas manuales por persona, por semana'}
            value={hours}
            min={1}
            max={40}
            step={1}
            format={(v) => `${v} h`}
            onChange={(v) => change(setHours, v)}
          />
          <Slider
            id={`${idPrefix}-people`}
            label={en ? 'People doing it' : 'Personas que lo hacen'}
            value={people}
            min={1}
            max={50}
            step={1}
            format={(v) => String(v)}
            onChange={(v) => change(setPeople, v)}
          />
          <Slider
            id={`${idPrefix}-rate`}
            label={en ? 'Share actually automated' : 'Parte que realmente se automatiza'}
            hint={en ? 'Rarely 100%: exceptions stay human.' : 'Casi nunca es 100%: las excepciones siguen siendo humanas.'}
            value={rate}
            min={20}
            max={90}
            step={5}
            format={(v) => `${v}%`}
            onChange={(v) => change(setRate, v)}
          />

          <div className="pv-calc-cost">
            <div className="pv-calc-cost-head">
              <span id={`${idPrefix}-currency-label`}>{en ? 'Currency' : 'Moneda'}</span>
              <div className="pv-seg" role="group" aria-labelledby={`${idPrefix}-currency-label`}>
                {(['MXN', 'USD'] as const).map((c) => (
                  <button key={c} type="button" aria-pressed={currency === c} onClick={() => switchCurrency(c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <Slider
              id={`${idPrefix}-cost`}
              label={en ? `Loaded cost per hour (${currency})` : `Costo por hora con prestaciones (${currency})`}
              value={cost}
              min={range.min}
              max={range.max}
              step={range.step}
              format={(v) => `$${group(v)}`}
              onChange={(v) => change(setCost, v, false)}
            />
            <label className="pv-calc-fx" htmlFor={`${idPrefix}-fx`}>
              <span>{en ? 'Exchange rate (MXN per USD)' : 'Tipo de cambio (MXN por USD)'}</span>
              <input
                id={`${idPrefix}-fx`}
                type="number"
                inputMode="decimal"
                min={1}
                max={100}
                step={0.01}
                value={fx}
                onChange={(event) => {
                  setFx(event.target.value)
                  onEdit()
                }}
                onBlur={() => {
                  const next = Number(fx)
                  setFx((Number.isFinite(next) ? Math.min(100, Math.max(1, next)) : USD_MXN_DEFAULT).toFixed(2))
                }}
              />
            </label>
          </div>

          <div className="pv-calc-weeks">
            <span id={`${idPrefix}-weeks-label`}>{en ? 'Working weeks per year' : 'Semanas laborables al año'}</span>
            <div className="pv-seg" role="group" aria-labelledby={`${idPrefix}-weeks-label`}>
              {([48, 52] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={weeks === w}
                  onClick={() => {
                    setWeeks(w)
                    onEdit()
                  }}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="pv-calc-result">
          <div className="pv-calc-layer pv-calc-layer-2" aria-hidden="true" />
          <div className="pv-calc-layer pv-calc-layer-1" aria-hidden="true" />
          <div className="pv-calc-card" aria-live="polite">
            <span className="pv-calc-glare" aria-hidden="true" />
            <p className="pv-calc-kicker">{en ? 'Estimated per year' : 'Estimado al año'}</p>
            <div className="pv-calc-big">
              <CountUp value={hoursYear} format={(v) => group(v)} />
              <span>{en ? 'hours freed' : 'horas liberadas'}</span>
            </div>
            <dl className="pv-calc-stats">
              <div>
                <dt>{en ? `Value (${currency})` : `Valor (${currency})`}</dt>
                <dd>
                  <CountUp value={moneyYear} format={(v) => `$${group(v)}`} />
                </dd>
              </div>
              <div>
                <dt>{en ? 'Full-time equivalent' : 'Equivalente a tiempo completo'}</dt>
                <dd>
                  <CountUp value={fte} format={(v) => v.toFixed(2)} />
                  <small> FTE</small>
                </dd>
              </div>
            </dl>
            <HoursChart hoursYear={hoursYear} en={en} />
            <p className="pv-calc-formula">
              <span>{en ? 'Formula' : 'Fórmula'}</span>
              <code>
                {hours} h × {people} {people_} × {weeks} {en ? 'wks' : 'sem'} × {rate}% = {group(hoursYear)} h
              </code>
            </p>
            <AgendaCta className="btn-primary pv-calc-cta" location={location}>
              {en ? 'Get your free first version' : 'Pide tu primera versión sin costo'}
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </AgendaCta>
            <p className="pv-calc-sub">
              {en
                ? 'Built on your real process in 5 business days. Closed price only if you like it.'
                : 'Construida sobre tu proceso real en 5 días hábiles. Precio cerrado solo si te gusta.'}
            </p>
          </div>
        </div>
      </div>

      <details suppressHydrationWarning className="pv-calc-assume">
        <summary>{en ? 'Assumptions behind the estimate' : 'Supuestos de la estimación'}</summary>
        <ul>
          <li>
            {en
              ? `Exchange rate used when switching currency: 1 USD = ${Number(fx) > 0 ? Number(fx).toFixed(2) : '20.00'} MXN. You can edit it.`
              : `Tipo de cambio al cambiar de moneda: 1 USD = ${Number(fx) > 0 ? Number(fx).toFixed(2) : '20.00'} MXN. Puedes editarlo.`}
          </li>
          <li>
            {en
              ? 'A full-time equivalent is 40 hours a week for the selected working weeks.'
              : 'Un equivalente a tiempo completo son 40 horas a la semana durante las semanas elegidas.'}
          </li>
          <li>
            {en
              ? 'Presets are typical starting points, not measurements of your business.'
              : 'Los presets son puntos de partida típicos, no mediciones de tu negocio.'}
          </li>
          <li>
            {en
              ? 'It is an estimate, not a promise of savings or payback. The real figure comes from measuring the process before and after.'
              : 'Es una estimación, no una promesa de ahorro ni de retorno. La cifra real sale de medir el proceso antes y después.'}
          </li>
        </ul>
      </details>
    </section>
  )
}

function Slider({
  id,
  label,
  hint,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  id: string
  label: string
  hint?: string
  value: number
  min: number
  max: number
  step: number
  format: (value: number) => string
  onChange: (value: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="pv-slider" style={{ ['--pct' as string]: `${pct}%` }}>
      <div className="pv-slider-top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format(value)}</output>
      </div>
      <div className="pv-slider-rail">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={format(value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <span className="pv-slider-bubble" aria-hidden="true">
          {format(value)}
        </span>
      </div>
      <div className="pv-slider-scale" aria-hidden="true">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="pv-slider-hint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

/** Cuenta del valor anterior al nuevo en 520 ms. Con movimiento reducido, salta. */
function CountUp({ value, format }: { value: number; format: (value: number) => string }) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    const start = from.current
    if (start === value) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = value
      const frame = requestAnimationFrame(() => setShown(value))
      return () => cancelAnimationFrame(frame)
    }
    const t0 = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / 520))
      const eased = 1 - (1 - p) ** 3
      const current = start + (value - start) * eased
      from.current = current
      setShown(current)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return <strong className="pv-num">{format(shown)}</strong>
}

/** Entero con separador de miles fijo: idéntico en servidor y cliente. */
function group(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/** Techo «redondo» de la escala: 1, 2 o 5 × 10ⁿ. */
function niceCeil(value: number) {
  if (value <= 0) return 10
  const exp = 10 ** Math.floor(Math.log10(value))
  const f = value / exp
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * exp
}

/**
 * Horas liberadas ACUMULADAS mes a mes: la misma estimación repartida en doce
 * meses, nada más. La escala salta entre techos redondos, así que las barras
 * crecen o encogen con los controles. Solo `transform: scaleY`.
 */
function HoursChart({ hoursYear, en }: { hoursYear: number; en: boolean }) {
  const top = niceCeil(hoursYear)
  const months = en
    ? ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
    : ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
  const perMonth = hoursYear / 12
  return (
    <figure className="pv-calc-chart">
      <figcaption>
        <span>{en ? 'Cumulative hours freed, by month' : 'Horas liberadas acumuladas, por mes'}</span>
        <b>
          ≈ {group(perMonth)} h/{en ? 'mo' : 'mes'}
        </b>
      </figcaption>
      <div className="pv-calc-bars" aria-hidden="true">
        <span className="pv-calc-axis">{group(top)} h</span>
        {months.map((m, i) => (
          <span key={`${m}-${i}`} className="pv-calc-bar">
            <i style={{ transform: `scaleY(${Math.max(0.02, (perMonth * (i + 1)) / top).toFixed(4)})`, transitionDelay: `${i * 18}ms` }} />
            <small>{m}</small>
          </span>
        ))}
      </div>
    </figure>
  )
}
