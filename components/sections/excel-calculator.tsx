'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import { DiagnosticLink } from '@/components/sections/diagnostic-link'
import { downloadBlob } from '@/lib/cfdi/export-csv'
import { WORK_WEEKS, excelCost, group, parseAmount } from '@/lib/excel-cost'
import { excelCostPdf } from '@/lib/excel-cost-pdf'
import { track } from '@/lib/measure'

type Currency = 'MXN' | 'USD'

const LIMITS = { people: 200, hours: 60, MXN: 2000, USD: 200 } as const

/**
 * Todo se calcula en el navegador y las cifras no se envían a ninguna parte:
 * el evento de analítica solo dice que alguien usó la calculadora.
 * Cada moneda guarda su propio costo por hora, así no hace falta suponer un
 * tipo de cambio.
 */
export function ExcelCalculator({ en }: { en: boolean }) {
  const pathname = usePathname()
  const [people, setPeople] = useState('3')
  const [hours, setHours] = useState('8')
  const [currency, setCurrency] = useState<Currency>(en ? 'USD' : 'MXN')
  const [cost, setCost] = useState<Record<Currency, string>>({ MXN: '150', USD: '20' })
  const [fx, setFx] = useState('20.00')
  const sent = useRef(false)

  const used = () => {
    if (sent.current) return
    sent.current = true
    track('calculator_use', { location: 'calculadora-excel', page: pathname || '/' })
  }

  const result = excelCost({
    people: Math.round(parseAmount(people, LIMITS.people)),
    hours: parseAmount(hours, LIMITS.hours),
    costPerHour: parseAmount(cost[currency], LIMITS[currency]),
  })

  return (
    <div className="nv-calc">
      <div className="nv-calc-top">
        <h2 className="nv-h3">{en ? 'Your operation' : 'Tu operación'}</h2>
        <fieldset aria-label={en ? 'Currency' : 'Moneda'}>
          {(['MXN', 'USD'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={currency === item}
              onClick={() => {
                if (item === currency) return
                const parsedFx = Number(fx)
                const rateFx = Number.isFinite(parsedFx) && parsedFx > 0 ? parsedFx : 20
                const current = parseAmount(cost[currency], LIMITS[currency])
                const converted = item === 'USD' ? current / rateFx : current * rateFx
                setCost((prev) => ({
                  ...prev,
                  [item]: String(Math.round(converted * 100) / 100),
                }))
                setCurrency(item)
                used()
              }}
            >
              {item}
            </button>
          ))}
        </fieldset>
      </div>

      <Field
        id="xl-people"
        label={en ? 'People involved' : 'Personas involucradas'}
        value={people}
        max={LIMITS.people}
        onChange={(value) => {
          setPeople(value)
          used()
        }}
      />
      <Field
        id="xl-hours"
        label={en ? 'Weekly hours per person on manual consolidation and reports' : 'Horas semanales por persona en consolidación y reportes manuales'}
        value={hours}
        max={LIMITS.hours}
        step={0.5}
        onChange={(value) => {
          setHours(value)
          used()
        }}
      />
      <Field
        id="xl-cost"
        label={en ? `Average cost per hour (${currency})` : `Costo promedio por hora (${currency})`}
        value={cost[currency]}
        max={LIMITS[currency]}
        onChange={(value) => {
          setCost((prev) => ({ ...prev, [currency]: value }))
          used()
        }}
      />
      <Field
        id="xl-fx"
        label={en ? 'Exchange rate (MXN per USD)' : 'Tipo de cambio (MXN por USD)'}
        value={fx}
        max={100}
        step={0.01}
        onChange={(value) => {
          setFx(value)
          used()
        }}
      />

      <div className="nv-result">
        <dl aria-live="polite">
          <div className="nv-total">
            <dt>{en ? 'Estimated cost per year' : 'Costo estimado al año'}</dt>
            <dd>${group(result.costYear)} {currency}</dd>
          </div>
          <div>
            <dt>{en ? 'Estimated cost per month' : 'Costo estimado al mes'}</dt>
            <dd>${group(result.costMonth)} {currency}</dd>
          </div>
          <div>
            <dt>{en ? 'Hours lost per year' : 'Horas perdidas al año'}</dt>
            <dd>{group(result.hoursYear)} h</dd>
          </div>
        </dl>
        <p className="nv-fine">
          {en
            ? `Equal to ${group(result.workWeeks)} work weeks of 40 hours. Calculated over ${WORK_WEEKS} weeks a year.`
            : `Equivale a ${group(result.workWeeks)} semanas de trabajo de 40 horas. Se calcula con ${WORK_WEEKS} semanas al año.`}
        </p>
        <div className="nv-actions">
          <button
            type="button"
            className="pull-tab"
            onClick={() => {
              const rate = Number(fx)
              const bytes = excelCostPdf({
                en,
                people: Math.round(parseAmount(people, LIMITS.people)),
                hours: parseAmount(hours, LIMITS.hours),
                currency,
                costPerHour: parseAmount(cost[currency], LIMITS[currency]),
                fx: Number.isFinite(rate) && rate > 0 ? rate : 20,
                costYear: result.costYear,
                costMonth: result.costMonth,
                hoursYear: result.hoursYear,
                workWeeks: result.workWeeks,
              })
              const copy = new Uint8Array(bytes.byteLength)
              copy.set(bytes)
              downloadBlob(
                en ? 'excel-cost.pdf' : 'costo-excel.pdf',
                new Blob([copy], { type: 'application/pdf' })
              )
              used()
            }}
          >
            {en ? 'Download PDF' : 'Descargar PDF'}
          </button>
          <DiagnosticLink className="btn-primary" content="calculadora-excel">
            {en ? 'Find what to automate first' : 'Ver qué automatizar primero'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </DiagnosticLink>
          <AgendaCta className="nv-link" location="calculadora-excel">
            {en ? 'Talk to one of our Project Managers' : 'Hablar con uno de nuestros Project Managers'}
          </AgendaCta>
        </div>
      </div>
    </div>
  )
}

function Field({
  id,
  label,
  value,
  max,
  step = 1,
  onChange,
}: {
  id: string
  label: string
  value: string
  max: number
  step?: number
  onChange: (value: string) => void
}) {
  const parsed = parseAmount(value, max)
  return (
    <div className="nv-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => onChange(String(parsed))}
      />
      <input
        type="range"
        aria-label={label}
        min={0}
        max={max}
        step={step}
        value={parsed}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
