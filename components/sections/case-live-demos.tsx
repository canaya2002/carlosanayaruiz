'use client'

import { useState, useEffect } from 'react'

function MesiviaDemo({ en }: { en: boolean }) {
  const branches = ['Roma Norte', 'Polanco', 'Condesa'] as const
  const [branch, setBranch] = useState(0)
  const [stages, setStages] = useState([2, 1, 0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setStages((p) => p.map((s) => (s + 1) % 3))
    }, 2600)
    return () => clearInterval(id)
  }, [])

  const stageLabels = en
    ? ['Received', 'Kitchen', 'Ready']
    : ['Recibido', 'Cocina', 'Listo']
  const data = [
    { tables: 24, occ: 79, ticket: '$385' },
    { tables: 18, occ: 61, ticket: '$520' },
    { tables: 32, occ: 88, ticket: '$310' },
  ]
  const d = data[branch]

  return (
    <div className="demo-screen">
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
        {stages.map((s, i) => (
          <div key={i} className="demo-order" data-stage={s}>
            <span className="demo-order-id">
              #{i + 1 + branch * 100}
            </span>
            <span className="demo-order-stage">{stageLabels[s]}</span>
            <div className="demo-bar">
              <div
                className="demo-bar-fill"
                style={{ width: `${((s + 1) / 3) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="demo-row">
        <div className="demo-metric">
          <span className="demo-val">{d.tables}</span>
          <span className="demo-label">
            {en ? 'Tables' : 'Mesas'}
          </span>
          <div className="demo-bar">
            <div
              className="demo-bar-fill demo-bar-animated"
              style={{ width: `${d.occ}%` }}
            />
          </div>
        </div>
        <div className="demo-metric">
          <span className="demo-val">{d.ticket}</span>
          <span className="demo-label">
            {en ? 'Avg ticket' : 'Ticket prom.'}
          </span>
        </div>
      </div>
      <button
        type="button"
        className="demo-action"
        onClick={() =>
          setStages((p) => [(p[0] + 1) % 3, (p[1] + 1) % 3, (p[2] + 1) % 3])
        }
      >
        {en ? 'New order' : 'Nueva comanda'}
      </button>
    </div>
  )
}

function ObsiviaDemo({ en }: { en: boolean }) {
  const amounts = [15000, 35000, 60000] as const
  const terms = [12, 24] as const
  const [ai, setAi] = useState(0)
  const [ti, setTi] = useState(0)
  const [pipeStage, setPipeStage] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setPipeStage((p) => (p + 1) % 3), 2200)
    return () => clearInterval(id)
  }, [])

  const amount = amounts[ai]
  const term = terms[ti]
  const rate = 0.024
  const monthly = Math.round(
    (amount * rate * Math.pow(1 + rate, term)) /
      (Math.pow(1 + rate, term) - 1)
  )
  const pipeLabels = en
    ? ['Identity', 'Capacity', 'Table']
    : ['Identidad', 'Capacidad', 'Tabla']

  return (
    <div className="demo-screen">
      <div className="demo-controls">
        <div className="demo-ctrl-group">
          <span className="demo-ctrl-label">
            {en ? 'Amount' : 'Monto'}
          </span>
          <div className="demo-switcher">
            {amounts.map((a, i) => (
              <button
                key={a}
                type="button"
                className="demo-sw"
                data-active={i === ai ? '' : undefined}
                onClick={() => setAi(i)}
              >
                ${(a / 1000).toLocaleString()}K
              </button>
            ))}
          </div>
        </div>
        <div className="demo-ctrl-group">
          <span className="demo-ctrl-label">
            {en ? 'Term' : 'Plazo'}
          </span>
          <div className="demo-switcher">
            {terms.map((t, i) => (
              <button
                key={t}
                type="button"
                className="demo-sw"
                data-active={i === ti ? '' : undefined}
                onClick={() => setTi(i)}
              >
                {t}m
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="demo-result">
        <span className="demo-result-label">
          {en ? 'Est. monthly' : 'Mensualidad est.'}
        </span>
        <span className="demo-result-val">
          ${monthly.toLocaleString()}
        </span>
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
            style={{ width: `${((pipeStage + 1) / 3) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}

function IAGuardDemo({ en }: { en: boolean }) {
  const [policy, setPolicy] = useState(0)
  const [count, setCount] = useState(47)
  const [feed, setFeed] = useState([
    { id: 1, ok: true },
    { id: 2, ok: true },
    { id: 3, ok: false },
  ])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setCount((c) => c + 1)
      setFeed((f) => {
        const next = [
          { id: f[0].id + 3, ok: policy === 1 || Math.random() > 0.35 },
          ...f.slice(0, 2),
        ]
        return next
      })
    }, 3000)
    return () => clearInterval(id)
  }, [policy])

  const policies = en
    ? ['Strict', 'Balanced']
    : ['Estricto', 'Balanceado']
  const statusOk = en ? 'Allowed' : 'Permitido'
  const statusBlocked = en ? 'Blocked' : 'Bloqueado'

  return (
    <div className="demo-screen">
      <div className="demo-switcher">
        {policies.map((p, i) => (
          <button
            key={p}
            type="button"
            className="demo-sw"
            data-active={i === policy ? '' : undefined}
            onClick={() => setPolicy(i)}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="demo-feed">
        {feed.map((item) => (
          <div
            key={item.id}
            className="demo-feed-row"
            data-ok={item.ok ? '' : undefined}
          >
            <span className="demo-feed-id">
              {en ? 'Prompt' : 'Prompt'} #{item.id}
            </span>
            <span
              className="demo-feed-status"
              data-ok={item.ok ? '' : undefined}
            >
              {item.ok ? statusOk : statusBlocked}
            </span>
          </div>
        ))}
      </div>
      <div className="demo-row">
        <div className="demo-metric">
          <span className="demo-val demo-val-pulse">{count}</span>
          <span className="demo-label">
            {en ? 'Detections' : 'Detecciones'}
          </span>
        </div>
        <div className="demo-metric">
          <span className="demo-val">3</span>
          <span className="demo-label">
            {en ? 'Active routes' : 'Rutas activas'}
          </span>
        </div>
      </div>
    </div>
  )
}

function AstrovaDemo({ en }: { en: boolean }) {
  const [unit, setUnit] = useState(0)
  const units = en
    ? ['Recruiting', 'Consulting']
    : ['Reclutamiento', 'Consultoría']

  const data = [
    {
      metrics: [
        { label: en ? 'Open roles' : 'Vacantes', val: '14' },
        { label: en ? 'Pipeline' : 'Pipeline', val: '38' },
        { label: en ? 'Placed' : 'Colocados', val: '7' },
      ],
      sparkPoints: '0,28 8,22 16,30 24,18 32,24 40,12 48,20 56,8',
    },
    {
      metrics: [
        { label: en ? 'Accounts' : 'Cuentas', val: '9' },
        { label: en ? 'Projects' : 'Proyectos', val: '23' },
        { label: en ? 'Revenue' : 'Ingresos', val: '$420K' },
      ],
      sparkPoints: '0,24 8,20 16,26 24,14 32,22 40,10 48,16 56,6',
    },
  ]
  const d = data[unit]

  return (
    <div className="demo-screen">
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
      <div className="demo-spark-wrap">
        <svg
          className="demo-sparkline"
          viewBox="0 0 56 32"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            points={d.sparkPoints}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="demo-sync">
        <span className="demo-sync-dot" />
        <span>
          {en ? 'Synced' : 'Sincronizado'} — {en ? 'Live' : 'En vivo'}
        </span>
      </div>
    </div>
  )
}

function InmigracionDemo({ en }: { en: boolean }) {
  const [view, setView] = useState(0)
  const views = en
    ? ['Cases', 'Documents']
    : ['Expedientes', 'Documentos']

  const metricsA = [
    { val: '51%', label: en ? 'Operational reduction' : 'Reduccion operativa', pct: 51 },
    { val: '117', label: en ? 'Matters managed' : 'Expedientes gestionados', pct: 78 },
  ]
  const metricsB = [
    { val: '44%', label: en ? 'Document efficiency' : 'Eficiencia documental', pct: 44 },
    { val: '500', label: en ? 'Documents processed' : 'Documentos procesados', pct: 92 },
  ]
  const metrics = view === 0 ? metricsA : metricsB

  return (
    <div className="demo-screen">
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
      <div className="demo-verified-metrics">
        {metrics.map((m) => (
          <div key={m.label} className="demo-verified">
            <div className="demo-verified-head">
              <span className="demo-val">{m.val}</span>
              <span className="demo-label">{m.label}</span>
            </div>
            <div className="demo-bar demo-bar-lg">
              <div
                className="demo-bar-fill demo-bar-animated"
                style={{ width: `${m.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CaseLiveDemo({
  caseId,
  en,
}: {
  caseId: string
  en: boolean
}) {
  switch (caseId) {
    case 'mesivia':
      return <MesiviaDemo en={en} />
    case 'obsivia':
      return <ObsiviaDemo en={en} />
    case 'ia-guard':
      return <IAGuardDemo en={en} />
    case 'astrova':
      return <AstrovaDemo en={en} />
    case 'inmigracion':
      return <InmigracionDemo en={en} />
    default:
      return null
  }
}
