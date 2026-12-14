'use client'

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { DemoFrame } from './frame'
import { useSeen } from './use-seen'
import { useAutoPlay } from './use-auto'

/**
 * Tablero de ejemplo: selector de periodo, barras que se dibujan al entrar en
 * vista, una línea de meta y la lectura de cada barra con ratón, dedo o
 * teclado (flechas, Inicio, Fin). Ninguna cifra es de un cliente: todas son
 * de EJEMPLO y el marco lo dice.
 *
 * Las barras son HTML, no SVG: así cada una es una caja que se escala con
 * `transform` y el lector de la barra activa es texto real.
 */

export type BoardPreset = 'sales' | 'oee'

type Fmt = 'k' | 'pct'
interface Period {
  id: string
  short: { es: string; en: string }
  name: { es: string; en: string }
  labels: { es: string[]; en: string[] }
  values: number[]
  kpis: { k: { es: string; en: string }; v: string; d?: string; down?: boolean }[]
}
interface Preset {
  title: { es: string; en: string }
  series: { es: string; en: string }
  fmt: Fmt
  goal: number
  goalLabel: { es: string; en: string }
  max: number
  periods: Period[]
}

const MONTHS_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const PRESETS: Record<BoardPreset, Preset> = {
  sales: {
    title: { es: 'Tablero de ventas', en: 'Sales dashboard' },
    series: { es: 'Ventas', en: 'Revenue' },
    fmt: 'k',
    goal: 60,
    goalLabel: { es: 'meta', en: 'goal' },
    max: 80,
    periods: [
      {
        id: '7d',
        short: { es: '7d', en: '7d' },
        name: { es: 'Últimos 7 días', en: 'Last 7 days' },
        labels: {
          es: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'],
          en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },
        values: [21, 26, 24, 31, 29, 17, 14],
        kpis: [
          { k: { es: 'Ventas', en: 'Revenue' }, v: '$162K', d: '+4.1%' },
          { k: { es: 'Pedidos', en: 'Orders' }, v: '498', d: '+2.4%' },
          { k: { es: 'Ticket medio', en: 'Avg. ticket' }, v: '$325', d: '+1.7%' },
        ],
      },
      {
        id: '30d',
        short: { es: '30d', en: '30d' },
        name: { es: 'Últimos 30 días', en: 'Last 30 days' },
        labels: {
          es: ['s1', 's2', 's3', 's4', 's5'],
          en: ['w1', 'w2', 'w3', 'w4', 'w5'],
        },
        values: [44, 52, 49, 61, 38],
        kpis: [
          { k: { es: 'Ventas', en: 'Revenue' }, v: '$244K', d: '+6.3%' },
          { k: { es: 'Pedidos', en: 'Orders' }, v: '3,214', d: '+2.9%' },
          { k: { es: 'Ticket medio', en: 'Avg. ticket' }, v: '$319', d: '−0.8%', down: true },
        ],
      },
      {
        id: '12m',
        short: { es: '12m', en: '12m' },
        name: { es: 'Últimos 12 meses', en: 'Last 12 months' },
        labels: { es: MONTHS_ES, en: MONTHS_EN },
        values: [42, 48, 45, 53, 51, 58, 61, 59, 66, 71, 69, 78],
        kpis: [
          { k: { es: 'Ventas', en: 'Revenue' }, v: '$701K', d: '+8.2%' },
          { k: { es: 'Pedidos', en: 'Orders' }, v: '38,620', d: '+3.1%' },
          { k: { es: 'Ticket medio', en: 'Avg. ticket' }, v: '$321', d: '−1.4%', down: true },
        ],
      },
    ],
  },
  oee: {
    title: { es: 'Eficiencia de línea (OEE)', en: 'Line efficiency (OEE)' },
    series: { es: 'OEE', en: 'OEE' },
    fmt: 'pct',
    goal: 85,
    goalLabel: { es: 'meta', en: 'target' },
    max: 100,
    periods: [
      {
        id: 'turno',
        short: { es: 'Turnos', en: 'Shifts' },
        name: { es: 'Hoy, por turno', en: 'Today, by shift' },
        labels: { es: ['1.º', '2.º', '3.º'], en: ['1st', '2nd', '3rd'] },
        values: [82, 76, 69],
        kpis: [
          { k: { es: 'Disponibilidad', en: 'Availability' }, v: '88%' },
          { k: { es: 'Rendimiento', en: 'Performance' }, v: '91%' },
          { k: { es: 'Calidad', en: 'Quality' }, v: '96%' },
        ],
      },
      {
        id: 'semana',
        short: { es: 'Semana', en: 'Week' },
        name: { es: 'Esta semana', en: 'This week' },
        labels: {
          es: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
          en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        },
        values: [74, 79, 81, 77, 86, 72],
        kpis: [
          { k: { es: 'Disponibilidad', en: 'Availability' }, v: '86%' },
          { k: { es: 'Rendimiento', en: 'Performance' }, v: '93%' },
          { k: { es: 'Calidad', en: 'Quality' }, v: '97%' },
        ],
      },
      {
        id: 'mes',
        short: { es: '12m', en: '12m' },
        name: { es: 'Últimos 12 meses', en: 'Last 12 months' },
        labels: { es: MONTHS_ES, en: MONTHS_EN },
        values: [68, 70, 69, 73, 75, 74, 78, 77, 80, 82, 81, 84],
        kpis: [
          { k: { es: 'Disponibilidad', en: 'Availability' }, v: '89%' },
          { k: { es: 'Rendimiento', en: 'Performance' }, v: '92%' },
          { k: { es: 'Calidad', en: 'Quality' }, v: '97%' },
        ],
      },
    ],
  },
}

