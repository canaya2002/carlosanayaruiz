'use client'

import Image from 'next/image'
import { useState, type ReactNode } from 'react'
import type { CroSolutionId } from '@/data/cro-solutions'

/**
 * Showcases interactivos del héroe de las 4 landings comerciales.
 *
 * Reglas:
 * - Solo `useState`: cero requestAnimationFrame, cero librerías, cero blur.
 *   Todo cambio visual es opacity/transform o un ancho de barra en una
 *   transición CSS de un solo disparo (no en bucle).
 * - Despachos muestra las ÚNICAS métricas de caso real publicables
 *   (117 · 500 · −51% · −44%). Las filas de CFDI son de muestra y lo dicen.
 * - Distribuidoras y Manufactura llevan la etiqueta «Vista previa interactiva
 *   · Arquitectura tipo»: no hay cliente ni testimonio detrás.
 */

type Props = { id: CroSolutionId; en: boolean }

export function CroHeroVisual({ id, en }: Props) {
  if (id === 'despachos') return <DespachosVisual en={en} />
  if (id === 'distribuidoras') return <DistribuidorasVisual en={en} />
  if (id === 'manufactura') return <ManufacturaVisual en={en} />
  return <SprintVisual en={en} />
}

/* ── piezas comunes ───────────────────────────────────────────────── */

function Stage({
  photo,
  photoAlt,
  children,
  floats,
  tall = false,
}: {
  photo: string
  photoAlt: string
  children: ReactNode
  floats?: ReactNode
  tall?: boolean
}) {
  return (
    <div className={tall ? 'cxv cxv-tall' : 'cxv'}>
      <div className="cxv-photo" aria-hidden="true">
        <Image src={photo} alt={photoAlt} width={360} height={240} sizes="240px" loading="lazy" />
      </div>
      <div className="cxv-win">{children}</div>
      {floats}
    </div>
  )
}

function WinBar({ title, tag }: { title: string; tag?: string }) {
  return (
    <div className="cxv-bar">
      <span className="cxv-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <strong>{title}</strong>
      {tag ? <em className="cxv-tag">{tag}</em> : null}
    </div>
  )
}

