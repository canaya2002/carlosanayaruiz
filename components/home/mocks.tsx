'use client'
import { AcmeMark, AvStack, Av } from '@/components/acme/acme'

import { useState } from 'react'

/**
 * Maquetas ilustrativas de la portada. Todo es marcado + SVG en línea: cero
 * JavaScript, cero imágenes y cero librerías de gráficas. Las cifras son de
 * EJEMPLO y cada maqueta lleva su rótulo «Ejemplo ilustrativo» visible.
 */

type Lang = 'es' | 'en'

function linePath(values: number[], w: number, h: number, pad = 2) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const step = (w - pad * 2) / (values.length - 1)
  return values
    .map((v, i) => {
      const x = pad + i * step
      const y = pad + (h - pad * 2) * (1 - (v - min) / span)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

function Spark({ values, tone = 'brand' }: { values: number[]; tone?: 'brand' | 'good' | 'warn' }) {
  const d = linePath(values, 96, 28)
  return (
    <svg className={`pv-spark pv-spark-${tone}`} viewBox="0 0 96 28" aria-hidden="true" focusable="false">
      <path d={`${d} L94 28 L2 28 Z`} className="pv-spark-fill" />
      <path d={d} className="pv-spark-line" />
    </svg>
  )
}

function Caption({ lang }: { lang: Lang }) {
  return <p className="pv-illustrative">{lang === 'en' ? 'Example interface · Distribuidora del Bajío' : 'Interfaz de ejemplo · Distribuidora del Bajío'}</p>
}

function Chrome({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="pv-mock-bar">
      <span className="pv-mock-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <AcmeMark size={18} className="r9-bar-mark" />
      <strong>{title}</strong>
      <AvStack ids={['ana', 'mei', 'marco']} more={3} size={20} className="r9-bar-team" />
      {badge ? <em className="pv-pill pv-pill-good">{badge}</em> : null}
    </div>
  )
}

/* ═══ TABLERO ═══════════════════════════════════════════════════════ */

type Period = '7d' | '30d' | '12m'

/** Datos de EJEMPLO por periodo. Ninguna cifra es de un cliente. */
const SERIES: Record<
  Period,
  { total: number[]; online: number[]; unit: string; labels: { es: string[]; en: string[] }; kpi: string[]; delta: string[] }
> = {
  '7d': {
    total: [21, 26, 24, 31, 29, 17, 14],
    online: [9, 12, 11, 15, 14, 10, 8],
    unit: 'K',
    labels: { es: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    kpi: ['$162K', '498', '$3,250', '95.8%'],
    delta: ['+4.1%', '+2.4%', '+1.7%', '+0.3%'],
  },
  '30d': {
    total: [88, 94, 91, 102, 99, 108, 104, 112, 118, 115],
    online: [38, 41, 40, 45, 44, 49, 47, 52, 55, 54],
    unit: 'K',
    labels: {
      es: ['1', '4', '7', '10', '13', '16', '19', '22', '25', '28'],
      en: ['1', '4', '7', '10', '13', '16', '19', '22', '25', '28'],
    },
    kpi: ['$1.03M', '3,214', '$3,198', '96.1%'],
    delta: ['+6.3%', '+2.9%', '−0.8%', '+0.5%'],
  },
  '12m': {
    total: [42, 48, 45, 53, 51, 58, 61, 59, 66, 71, 69, 78],
    online: [20, 22, 24, 23, 27, 29, 31, 30, 34, 37, 36, 41],
    unit: 'K',
    labels: {
      es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    kpi: ['$1.24M', '3,862', '$3,210', '96.4%'],
    delta: ['+8.2%', '+3.1%', '−1.4%', '+0.6%'],
  },
}

const CW = 560
const CH = 196
const PAD = 8

function points(values: number[], max: number) {
  const step = (CW - PAD * 2) / (values.length - 1)
  return values.map((v, i) => ({ x: PAD + i * step, y: PAD + (CH - PAD * 2) * (1 - v / max) }))
}
function toPath(pts: { x: number; y: number }[]) {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
}

export function DashboardMock({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const [period, setPeriod] = useState<Period>('12m')
  const data = SERIES[period]
  const [active, setActive] = useState<number | null>(null)
  const max = Math.max(...data.total) * 1.12
  const pts = points(data.total, max)
  const pts2 = points(data.online, max)
  const line = toPath(pts)
  const line2 = toPath(pts2)
  const labels = data.labels[lang]
  const shown = active ?? pts.length - 1
  const tip = pts[shown]!
  const periodName = { '7d': en ? 'last 7 days' : 'últimos 7 días', '30d': en ? 'last 30 days' : 'últimos 30 días', '12m': en ? 'last 12 months' : 'últimos 12 meses' }[period]

  const kpis = [
    { k: en ? 'Revenue' : 'Ventas', s: data.total },
    { k: en ? 'Orders' : 'Pedidos', s: data.online },
    { k: en ? 'Avg. ticket' : 'Ticket medio', s: data.total.map((v, i) => v / (data.online[i] || 1)) },
    { k: en ? 'On-time' : 'A tiempo', s: data.online.map((_, i) => 92 + i * 0.35 + (i % 3) * 0.25) },
  ].map((kpi, i) => {
    const d = data.delta[i]!
    const tone: 'good' | 'warn' | 'brand' = i === 3 ? 'brand' : d.startsWith('−') ? 'warn' : 'good'
    return { ...kpi, v: data.kpi[i]!, d, tone }
  })
  const rows = [
    { n: en ? 'North branch' : 'Sucursal Norte', v: '$412K', p: 82, s: en ? 'On track' : 'En meta', t: 'good' },
    { n: en ? 'Online store' : 'Tienda en línea', v: '$356K', p: 71, s: en ? 'On track' : 'En meta', t: 'good' },
    { n: en ? 'Wholesale' : 'Mayoreo', v: '$298K', p: 58, s: en ? 'Watch' : 'Revisar', t: 'warn' },
    { n: en ? 'South branch' : 'Sucursal Sur', v: '$174K', p: 44, s: en ? 'Below' : 'Bajo meta', t: 'bad' },
  ]

  const pick = (clientX: number, box: DOMRect) => {
    const x = ((clientX - box.left) / box.width) * CW
    let best = 0
    pts.forEach((p, i) => {
      if (Math.abs(p.x - x) < Math.abs(pts[best]!.x - x)) best = i
    })
    setActive(best)
  }

  return (
    <figure className="pv-mock pv-mock-dash">
      <div className="pv-mock-stack">
        <div className="pv-mock-back pv-mock-back-a" aria-hidden="true">
          <span>{en ? 'Alerts' : 'Alertas'}</span>
          <i />
          <i />
          <i />
        </div>
        <div className="pv-mock-window">
          <div className="pv-mock-bar">
            <span className="pv-mock-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <strong>
              {en ? 'Sales' : 'Ventas'} · {periodName}
            </strong>
            <div className="pv-period" role="group" aria-label={en ? 'Period' : 'Periodo'}>
              {(['7d', '30d', '12m'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={period === p}
                  onClick={() => {
                    setPeriod(p)
                    setActive(null)
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="pv-dash">
            <aside className="pv-dash-side" aria-hidden="true">
              <b />
              <i className="on" />
              <i />
              <i />
              <i />
            </aside>
            <div className="pv-dash-main">
              <ul className="pv-kpis">
                {kpis.map((kpi) => (
                  <li key={kpi.k}>
                    <span>{kpi.k}</span>
                    <strong key={`${period}-v`} className="pv-morph">
                      {kpi.v}
                    </strong>
                    <em key={`${period}-d`} className={`pv-delta pv-delta-${kpi.tone} pv-morph`}>
                      {kpi.d}
                    </em>
                    <Spark values={kpi.s} tone={kpi.tone} />
                  </li>
                ))}
              </ul>
              <div className="pv-dash-grid">
                <div className="pv-panel pv-chart">
                  <p className="pv-panel-title">
                    {en ? 'Revenue vs. online' : 'Ventas vs. en línea'}
                    <span className="pv-legend">
                      <i className="a" />
                      {en ? 'Total' : 'Total'}
                      <i className="b" />
                      {en ? 'Online' : 'En línea'}
                    </span>
                  </p>
                  <div
                    className="pv-chart-hit"
                    tabIndex={0}
                    role="img"
                    aria-label={`${en ? 'Sales chart' : 'Gráfica de ventas'}, ${periodName}. ${labels[shown]}: $${data.total[shown]}${data.unit}. ${en ? 'Use the arrow keys to move between points.' : 'Usa las flechas para moverte entre puntos.'}`}
                    onPointerMove={(event) => pick(event.clientX, event.currentTarget.getBoundingClientRect())}
                    onPointerLeave={() => setActive(null)}
                    onKeyDown={(event) => {
                      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                      event.preventDefault()
                      const dir = event.key === 'ArrowRight' ? 1 : -1
                      setActive(Math.min(pts.length - 1, Math.max(0, shown + dir)))
                    }}
                  >
                    <svg viewBox={`0 0 ${CW} 222`} className="pv-area" aria-hidden="true" focusable="false">
                      <defs>
                        <linearGradient id="pv-area-g" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#4f46e5" stopOpacity="0.32" />
                          <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {[40, 92, 144, 196].map((y) => (
                        <line key={y} x1="0" x2={CW} y1={y} y2={y} className="pv-grid-line" />
                      ))}
                      <g key={period} className="pv-draw">
                        <path d={`${line} L${CW - PAD} ${CH} L${PAD} ${CH} Z`} fill="url(#pv-area-g)" className="pv-area-fill" />
                        <path d={line} className="pv-area-line" pathLength={1} />
                        <path d={line2} className="pv-area-line2" />
                      </g>
                      <line x1={tip.x} x2={tip.x} y1={PAD} y2={CH} className="pv-cross" />
                      {pts.map((p, i) => (
                        <circle key={`${period}-${i}`} cx={p.x} cy={p.y} r={i === shown ? 5.5 : 3} className={i === shown ? 'pv-area-dot' : 'pv-area-pt'} />
                      ))}
                      {labels.map((m, i) => (
                        <text
                          key={`${m}-${i}`}
                          x={pts[i]!.x}
                          y="218"
                          textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'}
                          className="pv-axis"
                        >
                          {m}
                        </text>
                      ))}
                    </svg>
                    <span
                      className="pv-tip"
                      aria-hidden="true"
                      style={{
                        left: `${(tip.x / CW) * 100}%`,
                        top: `${(tip.y / 222) * 100}%`,
                      }}
                      data-edge={tip.x > CW * 0.8 ? 'r' : tip.x < CW * 0.2 ? 'l' : undefined}
                    >
                      <b>{labels[shown]}</b> ${data.total[shown]}
                      {data.unit}
                      <small>
                        {en ? 'online' : 'en línea'} ${data.online[shown]}
                        {data.unit}
                      </small>
                    </span>
                  </div>
                </div>
                <div className="pv-panel pv-donut-panel">
                  <p className="pv-panel-title">{en ? 'By channel' : 'Por canal'}</p>
                  <svg viewBox="0 0 42 42" className="pv-donut" aria-hidden="true" focusable="false">
                    <circle cx="21" cy="21" r="15.9" className="pv-donut-track" />
                    <circle cx="21" cy="21" r="15.9" className="pv-donut-a" strokeDasharray="46 54" strokeDashoffset="25" />
                    <circle cx="21" cy="21" r="15.9" className="pv-donut-b" strokeDasharray="34 66" strokeDashoffset="79" />
                    <circle cx="21" cy="21" r="15.9" className="pv-donut-c" strokeDasharray="20 80" strokeDashoffset="45" />
                  </svg>
                  <ul className="pv-donut-legend">
                    <li>
                      <i className="a" />
                      {en ? 'Store' : 'Tienda'} <b>46%</b>
                    </li>
                    <li>
                      <i className="b" />
                      {en ? 'Online' : 'En línea'} <b>34%</b>
                    </li>
                    <li>
                      <i className="c" />
                      {en ? 'Wholesale' : 'Mayoreo'} <b>20%</b>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pv-panel pv-table">
                {rows.map((row) => (
                  <div key={row.n} className="pv-row">
                    <span>{row.n}</span>
                    <b>{row.v}</b>
                    <span className="pv-meter" aria-hidden="true">
                      <i style={{ width: `${row.p}%` }} />
                    </span>
                    <em className={`pv-pill pv-pill-${row.t}`}>{row.s}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float pv-float-goal" aria-hidden="true">
          <span>{en ? 'Monthly goal' : 'Meta mensual'}</span>
          <strong>82%</strong>
          <span className="pv-meter">
            <i style={{ width: '82%' }} />
          </span>
        </div>
      </div>
      <Caption lang={lang} />
    </figure>
  )
}

/* ═══ PORTAL ════════════════════════════════════════════════════════ */

export function PortalMock({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const orders = [
    { id: '#4821', w: en ? 'Shipped' : 'Enviado', t: 'good', d: en ? 'Today' : 'Hoy' },
    { id: '#4817', w: en ? 'In production' : 'En producción', t: 'brand', d: en ? 'Tue' : 'mar' },
    { id: '#4809', w: en ? 'Awaiting docs' : 'Falta documento', t: 'warn', d: en ? 'Mon' : 'lun' },
    { id: '#4795', w: en ? 'Delivered' : 'Entregado', t: 'good', d: en ? 'Fri' : 'vie' },
  ]
  return (
    <figure className="pv-mock pv-mock-portal">
      <div className="pv-mock-stack">
        <div className="pv-mock-back pv-mock-back-b" aria-hidden="true">
          <span>{en ? 'Documents' : 'Documentos'}</span>
          <i />
          <i />
        </div>
        <div className="pv-mock-window">
          <Chrome title={en ? 'Client portal' : 'Portal de clientes'} />
          <div className="pv-portal">
            <div className="pv-portal-head">
              <span className="pv-avatar r9-pv-logo" aria-hidden="true"><AcmeMark size={34} /></span>
              <div>
                <strong>{en ? 'Hi, Distribuidora del Bajío' : 'Hola, Distribuidora del Bajío'}</strong>
                <span>{en ? '4 active orders · 2 new documents' : '4 pedidos activos · 2 documentos nuevos'}</span>
              </div>
            </div>
            <ul className="pv-portal-stats">
              <li>
                <span>{en ? 'Open orders' : 'Pedidos abiertos'}</span>
                <strong>4</strong>
              </li>
              <li>
                <span>{en ? 'Balance' : 'Saldo'}</span>
                <strong>$86,400</strong>
              </li>
              <li>
                <span>{en ? 'Next delivery' : 'Próxima entrega'}</span>
                <strong>{en ? 'Thu 14' : 'jue 14'}</strong>
              </li>
            </ul>
            <div className="pv-panel pv-table">
              {orders.map((o) => (
                <div key={o.id} className="pv-row pv-row-portal">
                  <b>{o.id}</b>
                  <span>{o.d}</span>
                  <em className={`pv-pill pv-pill-${o.t}`}>{o.w}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pv-float pv-float-toast" aria-hidden="true">
          <Av id="sofia" size={30} className="r9-pv-toast-av" />
          <div>
            <strong>{en ? 'Order #4821 shipped' : 'Pedido #4821 enviado'}</strong>
            <span>{en ? 'Sofía notified the client by email' : 'Sofía avisó al cliente por correo'}</span>
          </div>
        </div>
      </div>
      <Caption lang={lang} />
    </figure>
  )
}

/* ═══ AUTOMATIZACIÓN ════════════════════════════════════════════════ */

export function FlowMock({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const nodes = [
    { t: en ? 'Web form' : 'Formulario web', s: en ? 'New request' : 'Nueva solicitud', k: 'in' },
    { t: en ? 'Validate data' : 'Validar datos', s: en ? 'Email and phone' : 'Correo y teléfono', k: 'ok' },
    { t: en ? 'Create in CRM' : 'Crear en CRM', s: en ? 'Contact and deal' : 'Contacto y trato', k: 'ok' },
    { t: en ? 'Reply to client' : 'Responder al cliente', s: en ? 'Template, in 2 min' : 'Plantilla, en 2 min', k: 'run' },
  ]
  return (
    <figure className="pv-mock pv-mock-flow">
      <div className="pv-mock-stack">
        <div className="pv-mock-back pv-mock-back-a" aria-hidden="true">
          <span>{en ? 'Run log' : 'Bitácora'}</span>
          <i />
          <i />
          <i />
        </div>
        <div className="pv-mock-window">
          <Chrome title={en ? 'Flow · new request' : 'Flujo · nueva solicitud'} badge={en ? 'Running' : 'En curso'} />
          <ol className="pv-flow">
            {nodes.map((n, i) => (
              <li key={n.t} className={`pv-node pv-node-${n.k}`}>
                <span className="pv-node-icon" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <strong>{n.t}</strong>
                  <span>{n.s}</span>
                </div>
                <em aria-hidden="true">{n.k === 'run' ? '' : '✓'}</em>
              </li>
            ))}
          </ol>
          <p className="pv-flow-foot">
            <span>{en ? 'Sample run' : 'Corrida de ejemplo'}</span>
            <span>{en ? '4 steps · 2.1 s' : '4 pasos · 2.1 s'}</span>
          </p>
        </div>
        <div className="pv-float pv-float-toast" aria-hidden="true">
          <span className="pv-toast-icon">⚡</span>
          <div>
            <strong>{en ? 'No copy-paste' : 'Sin copiar y pegar'}</strong>
            <span>{en ? 'Human approval at step\u00a03' : 'Aprobación humana en el paso\u00a03'}</span>
          </div>
        </div>
      </div>
      <Caption lang={lang} />
    </figure>
  )
}

/* ═══ SEO ═══════════════════════════════════════════════════════════ */

export function SeoMock({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const scores = [
    { k: en ? 'Performance' : 'Rendimiento', v: 98 },
    { k: en ? 'Accessibility' : 'Accesibilidad', v: 100 },
    { k: en ? 'Best practices' : 'Prácticas', v: 100 },
    { k: 'SEO', v: 100 },
  ]
  const vitals = [
    { k: 'LCP', v: '0.9 s', p: 36 },
    { k: 'INP', v: '64 ms', p: 32 },
    { k: 'CLS', v: '0.01', p: 10 },
  ]
  return (
    <figure className="pv-mock pv-mock-seo">
      <div className="pv-mock-stack">
        <div className="pv-mock-back pv-mock-back-b" aria-hidden="true">
          <span>Search Console</span>
          <i />
          <i />
        </div>
        <div className="pv-mock-window">
          <Chrome title={en ? 'Technical audit' : 'Auditoría técnica'} />
          <ul className="pv-gauges">
            {scores.map((s) => (
              <li key={s.k}>
                <svg viewBox="0 0 42 42" aria-hidden="true" focusable="false">
                  <circle cx="21" cy="21" r="17" className="pv-gauge-track" />
                  <circle cx="21" cy="21" r="17" className="pv-gauge" strokeDasharray={`${(s.v / 100) * 106.8} 106.8`} />
                </svg>
                <strong>{s.v}</strong>
                <span>{s.k}</span>
              </li>
            ))}
          </ul>
          <div className="pv-panel pv-vitals">
            {vitals.map((v) => (
              <div key={v.k} className="pv-vital">
                <span>{v.k}</span>
                <span className="pv-vital-scale" aria-hidden="true">
                  <i style={{ left: `${v.p}%` }} />
                </span>
                <b>{v.v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="pv-float pv-float-toast" aria-hidden="true">
          <span className="pv-toast-icon">↗</span>
          <div>
            <strong>{en ? 'Sitemap and schema' : 'Sitemap y schema'}</strong>
            <span>{en ? 'Valid, no errors' : 'Válidos, sin errores'}</span>
          </div>
        </div>
      </div>
      <Caption lang={lang} />
    </figure>
  )
}