const fmt = (v: number, f: Fmt) => (f === 'k' ? `$${v}K` : `${v}%`)

export function PeriodBoard({ preset = 'sales', en, compact = false }: { preset?: BoardPreset; en: boolean; compact?: boolean }) {
  const p = PRESETS[preset]
  const lang = en ? 'en' : 'es'
  const [periodId, setPeriodId] = useState(p.periods[p.periods.length - 1]!.id)
  const period = p.periods.find((item) => item.id === periodId) ?? p.periods[0]!
  const n = period.values.length
  const [active, setActive] = useState<number | null>(null)
  const shown = active ?? n - 1
  const [ref, seen] = useSeen<HTMLDivElement>()
  const autoRef = useRef<HTMLDivElement>(null)
  const tick = useRef(0)
  // r7: el tablero recorre solo los puntos y cambia de periodo.
  useAutoPlay(autoRef, () => {
    tick.current += 1
    if (tick.current % 5 === 0) {
      setPeriodId((cur) => {
        const k = p.periods.findIndex((item) => item.id === cur)
        return p.periods[(k + 1) % p.periods.length]!.id
      })
      setActive(null)
      return
    }
    setActive((cur) => ((cur ?? n - 1) + 1) % n)
  }, 1700)
  const uid = useId()
  const labels = period.labels[lang]

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    setActive(Math.min(n - 1, Math.max(0, Math.floor(x * n))))
  }
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowRight: shown + 1, ArrowLeft: shown - 1, Home: 0, End: n - 1 }
    if (!(event.key in map)) return
    event.preventDefault()
    setActive(Math.min(n - 1, Math.max(0, map[event.key]!)))
  }

  const value = period.values[shown]!
  const vsGoal = value >= p.goal
  const reading = `${labels[shown]} · ${fmt(value, p.fmt)} · ${
    vsGoal ? (en ? 'at or above goal' : 'en meta o arriba') : en ? 'below goal' : 'bajo la meta'
  }`

  return (
    <DemoFrame
      en={en}
      compact={compact}
      frameRef={autoRef}
      title={en ? p.title.en : p.title.es}
      tools={
        <div className="r5-seg r7-ind-group" aria-label={en ? 'Period' : 'Periodo'}>
          {p.periods.map((item) => (
            <span
              key={item.id}
              className="r7-ind"
              data-on={item.id === periodId ? '' : undefined}
              onClick={() => {
                setPeriodId(item.id)
                setActive(null)
              }}
            >
              {item.short[lang]}
            </span>
          ))}
        </div>
      }
    >
      <p className="r5-board-period">{period.name[lang]}</p>
      {!compact ? (
        <dl className="r5-kpis">
          {period.kpis.map((kpi) => (
            <div key={kpi.k.es}>
              <dt>{kpi.k[lang]}</dt>
              <dd>
                <strong key={`${periodId}-v`} className="r5-swap">
                  {kpi.v}
                </strong>
                {kpi.d ? (
                  <span className={kpi.down ? 'r5-delta r5-delta-down' : 'r5-delta'}>
                    <span aria-hidden="true">{kpi.down ? '↓' : '↑'}</span> {kpi.d}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div
        ref={ref}
        className="r5-chart"
        data-state={seen}
        role="group"
        tabIndex={0}
        aria-roledescription={en ? 'chart' : 'gráfica'}
        aria-label={`${p.series[lang]}, ${period.name[lang]}. ${
          en ? 'Use the arrow keys to read each bar.' : 'Usa las flechas para leer cada barra.'
        }`}
        aria-describedby={`${uid}-read`}
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setActive(null)}
        onKeyDown={onKey}
        style={{ ['--n' as string]: n }}
      >
        <span className="r5-goal" style={{ ['--y' as string]: String(p.goal / p.max) }} aria-hidden="true">
          <span>
            {p.goalLabel[lang]} {fmt(p.goal, p.fmt)}
          </span>
        </span>
        {period.values.map((v, i) => (
          <span
            key={`${periodId}-${i}`}
            className="r5-bar"
            data-on={i === shown ? '' : undefined}
            data-low={v < p.goal ? '' : undefined}
            aria-hidden="true"
            style={{ ['--i' as string]: i }}
          >
            <i style={{ transform: `scaleY(${(v / p.max).toFixed(3)})` }} />
            <small>{labels[i]}</small>
          </span>
        ))}
        <span
          className="r5-tip"
          aria-hidden="true"
          style={{ left: `${((shown + 0.5) / n) * 100}%`, ['--y' as string]: (value / p.max).toFixed(3) }}
          data-edge={shown === 0 ? 'l' : shown === n - 1 ? 'r' : undefined}
        >
          <b>{labels[shown]}</b> {fmt(value, p.fmt)}
        </span>
      </div>
      <p id={`${uid}-read`} className="r5-reading" aria-live="polite">
        {reading}
      </p>
    </DemoFrame>
  )
}