function Tabs<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { id: T; label: string }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="cxv-tabs" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          className="cxv-tab"
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Seg<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { id: T; label: string }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div className="cxv-seg" role="radiogroup" aria-label={label}>
      <span className="cxv-seg-label">{label}</span>
      <div className="cxv-seg-row">
        {options.map((o) => (
          <button
            key={String(o.id)}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            className="cxv-seg-btn"
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Bar({ value, tone = 'brand' }: { value: number; tone?: 'brand' | 'good' | 'warn' | 'bad' }) {
  return (
    <span className={`cxv-meter cxv-meter-${tone}`} aria-hidden="true">
      <i style={{ transform: `scaleX(${Math.max(0, Math.min(1, value / 100))})` }} />
    </span>
  )
}

function Preview({ en }: { en: boolean }) {
  return (
    <p className="cxv-preview">
      {en ? 'Interactive preview · Sample architecture' : 'Vista previa interactiva · Arquitectura tipo'}
    </p>
  )
}

const mxn = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US', { maximumFractionDigits: 0 })

/* ═══ 1 · DESPACHOS ═══════════════════════════════════════════════ */

type DespTab = 'sat' | 'exp' | 'alert'

function DespachosVisual({ en }: { en: boolean }) {
  const [tab, setTab] = useState<DespTab>('sat')
  const [validated, setValidated] = useState(false)

  const rows = [
    { doc: 'F-1042', kind: en ? 'Income CFDI' : 'CFDI Ingreso', ok: true },
    { doc: 'F-1043', kind: en ? 'Expense CFDI · 69-B checked' : 'CFDI Egreso · 69-B revisado', ok: true },
    { doc: 'P-0311', kind: en ? 'Payment complement' : 'Complemento de pago', ok: validated },
    { doc: 'F-1047', kind: en ? 'Income CFDI' : 'CFDI Ingreso', ok: validated },
  ]
  const done = rows.filter((r) => r.ok).length
  const pct = Math.round((done / rows.length) * 100)

  return (
    <Stage
      photo="/photos/caso-facturas-3a12ee98.jpg"
      photoAlt=""
      floats={
        <>
          <div className="cxv-float cxv-float-a">
            <span className="cxv-live" aria-hidden="true" />
            <div>
              <strong>{en ? 'Live workflow' : 'Flujo en vivo'}</strong>
              <small>
                {en ? 'WhatsApp reminder sent' : 'Recordatorio enviado por WhatsApp'}
              </small>
            </div>
          </div>
          <div className="cxv-float cxv-float-b">
            <b className="cxv-big">−51%</b>
            <small>{en ? 'operating time · verified case' : 'tiempo operativo · caso real'}</small>
          </div>
        </>
      }
    >
      <WinBar title={en ? 'Document automation · CFDI/SAT' : 'Automatización documental · CFDI/SAT'} tag={en ? 'live' : 'en vivo'} />
      <Tabs<DespTab>
        value={tab}
        onChange={setTab}
        label={en ? 'Dashboard views' : 'Vistas del tablero'}
        options={[
          { id: 'sat', label: en ? 'SAT reconciliation' : 'Conciliación SAT' },
          { id: 'exp', label: en ? 'Case files' : 'Expedientes' },
          { id: 'alert', label: en ? 'Alerts' : 'Alertas' },
        ]}
      />

      <div className="cxv-body" key={tab}>
        {tab === 'sat' ? (
          <>
            <div className="cxv-kpi-row">
              <div>
                <small>{en ? 'Period reconciliation' : 'Conciliación del periodo'}</small>
                <b>{pct}%</b>
              </div>
              <button type="button" className="cxv-action" onClick={() => setValidated((v) => !v)} aria-pressed={validated}>
                {validated ? (en ? 'Reset sample' : 'Reiniciar muestra') : en ? 'Validate pending XML' : 'Validar XML pendientes'}
              </button>
            </div>
            <Bar value={pct} tone={pct === 100 ? 'good' : 'brand'} />
            <ul className="cxv-rows">
              {rows.map((r) => (
                <li key={r.doc}>
                  <span className="cxv-doc">XML</span>
                  <span className="cxv-row-main">
                    <strong>{r.doc}</strong>
                    <small>{r.kind}</small>
                  </span>
                  <em className={r.ok ? 'cxv-st cxv-st-good' : 'cxv-st cxv-st-warn'}>
                    {r.ok ? (en ? 'Validated' : 'Validado') : en ? 'Pending' : 'Pendiente'}
                  </em>
                </li>
              ))}
            </ul>
            <p className="cxv-foot">{en ? 'Sample rows · CFDI 4.0 structure' : 'Filas de muestra · estructura CFDI 4.0'}</p>
          </>
        ) : null}

        {tab === 'exp' ? (
          <>
            <div className="cxv-duo">
              <div>
                <b className="cxv-big">117</b>
                <small>{en ? 'case files processed' : 'expedientes procesados'}</small>
              </div>
              <div>
                <b className="cxv-big">500</b>
                <small>{en ? 'documents organized' : 'documentos organizados'}</small>
              </div>
            </div>
            <ul className="cxv-rows cxv-rows-bars">
              {[
                { k: en ? 'Bank statements' : 'Estados de cuenta', v: 100 },
                { k: en ? 'Issued & received XML' : 'XML emitidos y recibidos', v: 92 },
                { k: en ? 'Tax status certificates' : 'Constancias fiscales', v: 76 },
              ].map((r) => (
                <li key={r.k}>
                  <span className="cxv-row-main">
                    <strong>{r.k}</strong>
                    <Bar value={r.v} tone={r.v === 100 ? 'good' : 'brand'} />
                  </span>
                  <em className="cxv-num">{r.v}%</em>
                </li>
              ))}
            </ul>
            <p className="cxv-foot">{en ? 'Verified case · accounting & legal firm' : 'Caso real verificable · despacho contable-legal'}</p>
          </>
        ) : null}

        {tab === 'alert' ? (
          <>
            <div className="cxv-duo">
              <div>
                <b className="cxv-big cxv-good">−51%</b>
                <small>{en ? 'operating time' : 'tiempo operativo'}</small>
              </div>
              <div>
                <b className="cxv-big cxv-good">−44%</b>
                <small>{en ? 'capture errors' : 'errores de captura'}</small>
              </div>
            </div>
            <ul className="cxv-rows">
              {[
                { t: en ? 'Canceled CFDI detected' : 'CFDI cancelado detectado', s: 'bad', l: en ? 'Review' : 'Revisar' },
                { t: en ? 'Supplier on SAT 69-B list' : 'Proveedor en lista 69-B', s: 'warn', l: en ? 'Alert' : 'Alerta' },
                { t: en ? 'Monthly retainer reminder' : 'Recordatorio de iguala mensual', s: 'good', l: en ? 'Sent' : 'Enviado' },
              ].map((r) => (
                <li key={r.t}>
                  <span className={`cxv-dot cxv-dot-${r.s}`} aria-hidden="true" />
                  <span className="cxv-row-main">
                    <strong>{r.t}</strong>
                  </span>
                  <em className={`cxv-st cxv-st-${r.s}`}>{r.l}</em>
                </li>
              ))}
            </ul>
            <p className="cxv-foot">{en ? 'Verified case metrics · sample alerts' : 'Métricas de caso real · alertas de muestra'}</p>
          </>
        ) : null}
      </div>
    </Stage>
  )
}

/* ═══ 2 · DISTRIBUIDORAS ══════════════════════════════════════════ */

type PriceList = 'A' | 'B'

const DIST_ITEMS = [
  { sku: 'TOR-14', es: 'Tornillo hex 1/4" · caja 100', en: 'Hex bolt 1/4" · box of 100', A: 186, B: 171 },
  { sku: 'CAB-12', es: 'Cable THW cal. 12 · 100 m', en: 'THW wire 12 AWG · 100 m', A: 1240, B: 1155 },
  { sku: 'BIS-03', es: 'Bisagra acero 3" · par', en: 'Steel hinge 3" · pair', A: 58, B: 52 },
]

function DistribuidorasVisual({ en }: { en: boolean }) {
  const [list, setList] = useState<PriceList>('A')
  const [qty, setQty] = useState<number[]>([12, 4, 30])
  const [sent, setSent] = useState(false)

  const total = DIST_ITEMS.reduce((acc, it, i) => acc + it[list] * qty[i], 0)
  // Crédito de MUESTRA por lista: A con holgura, B con cartera vencida.
  const credit = list === 'A' ? { limit: 250000, used: 118000, overdue: 0 } : { limit: 180000, used: 151000, overdue: 23400 }
  const usedPct = Math.round(((credit.used + total) / credit.limit) * 100)
  const tone = credit.overdue > 0 ? (usedPct > 95 ? 'bad' : 'warn') : 'good'

  const bump = (i: number, d: number) => {
    setSent(false)
    setQty((q) => q.map((v, j) => (j === i ? Math.max(0, Math.min(99, v + d)) : v)))
  }

  return (
    <Stage
      photo="/photos/ind-distribuidores-e72ae9b7.jpg"
      photoAlt=""
      floats={
        <>
          <div className="cxv-float cxv-float-a">
            <span className="cxv-live" aria-hidden="true" />
            <div>
              <strong>{en ? 'ERP sync' : 'Sincronizado'}</strong>
              <small>CONTPAQi · SAP · Odoo</small>
            </div>
          </div>
          <div className="cxv-float cxv-float-b">
            <small>{en ? 'Order without calls' : 'Pedido sin llamadas'}</small>
            <b className="cxv-mid">{sent ? (en ? 'Confirmed' : 'Confirmado') : en ? 'Draft' : 'Borrador'}</b>
          </div>
        </>
      }
    >
      <WinBar title={en ? 'B2B order & collections portal' : 'Portal B2B · pedidos y cobranza'} />
      <Seg<PriceList>
        value={list}
        onChange={(v) => {
          setList(v)
          setSent(false)
        }}
        label={en ? 'Price list' : 'Lista de precios'}
        options={[
          { id: 'A', label: en ? 'Wholesale A' : 'Mayoreo A' },
          { id: 'B', label: en ? 'Distributor B' : 'Distribuidor B' },
        ]}
      />
      <div className="cxv-body">
        <ul className="cxv-rows cxv-order">
          {DIST_ITEMS.map((it, i) => (
            <li key={it.sku}>
              <span className="cxv-row-main">
                <strong>{en ? it.en : it.es}</strong>
                <small>
                  {it.sku} · {mxn(it[list])}
                </small>
              </span>
              <span className="cxv-step">
                <button type="button" onClick={() => bump(i, -1)} aria-label={en ? `Less ${it.sku}` : `Menos ${it.sku}`}>
                  −
                </button>
                <output aria-live="polite">{qty[i]}</output>
                <button type="button" onClick={() => bump(i, 1)} aria-label={en ? `More ${it.sku}` : `Más ${it.sku}`}>
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>
        <div className="cxv-credit">
          <div className="cxv-credit-head">
            <span className={`cxv-dot cxv-dot-${tone}`} aria-hidden="true" />
            <strong>{en ? 'Credit line' : 'Línea de crédito'}</strong>
            <em className="cxv-num">{Math.min(usedPct, 999)}%</em>
          </div>
          <Bar value={usedPct} tone={tone} />
          <small>
            {credit.overdue > 0
              ? `${en ? 'Overdue balance' : 'Cartera vencida'}: ${mxn(credit.overdue)}`
              : en
                ? 'No overdue balance'
                : 'Sin cartera vencida'}
          </small>
        </div>
        <div className="cxv-kpi-row">
          <div>
            <small>{en ? 'Order total (excl. VAT)' : 'Total del pedido (sin IVA)'}</small>
            <b>{mxn(total)}</b>
          </div>
          <button type="button" className="cxv-action" onClick={() => setSent(true)} disabled={sent}>
            {sent ? (en ? 'Sent ✓' : 'Enviado ✓') : en ? 'Place order' : 'Enviar pedido'}
          </button>
        </div>
        <Preview en={en} />
      </div>
    </Stage>
  )
}

/* ═══ 3 · MANUFACTURA ═════════════════════════════════════════════ */

type Mat = 'a36' | 'inox' | 'al'

/** Parámetros de MUESTRA para una pieza plana de 0.25 m². */
const MAT: Record<Mat, { es: string; en: string; kg: number; density: number; scrap: number }> = {
  a36: { es: 'Acero A36', en: 'A36 steel', kg: 28, density: 7.85, scrap: 0.06 },
  inox: { es: 'Inox 304', en: '304 stainless', kg: 92, density: 8.0, scrap: 0.08 },
  al: { es: 'Aluminio 5052', en: '5052 aluminum', kg: 118, density: 2.68, scrap: 0.05 },
}

function ManufacturaVisual({ en }: { en: boolean }) {
  const [mat, setMat] = useState<Mat>('a36')
  const [mm, setMm] = useState<number>(3)
  const [qty, setQty] = useState<number>(500)

  const m = MAT[mat]
  const kgPiece = 0.25 * (mm / 1000) * m.density * 1000 // m² × m × t/m³ → kg
  const scrap = m.scrap + (mm >= 6 ? 0.02 : 0)
  const raw = kgPiece * qty * m.kg * (1 + scrap)
  const process = qty * (14 + mm * 2.4)
  const cost = raw + process
  const margin = 0.28
  const price = cost / (1 - margin)
  const days = Math.ceil(3 + qty / 400 + (mm >= 6 ? 2 : 0) + (mat === 'inox' ? 1 : 0))

  const orders = [
    { op: 'OP-2291', stage: 2, pct: 64 },
    { op: 'OP-2292', stage: 1, pct: 28 },
    { op: 'OP-2288', stage: 3, pct: 92 },
  ]
  const stages = en ? ['Cut', 'Bend', 'QA'] : ['Corte', 'Doblez', 'QA']

  return (
    <Stage
      photo="/photos/ind-manufactura-78f52ab2.jpg"
      photoAlt=""
      tall
      floats={
        <div className="cxv-float cxv-float-a cxv-float-wide">
          <strong className="cxv-float-title">{en ? 'Plant orders' : 'Órdenes en planta'}</strong>
          <ul className="cxv-plant">
            {orders.map((o) => (
              <li key={o.op}>
                <span className="cxv-op">{o.op}</span>
                <span className="cxv-chain" aria-label={`${stages[o.stage - 1]}`}>
                  {stages.map((s, i) => (
                    <i key={s} className={i < o.stage ? 'on' : ''}>
                      {s}
                    </i>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <WinBar title={en ? 'Parametric quoter' : 'Cotizador paramétrico'} tag={en ? 'live' : 'en vivo'} />
      <div className="cxv-body">
        <div className="cxv-params">
          <Seg<Mat>
            value={mat}
            onChange={setMat}
            label={en ? 'Material' : 'Material'}
            options={(Object.keys(MAT) as Mat[]).map((k) => ({ id: k, label: en ? MAT[k].en : MAT[k].es }))}
          />
          <Seg<number>
            value={mm}
            onChange={setMm}
            label={en ? 'Thickness' : 'Espesor'}
            options={[1.5, 3, 6].map((v) => ({ id: v, label: `${v} mm` }))}
          />
          <Seg<number>
            value={qty}
            onChange={setQty}
            label={en ? 'Volume' : 'Volumen'}
            options={[100, 500, 1000].map((v) => ({ id: v, label: `${v.toLocaleString('en-US')} ${en ? 'pcs' : 'pzas'}` }))}
          />
        </div>
        <dl className="cxv-quote" aria-live="polite">
          <div>
            <dt>{en ? 'Raw material' : 'Materia prima'}</dt>
            <dd>{mxn(raw)}</dd>
          </div>
          <div>
            <dt>{en ? 'Scrap' : 'Merma'}</dt>
            <dd>{(scrap * 100).toFixed(0)}%</dd>
          </div>
          <div>
            <dt>{en ? 'Target margin' : 'Margen objetivo'}</dt>
            <dd>{(margin * 100).toFixed(0)}%</dd>
          </div>
          <div>
            <dt>{en ? 'Lead time' : 'Entrega'}</dt>
            <dd>
              {days} {en ? 'days' : 'días'}
            </dd>
          </div>
        </dl>
        <div className="cxv-kpi-row">
          <div>
            <small>{en ? 'Quote (excl. VAT)' : 'Cotización (sin IVA)'}</small>
            <b>{mxn(price)}</b>
          </div>
          <span className="cxv-unit">
            {mxn(price / qty)} / {en ? 'pc' : 'pza'}
          </span>
        </div>
        <Preview en={en} />
      </div>
    </Stage>
  )
}

/* ═══ 4 · PRIMERA VERSIÓN EN 5 DÍAS ═══════════════════════════════ */

function SprintVisual({ en }: { en: boolean }) {
  const steps = en
    ? [
        { d: 'Day 1', t: 'Diagnosis', out: ['15–30 min call with the decision-maker', '1-page scope letter signed', 'Sample data received'], deliverable: 'Signed scope letter', pct: 20 },
        { d: 'Day 2', t: 'Architecture', out: ['Screens & business rules mapped', 'Validations of your real workflow', 'Data model agreed'], deliverable: 'Flow & screen map', pct: 40 },
        { d: 'Days 3–4', t: 'Build', out: ['Working workflow engineered', 'Your sample data loaded', 'Private demo environment'], deliverable: 'Private demo URL', pct: 80 },
        { d: 'Day 5', t: 'Live demo', out: ['You test your own process live', 'Fixed Phase 1 price, 30/40/30', 'If it does not fit, you pay $0'], deliverable: 'Working first version', pct: 100 },
      ]
    : [
        { d: 'Día 1', t: 'Diagnóstico', out: ['Llamada de 15–30 min con el decisor', 'Carta de alcance de 1 página firmada', 'Datos de muestra recibidos'], deliverable: 'Carta de alcance firmada', pct: 20 },
        { d: 'Día 2', t: 'Arquitectura', out: ['Pantallas y reglas de negocio', 'Validaciones de tu flujo real', 'Modelo de datos acordado'], deliverable: 'Mapa de flujo y pantallas', pct: 40 },
        { d: 'Días 3–4', t: 'Construcción', out: ['Flujo funcional construido', 'Tus datos de muestra cargados', 'Entorno de demo privado'], deliverable: 'URL de demo privada', pct: 80 },
        { d: 'Día 5', t: 'Demo en producción', out: ['Pruebas tu propio proceso en vivo', 'Precio cerrado de Fase 1, 30/40/30', 'Si no te sirve, pagas $0'], deliverable: 'Primera versión funcionando', pct: 100 },
      ]
  const [i, setI] = useState(0)
  const s = steps[i]

  return (
    <Stage
      photo="/photos/practica-equipo-f4a2e036.jpg"
      photoAlt=""
      floats={
        <>
          <div className="cxv-float cxv-float-a">
            <span className="cxv-live" aria-hidden="true" />
            <div>
              <strong>{en ? 'Deliverable' : 'Entregable'}</strong>
              <small>{s.deliverable}</small>
            </div>
          </div>
          <div className="cxv-float cxv-float-b cxv-seal">
            <Image
              src="/carlos-anaya-ruiz-avatar-384.webp"
              alt="Carlos Anaya Ruiz"
              width={44}
              height={44}
              sizes="44px"
              className="cxv-seal-img"
            />
            <div>
              <strong>Carlos Anaya Ruiz</strong>
              <small>{en ? 'CEO · direct backing' : 'CEO · respaldo directo'}</small>
            </div>
          </div>
        </>
      }
    >
      <WinBar title={en ? '5-day sprint · $0' : 'Sprint de 5 días · $0'} tag={en ? '3 slots/mo' : '3 cupos/mes'} />
      <div className="cxv-body">
        <ol className="cxv-sprint" aria-label={en ? 'Sprint days' : 'Días del sprint'}>
          {steps.map((st, k) => (
            <li key={st.d}>
              <button
                type="button"
                className="cxv-sprint-btn"
                aria-pressed={k === i}
                data-done={k < i ? '' : undefined}
                onClick={() => setI(k)}
              >
                <small>{st.d}</small>
                <strong>{st.t}</strong>
              </button>
            </li>
          ))}
        </ol>
        <Bar value={s.pct} tone={s.pct === 100 ? 'good' : 'brand'} />
        <div className="cxv-sprint-panel" key={i}>
          <p className="cxv-sprint-kicker">
            {en ? 'Delivered on' : 'Se entrega el'} {s.d.toLowerCase()}
          </p>
          <ul className="cxv-checks">
            {s.out.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </Stage>
  )
}
