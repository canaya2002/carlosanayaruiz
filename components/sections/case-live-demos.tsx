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
    : ['Detección PII', 'Anti-inyección', 'Filtro de salida']

  const eventLabels: Record<string, string> = {
    safe: en ? 'Safe' : 'Seguro',
    pii: en ? 'PII masked' : 'PII enmascarado',
    blocked: en ? 'Injection blocked' : 'Inyección bloqueada',
  }

  const shieldLevel =
    activeCount === 3 ? 'full' : activeCount > 0 ? 'partial' : 'none'
  const shieldLabel =
    shieldLevel === 'full'
      ? en ? 'Protected' : 'Protegido'
      : shieldLevel === 'partial'
        ? en ? 'Partial' : 'Parcial'
        : en ? 'Unprotected' : 'Sin protección'

  return (
    <DemoChrome title={en ? 'AI audit' : 'Auditoría IA'} en={en}>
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
    : ['Reclutamiento', 'Consultoría']
  const pageVisible = usePageVisible()

  useEffect(() => {
    if (!isVisible || !pageVisible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setPulseNode((p) => (p + 1) % 4), 1800)
    return () => clearInterval(id)
  }, [isVisible, pageVisible])

  const nodes = en
    ? ['Sales', 'Operations', 'Finance', 'Automation']
    : ['Ventas', 'Operación', 'Finanzas', 'Automatización']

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
    : ['Apertura', 'Documentación', 'Revisión', 'Resolución']

  const docCats = [
    { label: en ? 'OCR classified' : 'Clasificados OCR', pct: 72 },
    { label: en ? 'Template-generated' : 'Generados por plantilla', pct: 58 },
    { label: en ? 'Manual review' : 'Revisión manual', pct: 23 },
  ]

  const impactMetrics = [
    {
      val: en ? 'Intake' : 'Recepción',
      label: en ? 'Documents enter one inbox' : 'Los documentos entran a una bandeja',
      pct: 70,
    },
    {
      val: en ? 'Review' : 'Revisión',
      label: en ? 'A person approves before filing' : 'Una persona aprueba antes de archivar',
      pct: 70,
    },
    {
      val: en ? 'File' : 'Expediente',
      label: en ? 'The matter stays in one place' : 'El expediente queda en un solo lugar',
      pct: 70,
    },
    {
      val: 'CFDI',
      label: en ? 'Reconciliation against the PAC' : 'Conciliación contra el PAC',
      pct: 70,
    },
  ]

  return (
    <DemoChrome title={en ? 'Document management' : 'Gestión documental'} en={en}>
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
            <span className="demo-val-hero">{en ? 'File' : 'Expediente'}</span>
            <span className="demo-label">
              {en ? 'Example workflow' : 'Flujo de ejemplo'}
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
            <span className="demo-val-hero">{en ? 'Inbox' : 'Bandeja'}</span>
            <span className="demo-label">
              {en ? 'Example classification' : 'Clasificación de ejemplo'}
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
