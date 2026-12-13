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
  return <p className="pv-illustrative">{lang === 'en' ? 'Illustrative example' : 'Ejemplo ilustrativo'}</p>
}

function Chrome({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="pv-mock-bar">
      <span className="pv-mock-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <strong>{title}</strong>
      {badge ? <em className="pv-pill pv-pill-good">{badge}</em> : null}
    </div>
  )
}

/* ═══ TABLERO ═══════════════════════════════════════════════════════ */

const SALES = [42, 48, 45, 53, 51, 58, 61, 59, 66, 71, 69, 78]
const ONLINE = [20, 22, 24, 23, 27, 29, 31, 30, 34, 37, 36, 41]

export function DashboardMock({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const months = en
    ? ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
    : ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
  const area = linePath(SALES, 560, 196, 6)
  const area2 = linePath(ONLINE.map((v) => v + 18), 560, 196, 6)
  const kpis = [
    { k: en ? 'Revenue' : 'Ventas', v: '$1.24M', d: '+8.2%', tone: 'good' as const, s: SALES },
    { k: en ? 'Orders' : 'Pedidos', v: '3,862', d: '+3.1%', tone: 'good' as const, s: [30, 34, 33, 38, 36, 41, 40, 44] },
    { k: en ? 'Avg. ticket' : 'Ticket medio', v: '$3,210', d: '−1.4%', tone: 'warn' as const, s: [50, 48, 49, 46, 47, 45, 46, 44] },
    { k: en ? 'On-time' : 'A tiempo', v: '96.4%', d: '+0.6%', tone: 'brand' as const, s: [90, 92, 91, 93, 94, 93, 95, 96] },
  ]
  const rows = [
    { n: en ? 'North branch' : 'Sucursal Norte', v: '$412K', p: 82, s: en ? 'On track' : 'En meta', t: 'good' },
    { n: en ? 'Online store' : 'Tienda en línea', v: '$356K', p: 71, s: en ? 'On track' : 'En meta', t: 'good' },
    { n: en ? 'Wholesale' : 'Mayoreo', v: '$298K', p: 58, s: en ? 'Watch' : 'Revisar', t: 'warn' },
    { n: en ? 'South branch' : 'Sucursal Sur', v: '$174K', p: 44, s: en ? 'Below' : 'Bajo meta', t: 'bad' },
  ]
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
          <Chrome title={en ? 'Sales · last 12 months' : 'Ventas · últimos 12 meses'} badge={en ? 'Live' : 'En vivo'} />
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
                    <strong>{kpi.v}</strong>
                    <em className={`pv-delta pv-delta-${kpi.tone}`}>{kpi.d}</em>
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
                  <svg viewBox="0 0 560 222" className="pv-area" aria-hidden="true" focusable="false">
                    <defs>
                      <linearGradient id="pv-area-g" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#4f46e5" stopOpacity="0.32" />
                        <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[40, 92, 144, 196].map((y) => (
                      <line key={y} x1="0" x2="560" y1={y} y2={y} className="pv-grid-line" />
                    ))}
                    <path d={`${area} L554 196 L6 196 Z`} fill="url(#pv-area-g)" />
                    <path d={area} className="pv-area-line" />
                    <path d={area2} className="pv-area-line2" />
                    <circle cx="504" cy="44" r="5" className="pv-area-dot" />
                    {months.map((m, i) => (
                      <text
                        key={`${m}-${i}`}
                        x={6 + i * (548 / 11)}
                        y="218"
                        textAnchor={i === 0 ? 'start' : i === months.length - 1 ? 'end' : 'middle'}
                        className="pv-axis"
                      >
                        {m}
                      </text>
                    ))}
                  </svg>
                  <span className="pv-tip" aria-hidden="true">
                    {en ? 'Nov · $118K' : 'Nov · $118K'}
                  </span>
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
              <span className="pv-avatar" aria-hidden="true">DN</span>
              <div>
                <strong>{en ? 'Hi, North Distribution' : 'Hola, Distribuidora Norte'}</strong>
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
          <span className="pv-toast-icon">✓</span>
          <div>
            <strong>{en ? 'Order #4821 shipped' : 'Pedido #4821 enviado'}</strong>
            <span>{en ? 'Client notified by email' : 'Cliente avisado por correo'}</span>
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
            <span>{en ? 'Run #1287' : 'Ejecución #1287'}</span>
            <span>{en ? '4 steps · 2.1 s' : '4 pasos · 2.1 s'}</span>
          </p>
        </div>
        <div className="pv-float pv-float-toast" aria-hidden="true">
          <span className="pv-toast-icon">⚡</span>
          <div>
            <strong>{en ? 'No copy-paste' : 'Sin copiar y pegar'}</strong>
            <span>{en ? 'Human approval on step 3' : 'Aprobación humana en el paso 3'}</span>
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
