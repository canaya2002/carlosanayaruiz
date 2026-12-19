'use client'

import { useState, useEffect } from 'react'

/* ─── Page-visibility helper ─────────────────────────────────────── */
function usePageVisible(): boolean {
  const [pageVisible, setPageVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  )
  useEffect(() => {
    const handler = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])
  return pageVisible
}

/* ─── DemoChrome ─────────────────────────────────────────────────── */
function DemoChrome({
  title,
  en,
  children,
}: {
  title: string
  en: boolean
  children: React.ReactNode
}) {
  return (
    <div className="demo-screen demo-glass">
      <div className="demo-chrome">
        <div className="demo-chrome-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="demo-chrome-title">{title}</span>
        <span className="demo-chrome-live">
          <span className="demo-chrome-live-dot" />
          {en ? 'LIVE' : 'EN VIVO'}
        </span>
      </div>
      {children}
    </div>
  )
}

/* ─── MesiviaDemo ────────────────────────────────────────────────── */
function MesiviaDemo({ en, isVisible }: { en: boolean; isVisible: boolean }) {
  const branches = ['Roma Norte', 'Polanco', 'Condesa'] as const
  const [branch, setBranch] = useState(0)
  const [tick, setTick] = useState(0)
  const [orderCount, setOrderCount] = useState(12)
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTick((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [isVisible, pageVisible])

  const ordersPerBranch = [
    [
      { dish: en ? 'Pastor tacos' : 'Tacos al pastor', base: 194, stage: 0 },
      { dish: en ? 'Green enchiladas' : 'Enchiladas verdes', base: 402, stage: 1 },
      { dish: 'Chilaquiles', base: 78, stage: 2 },
    ],
    [
      { dish: en ? 'Angus fillet' : 'Filete Angus', base: 312, stage: 1 },
      { dish: 'Risotto', base: 540, stage: 2 },
      { dish: en ? 'Caesar salad' : 'Ensalada César', base: 156, stage: 0 },
    ],
    [
      { dish: en ? 'Craft burger' : 'Hamburguesa artesanal', base: 245, stage: 1 },
      { dish: en ? 'Mezcal shrimp' : 'Camarones al mezcal', base: 128, stage: 0 },
      { dish: 'Pizza Margherita', base: 467, stage: 2 },
    ],
  ]

  const tablesPerBranch = [
    [1, 0, 2, 1, 0, 1],
    [1, 0, 1, 2, 1, 0],
    [1, 1, 0, 1, 2, 1],
  ]

  const kpi = [
    { tables: 24, occ: 79, ticket: '$385' },
    { tables: 18, occ: 61, ticket: '$520' },
    { tables: 32, occ: 88, ticket: '$310' },
  ]

  const stageLabels = en
    ? ['Received', 'Preparing', 'Ready']
    : ['Recibido', 'Preparando', 'Listo']
  const tableLabels = en
    ? ['Free', 'Busy', 'Bill']
    : ['Libre', 'Ocupada', 'Cuenta']

  const fmtTime = (base: number) => {
    const t = base + tick
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
  }

  const d = kpi[branch]

  return (
    <DemoChrome title={`KDS · ${branches[branch]}`} en={en}>
      <div className="demo-switcher">
        {branches.map((b, i) => (
          <button
            key={b}
            type="button"
            className="demo-sw"
            data-active={i === branch ? '' : undefined}
            onClick={() => setBranch(i)}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="demo-kds">
        {ordersPerBranch[branch].map((o, i) => (
          <div key={i} className="demo-order" data-stage={o.stage}>
            <div className="demo-order-head">
              <span className="demo-order-id">
                #{orderCount + i + branch * 100}
              </span>
              <span className="demo-order-timer">{fmtTime(o.base)}</span>
            </div>
            <span className="demo-order-dish">{o.dish}</span>
            <span className="demo-order-badge" data-stage={o.stage}>
              {stageLabels[o.stage]}
            </span>
          </div>
        ))}
      </div>

      <div className="demo-table-map">
        {tablesPerBranch[branch].map((state, i) => (
          <div key={i} className="demo-table-cell" data-state={state}>
            <span className="demo-table-num">{i + 1}</span>
            <span className="demo-table-label">{tableLabels[state]}</span>
          </div>
        ))}
      </div>

      <div className="demo-mesivia-foot">
        <div className="demo-metric">
          <span className="demo-val">{d.tables}</span>
          <span className="demo-label">{en ? 'Tables' : 'Mesas'}</span>
        </div>
        <div className="demo-metric">
          <span className="demo-val">{d.ticket}</span>
          <span className="demo-label">
            {en ? 'Avg ticket' : 'Ticket prom.'}
          </span>
        </div>
        <button
          type="button"
          className="demo-action"
          onClick={() => setOrderCount((c) => c + 1)}
        >
          + {en ? 'New order' : 'Nueva comanda'}
        </button>
      </div>
    </DemoChrome>
  )
}

/* ─── ObsiviaDemo ────────────────────────────────────────────────── */
function ObsiviaDemo({ en, isVisible }: { en: boolean; isVisible: boolean }) {
  const [amount, setAmount] = useState(5000)
  const [termIdx, setTermIdx] = useState(1)
  const terms = [14, 30, 60]
  const [pipeStage, setPipeStage] = useState(0)
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setPipeStage((p) => (p + 1) % 4), 2200)
    return () => clearInterval(id)
  }, [isVisible, pageVisible])

  const term = terms[termIdx]
  const dailyRate = 0.003
  const interest = Math.round(amount * dailyRate * term)
  const total = amount + interest
  const payment = Math.round(total / term)
  const score = Math.min(
    850,
    Math.round(550 + (10000 - amount) / 100 + term * 2)
  )
  const scoreNorm = ((score - 300) / 550) * 100
  const arcLen = Math.PI * 45
  const fillLen = (scoreNorm / 100) * arcLen

  const pipeLabels = en
    ? ['Identity', 'Bureau', 'Scoring', 'Disbursement']
    : ['Identidad', 'Buro', 'Scoring', 'Dispersion']

  return (
    <DemoChrome title={en ? 'Credit engine' : 'Motor de credito'} en={en}>
      <div className="demo-slider-wrap">
        <div className="demo-slider-head">
          <span className="demo-ctrl-label">{en ? 'Amount' : 'Monto'}</span>
          <span className="demo-slider-val">
            ${amount.toLocaleString()} MXN
          </span>
        </div>
        <input
          type="range"
          className="demo-slider"
          min={1000}
          max={10000}
          step={500}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label={en ? 'Loan amount' : 'Monto del prestamo'}
        />
      </div>

      <div className="demo-term-row">
        <span className="demo-ctrl-label">{en ? 'Term' : 'Plazo'}</span>
        <div className="demo-switcher demo-switcher-sm">
          {terms.map((t, i) => (
            <button
              key={t}
              type="button"
              className="demo-sw"
              data-active={i === termIdx ? '' : undefined}
              onClick={() => setTermIdx(i)}
            >
              {t} {en ? 'days' : 'dias'}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-obsivia-results">
        <div className="demo-result">
          <span className="demo-result-label">
            {en ? 'Est. daily payment' : 'Pago diario est.'}
          </span>
          <span className="demo-result-val">
            ${payment.toLocaleString()}
          </span>
          <span className="demo-result-sub">
            {term} {en ? 'payments' : 'pagos'} · Total: $
            {total.toLocaleString()} MXN
          </span>
        </div>
        <svg className="demo-gauge" viewBox="0 0 120 72" aria-hidden="true">
          <path
            d="M15,65 A45,45 0 0,0 105,65"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M15,65 A45,45 0 0,0 105,65"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${fillLen} ${arcLen}`}
            style={{ transition: 'stroke-dasharray 0.6s ease' }}
          />
          <text
            x="60"
            y="48"
            textAnchor="middle"
            fontSize="17"
            fontWeight="700"
            fill="#f8fafc"
          >
            {score}
          </text>
          <text
            x="60"
            y="61"
            textAnchor="middle"
            fontSize="8"
            fill="rgba(255,255,255,0.5)"
          >
            Score
          </text>
        </svg>
      </div>

      <div className="demo-pipeline">
        {pipeLabels.map((label, i) => (
          <div
            key={label}
            className="demo-pipe-stage"
            data-active={i <= pipeStage ? '' : undefined}
          >
            <span className="demo-pipe-dot" />
            <span>{label}</span>
          </div>
        ))}
        <div className="demo-pipe-track">
          <div
            className="demo-pipe-fill"
            style={{ width: `${((pipeStage + 1) / 4) * 100}%` }}
          />
          <span
            className="demo-pipe-pulse"
            style={{ left: `${((pipeStage + 1) / 4) * 100}%` } as React.CSSProperties}
          />
        </div>
      </div>
    </DemoChrome>
  )
}

/* ─── IAGuardDemo ────────────────────────────────────────────────── */
function IAGuardDemo({ en, isVisible }: { en: boolean; isVisible: boolean }) {
  const [switches, setSwitches] = useState([true, true, false])
  const [count, setCount] = useState(47)
  const [feed, setFeed] = useState<{ id: number; type: 'safe' | 'pii' | 'blocked' }[]>([
    { id: 3, type: 'blocked' },
    { id: 2, type: 'pii' },
    { id: 1, type: 'safe' },
  ])
  const activeCount = switches.filter(Boolean).length
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setCount((c) => c + 1)
      setFeed((f) => {
        const types: ('safe' | 'pii' | 'blocked')[] =
          activeCount === 3
            ? ['safe', 'safe', 'pii']
            : activeCount === 0
              ? ['blocked', 'blocked', 'blocked']
              : ['safe', 'pii', 'blocked']
        const nextType = types[Math.floor(Math.random() * types.length)]
        return [{ id: f[0].id + 1, type: nextType }, ...f.slice(0, 2)]
      })
    }, 3000)
    return () => clearInterval(id)
  }, [activeCount, isVisible, pageVisible])

  const switchLabels = en
    ? ['PII detection', 'Anti-injection', 'Output filter']
    : ['Deteccion PII', 'Anti-inyeccion', 'Filtro de salida']

  const eventLabels: Record<string, string> = {
    safe: en ? 'Safe' : 'Seguro',
    pii: en ? 'PII masked' : 'PII enmascarado',
    blocked: en ? 'Injection blocked' : 'Inyeccion bloqueada',
  }

  const shieldLevel =
    activeCount === 3 ? 'full' : activeCount > 0 ? 'partial' : 'none'
  const shieldLabel =
    shieldLevel === 'full'
      ? en ? 'Protected' : 'Protegido'
      : shieldLevel === 'partial'
        ? en ? 'Partial' : 'Parcial'
        : en ? 'Unprotected' : 'Sin proteccion'

  return (
    <DemoChrome title={en ? 'AI audit' : 'Auditoria IA'} en={en}>
      <div className="demo-switches">
        {switchLabels.map((label, i) => (
          <label key={label} className="demo-toggle">
            <input
              type="checkbox"
              checked={switches[i]}
              onChange={() =>
                setSwitches((s) => s.map((v, j) => (j === i ? !v : v)))
              }
            />
            <span className="demo-toggle-track" />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div className="demo-guard-body">
        <div className="demo-feed">
          {feed.map((item) => (
            <div key={item.id} className="demo-feed-row" data-type={item.type}>
              <span className="demo-feed-id">#{item.id}</span>
              <span className="demo-feed-status" data-type={item.type}>
                {eventLabels[item.type]}
              </span>
            </div>
          ))}
        </div>

        <div className="demo-shield" data-level={shieldLevel}>
          <span className="demo-shield-ring" />
          <span className="demo-shield-ring demo-shield-ring-2" />
          <svg
            className="demo-shield-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
          </svg>
          <span className="demo-shield-label">{shieldLabel}</span>
          <span className="demo-shield-count">{count}</span>
        </div>
      </div>
    </DemoChrome>
  )
}

/* ─── AstrovaDemo ────────────────────────────────────────────────── */
function AstrovaDemo({ en, isVisible }: { en: boolean; isVisible: boolean }) {
  const [unit, setUnit] = useState(0)
  const [pulseNode, setPulseNode] = useState(0)
  const units = en
    ? ['Recruiting', 'Consulting']
    : ['Reclutamiento', 'Consultoria']
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setPulseNode((p) => (p + 1) % 4), 1800)
    return () => clearInterval(id)
  }, [isVisible, pageVisible])

  const nodes = en
    ? ['Sales', 'Operations', 'Finance', 'Automation']
    : ['Ventas', 'Operacion', 'Finanzas', 'Automatizacion']

  const data = [
    {
      metrics: [
        { label: en ? 'Open roles' : 'Vacantes', val: '14' },
        { label: 'Pipeline', val: '38' },
        { label: en ? 'Placed' : 'Colocados', val: '7' },
      ],
      bars: [65, 42, 88, 71],
    },
    {
      metrics: [
        { label: en ? 'Accounts' : 'Cuentas', val: '9' },
        { label: en ? 'Projects' : 'Proyectos', val: '23' },
        { label: en ? 'Revenue' : 'Ingresos', val: '$420K' },
      ],
      bars: [78, 55, 92, 60],
    },
  ]
  const d = data[unit]

  return (
    <DemoChrome title={en ? 'Command center' : 'Centro de mando'} en={en}>
      <div className="demo-switcher">
        {units.map((u, i) => (
          <button
            key={u}
            type="button"
            className="demo-sw"
            data-active={i === unit ? '' : undefined}
            onClick={() => setUnit(i)}
          >
            {u}
          </button>
        ))}
      </div>

      <div className="demo-telemetry">
        {d.metrics.map((m) => (
          <div key={m.label} className="demo-metric">
            <span className="demo-val">{m.val}</span>
            <span className="demo-label">{m.label}</span>
          </div>
        ))}
      </div>

      <div className="demo-bars-row">
        {d.bars.map((pct, i) => (
          <div key={i} className="demo-bar-col">
            <div className="demo-bar-v">
              <div className="demo-bar-v-fill" style={{ height: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="demo-sync-grid">
        {nodes.map((name, i) => (
          <div
            key={name}
            className="demo-sync-node"
            data-active={i === pulseNode ? '' : undefined}
          >
            <span className="demo-sync-dot" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </DemoChrome>
  )
}

/* ─── InmigracionDemo ────────────────────────────────────────────── */
function InmigracionDemo({ en, isVisible }: { en: boolean; isVisible: boolean }) {
  const [view, setView] = useState(0)
  const views = en
    ? ['Cases', 'Documents', 'Impact']
    : ['Expedientes', 'Documentos', 'Impacto']
  const [trackerStage, setTrackerStage] = useState(0)
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setTrackerStage((p) => (p + 1) % 4), 2400)
    return () => clearInterval(id)
  }, [isVisible, pageVisible])

  const trackerLabels = en
    ? ['Opening', 'Documentation', 'Review', 'Resolution']
    : ['Apertura', 'Documentacion', 'Revision', 'Resolucion']

  const docCats = [
    { label: en ? 'OCR classified' : 'Clasificados OCR', pct: 72 },
    { label: en ? 'Template-generated' : 'Generados por plantilla', pct: 58 },
    { label: en ? 'Manual review' : 'Revision manual', pct: 23 },
  ]

  const impactMetrics = [
    {
      val: '51%',
      label: en ? 'Operational reduction' : 'Reduccion operativa',
      pct: 51,
    },
    {
      val: '44%',
      label: en ? 'Document efficiency' : 'Eficiencia documental',
      pct: 44,
    },
    {
      val: '117',
      label: en ? 'Matters managed' : 'Expedientes gestionados',
      pct: 78,
    },
    {
      val: '500',
      label: en ? 'Documents processed' : 'Documentos procesados',
      pct: 92,
    },
  ]

  return (
    <DemoChrome title={en ? 'Document management' : 'Gestion documental'} en={en}>
      <div className="demo-switcher">
        {views.map((v, i) => (
          <button
            key={v}
            type="button"
            className="demo-sw"
            data-active={i === view ? '' : undefined}
            onClick={() => setView(i)}
          >
            {v}
          </button>
        ))}
      </div>

      {view === 0 && (
        <div className="demo-view-body">
          <div className="demo-metric-hero">
            <span className="demo-val-hero">117</span>
            <span className="demo-label">
              {en ? 'Matters managed' : 'Expedientes gestionados'}
            </span>
          </div>
          <div className="demo-tracker">
            {trackerLabels.map((label, i) => (
              <div
                key={label}
                className="demo-tracker-stage"
                data-active={i <= trackerStage ? '' : undefined}
              >
                <span className="demo-tracker-dot" />
                <span>{label}</span>
              </div>
            ))}
            <div className="demo-tracker-track">
              <div
                className="demo-tracker-fill"
                style={{ width: `${((trackerStage + 1) / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {view === 1 && (
        <div className="demo-view-body">
          <div className="demo-metric-hero">
            <span className="demo-val-hero">500</span>
            <span className="demo-label">
              {en ? 'Documents processed' : 'Documentos procesados'}
            </span>
          </div>
          {docCats.map((cat) => (
            <div key={cat.label} className="demo-doc-row">
              <div className="demo-doc-head">
                <span>{cat.label}</span>
                <span className="demo-doc-pct">{cat.pct}%</span>
              </div>
              <div className="demo-bar">
                <div
                  className="demo-bar-fill demo-bar-animated"
                  style={{ width: `${cat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 2 && (
        <div className="demo-view-body">
          <div className="demo-impact-grid">
            {impactMetrics.map((m) => (
              <div key={m.label} className="demo-impact-cell">
                <span className="demo-val">{m.val}</span>
                <span className="demo-label">{m.label}</span>
                <div className="demo-bar">
                  <div
                    className="demo-bar-fill demo-bar-animated"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DemoChrome>
  )
}

/* ─── Public export ──────────────────────────────────────────────── */
export function CaseLiveDemo({
  caseId,
  en,
  isVisible = true,
}: {
  caseId: string
  en: boolean
  isVisible?: boolean
}) {
  switch (caseId) {
    case 'mesivia':
      return <MesiviaDemo en={en} isVisible={isVisible} />
    case 'obsivia':
      return <ObsiviaDemo en={en} isVisible={isVisible} />
    case 'ia-guard':
      return <IAGuardDemo en={en} isVisible={isVisible} />
    case 'astrova':
      return <AstrovaDemo en={en} isVisible={isVisible} />
    case 'inmigracion':
      return <InmigracionDemo en={en} isVisible={isVisible} />
    default:
      return null
  }
}
