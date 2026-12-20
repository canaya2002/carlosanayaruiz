import type { CSSProperties, ReactNode } from 'react'
import { PRICES, priceLabel, type PriceId } from '@/data/offers'
import { AcmeMark, AvStack, Av, MemoryCard, Toast, Typing, type PersonId, type ToastSpec } from '@/components/acme/acme'
import { ProfilePicker } from '@/components/acme/picker'
import { PillStack } from '@/components/acme/pills'
import { sceneExtras } from '@/components/acme/scene-extras'

/**
 * «Fragmentos de producto» — un recorte del software que vende cada página.
 * Ver docs/visuales-premium-plan.md.
 *
 * Reglas:
 *  · Server components, HTML + SVG, 0 KB de JS propio.
 *  · Un solo marco (`Frame`) y un solo pie discreto: «Ejemplo ilustrativo».
 *  · Cifras genéricas, sin nombres de cliente ni logotipos.
 *  · Container queries en `.vis`: lo opcional se apaga en celdas angostas,
 *    nada se corta.
 */

export type VisualKind =
  | 'portal'
  | 'portal-orders'
  | 'kpi'
  | 'kpi-ops'
  | 'pipeline'
  | 'pipeline-invoices'
  | 'chat'
  | 'systems'
  | 'systems-cloud'
  | 'vitals'
  | 'lighthouse'
  | 'modules'
  | 'quote'
  | 'industries'
  | 'site'
  | 'orders'
  | 'shipments'
  | 'line'
  | 'agenda'
  | 'matters'
  | 'whitelabel'
  | 'calendar'
  | 'inbox'
  | 'listing'
  | 'python-run'
  | 'client-portal'
  | 'erp-map'

type Tone = 'ok' | 'warn' | 'bad' | 'brand' | 'muted'

const d = (i: number) => ({ ['--d' as string]: i }) as CSSProperties

/* ── Primitivas ─────────────────────────────────────────────── */

function Frame({
  title,
  meta,
  en,
  kind,
  compact = false,
  children,
}: {
  title: string
  meta?: ReactNode
  en: boolean
  kind: string
  compact?: boolean
  children: ReactNode
}) {
  // Ronda 9: cada interfaz es de «Distribuidora del Bajío» (empresa de ejemplo), con
  // su equipo en la barra, una capa desenfocada detrás (profundidad), borde
  // con luz y un aviso que entra solo.
  const x = sceneExtras(kind, en)
  return (
    <figure className={(compact ? 'vis vis-compact' : 'vis') + ' r9-vis'} data-vis={kind}>
      <span className="r9-ghost" aria-hidden="true" />
      {compact ? (
        <span className="r10-live" aria-hidden="true">
          <AvStack ids={x.team.slice(0, 2)} size={16} />
          <i />
          {en ? 'Operación B2B · en vivo' : 'Operación B2B · en vivo'}
        </span>
      ) : null}
      <div className={'vis-win' + (compact ? '' : ' r9-has-toast')} aria-hidden="true">
        <div className="vis-bar">
          <span className="vis-dots">
            <i />
            <i />
            <i />
          </span>
          <AcmeMark size={18} className="r9-bar-mark" />
          <span className="vis-title">{title}</span>
          <AvStack ids={x.team} more={x.more} size={20} className="r9-bar-team" />
          {meta ? <span className="vis-meta">{meta}</span> : null}
        </div>
        <div className="vis-body">{children}</div>
        {compact ? null : <Toast t={x.toast} className="r9-toast-in" delay={1.6} />}
      </div>
      <figcaption className="vis-cap">{en ? 'Example interface · Distribuidora del Bajío' : 'Interfaz de ejemplo · Distribuidora del Bajío'}</figcaption>
    </figure>
  )
}

function Chip({ tone = 'muted', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className="v-chip" data-t={tone}>
      {children}
    </span>
  )
}

const GLYPHS = {
  doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  form: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5',
  rule: 'M12 3l8 9-8 9-8-9z',
  db: 'M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 010 6.5M18 14.5c1.8.8 3 2.7 3 5',
  cart: 'M3 4h2.5l2 11h10l2-8H6.5M9.5 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z',
  bank: 'M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18',
  erp: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  bolt: 'M13 3L5 13.5h6L10 21l8-10.5h-6z',
  truck: 'M3 6h11v10H3zM14 9h4l3 3.5V16h-7M7 19a2 2 0 100-4 2 2 0 000 4zM17.5 19a2 2 0 100-4 2 2 0 000 4z',
  box: 'M4 7.5L12 3l8 4.5v9L12 21l-8-4.5zM4 7.5l8 4.5 8-4.5M12 12v9',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
  cal: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',
  pulse: 'M3 12h4l2.5-6 5 12 2.5-6h4',
  brief: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  crane: 'M5 21V4l12 3M5 7h14M17 7v5M15 12h4M5 21h6',
  cloud: 'M7 18a4 4 0 01-.5-8A5.5 5.5 0 0117 8.5 4.5 4.5 0 0117 18z',
  queue: 'M4 6h16M4 12h16M4 18h10',
  chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z',
} as const

export type GlyphName = keyof typeof GLYPHS

export function Glyph({ name }: { name: GlyphName }) {
  return (
    <svg className="v-glyph" viewBox="0 0 24 24" aria-hidden="true">
      <path d={GLYPHS[name]} />
    </svg>
  )
}

function Ring({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' }) {
  const c = 2 * Math.PI * 15.5
  return (
    <span className={`v-ring v-ring-${size}`} style={{ ['--p' as string]: value / 100 }}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15.5" className="v-ring-track" />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          className="v-ring-fill"
          strokeDasharray={`${(c * value) / 100} ${c}`}
        />
      </svg>
      <b>
        <span className="r9-count" style={{ ['--to' as string]: value, ['--len' as string]: String(value).length } as CSSProperties} />
      </b>
    </span>
  )
}

function Stepper({ steps, active }: { steps: string[]; active: number }) {
  return (
    <ol className="v-steps" style={{ ['--n' as string]: steps.length }}>
      {steps.map((step, i) => (
        <li key={step} data-s={i < active ? 'done' : i === active ? 'now' : 'next'}>
          <i>{i < active ? <Glyph name="check" /> : null}</i>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}

/* ── Portal ─────────────────────────────────────────────────── */

function Portal({ en, orders, compact }: { en: boolean; orders?: boolean; compact?: boolean }) {
  const c = orders
    ? {
        title: en ? 'Customer portal' : 'Portal de clientes',
        key: en ? 'Order' : 'Pedido',
        id: 'PED-2291',
        status: en ? 'Being packed' : 'En surtido',
        tone: 'brand' as Tone,
        steps: en ? ['Received', 'Packing', 'On route', 'Delivered'] : ['Recibido', 'Surtido', 'En ruta', 'Entregado'],
        active: 1,
        rows: en
          ? [
              ['Invoice', 'Ready', 'ok'],
              ['Purchase order', 'Received', 'ok'],
              ['Delivery proof', 'Pending', 'warn'],
            ]
          : [
              ['Factura', 'Lista', 'ok'],
              ['Orden de compra', 'Recibida', 'ok'],
              ['Acuse de entrega', 'Pendiente', 'warn'],
            ],
        note: en ? 'Your order ships today at 4:00 p.m.' : 'Tu pedido sale hoy a las 16:00.',
      }
    : {
        title: en ? 'Client portal' : 'Portal de clientes',
        key: en ? 'File' : 'Expediente',
        id: 'EXP-0412',
        status: en ? 'In review' : 'En revisión',
        tone: 'warn' as Tone,
        steps: en ? ['Received', 'Review', 'Signature', 'Done'] : ['Recibido', 'Revisión', 'Firma', 'Listo'],
        active: 1,
        rows: en
          ? [
              ['Official ID', 'Approved', 'ok'],
              ['Proof of address', 'Approved', 'ok'],
              ['Signed contract', 'Pending', 'warn'],
            ]
          : [
              ['Identificación', 'Aprobado', 'ok'],
              ['Comprobante', 'Aprobado', 'ok'],
              ['Contrato firmado', 'Pendiente', 'warn'],
            ],
        note: en
          ? 'We reviewed your documents. Only the signature is missing.'
          : 'Revisamos tus documentos. Solo falta la firma.',
      }
  return (
    <Frame title={c.title} en={en} kind="portal" compact={compact} meta={<Chip tone="ok">{en ? 'Online' : 'En línea'}</Chip>}>
      <div className="v-head v-in" style={d(0)}>
        <div>
          <span className="v-k">{c.key}</span>
          <strong className="v-id">{c.id}</strong>
        </div>
        <Chip tone={c.tone}>{c.status}</Chip>
      </div>
      <div className="v-in" style={d(1)}>
        <Stepper steps={c.steps} active={c.active} />
      </div>
      <ul className="v-list">
        {(compact ? c.rows.slice(1) : c.rows).map(([name, state, tone], i) => (
          <li key={name} className="v-in" style={d(2 + i)}>
            <Glyph name="doc" />
            <span className="v-grow">{name}</span>
            <Chip tone={tone as Tone}>{state}</Chip>
          </li>
        ))}
      </ul>
      {compact ? null : (
        <p className="v-bubble v-in r9-bubble" style={d(5)}>
          <Av id="sofia" size={26} className="r9-bubble-av" />
          <b>{en ? 'Sofía · Operaciones' : 'Sofía · Operaciones'}</b>
          <span>{c.note}</span>
          <time>09:42</time>
        </p>
      )}
    </Frame>
  )
}

/* ── Tablero ────────────────────────────────────────────────── */

const SERIES = {
  sales: [38, 44, 41, 52, 49, 58, 61, 57, 66, 72, 69, 78],
  ops: [62, 58, 64, 60, 55, 57, 51, 49, 52, 46, 44, 41],
}

function areaPath(values: number[], w = 300, h = 110) {
  const max = 90
  const step = w / (values.length - 1)
  const pts = values.map((v, i) => [i * step, h - (v / max) * h] as const)
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  return { line, area: `${line} L${w} ${h} L0 ${h} Z`, pts }
}

function Kpi({ en, ops }: { en: boolean; ops?: boolean }) {
  const values = ops ? SERIES.ops : SERIES.sales
  const { line, area, pts } = areaPath(values)
  const mark = 9
  const [mx, my] = pts[mark]
  const tiles: [string, string, string, Tone][] = ops
    ? en
      ? [
          ['Tickets', '214', '+6%', 'muted'],
          ['Solved', '92%', '+3 pts', 'ok'],
          ['Reply', '2.4 h', '−18%', 'ok'],
        ]
      : [
          ['Tickets', '214', '+6%', 'muted'],
          ['Resueltos', '92%', '+3 pts', 'ok'],
          ['Respuesta', '2.4 h', '−18%', 'ok'],
        ]
    : en
      ? [
          ['Sales', '$1.24M', '+8.2%', 'ok'],
          ['Orders', '386', '+3.1%', 'ok'],
          ['Ticket', '$3,210', '−1.4%', 'bad'],
        ]
      : [
          ['Ventas', '$1.24M', '+8.2%', 'ok'],
          ['Pedidos', '386', '+3.1%', 'ok'],
          ['Ticket', '$3,210', '−1.4%', 'bad'],
        ]
  const split: [string, number][] = ops
    ? en
      ? [['Support', 48], ['Sales', 31], ['Billing', 21]]
      : [['Soporte', 48], ['Ventas', 31], ['Cobranza', 21]]
    : en
      ? [['Store', 46], ['Online', 34], ['Wholesale', 20]]
      : [['Tienda', 46], ['En línea', 34], ['Mayoreo', 20]]
  const months = en ? 'JFMAMJJASOND' : 'EFMAMJJASOND'
  return (
    <Frame
      title={ops ? (en ? 'Operations · this week' : 'Operación · esta semana') : en ? 'Sales · last 12 months' : 'Ventas · últimos 12 meses'}
      en={en}
      kind="kpi"
      meta={<Chip tone="ok">{en ? 'Live' : 'En vivo'}</Chip>}
    >
      <dl className="v-tiles">
        {tiles.map(([k, v, delta, tone], i) => (
          <div key={k} className="v-in" style={d(i)}>
            <dt className="v-k">{k}</dt>
            <dd className="v-num">{v}</dd>
            <dd className="v-delta" data-t={tone}>{delta}</dd>
          </div>
        ))}
      </dl>
      <div className="v-chart v-in" style={d(3)}>
        <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={ops ? 'vg-ops' : 'vg-sales'} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2340b5" stopOpacity="0.22" />
              <stop offset="1" stopColor="#2340b5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[22, 55, 88].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} className="v-grid" />
          ))}
          <path d={area} fill={`url(#${ops ? 'vg-ops' : 'vg-sales'})`} />
          <path d={line} className="v-line" pathLength={1} />
        </svg>
        <span className="v-dot" style={{ left: `${(mx / 300) * 100}%`, top: `${(my / 110) * 100}%` }} />
        <span
          className="v-tip"
          style={{ left: `${(mx / 300) * 100}%`, top: `${(my / 110) * 100}%` }}
        >
          {ops ? (en ? 'Wk 10 · 2.6 h' : 'Sem 10 · 2.6 h') : en ? 'Oct · $1.18M' : 'Oct · $1.18M'}
        </span>
        <div className="v-months">
          {months.split('').map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
      <ul className="v-split">
        {split.map(([name, pct], i) => (
          <li key={name} className="v-in" style={d(4 + i)}>
            <span>{name}</span>
            <i>
              <b style={{ width: `${pct * 2}%` }} />
            </i>
            <em>{pct}%</em>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Flujo ──────────────────────────────────────────────────── */

function Node({
  glyph,
  name,
  sub,
  state,
  i,
  live,
}: {
  glyph: GlyphName
  name: string
  sub: string
  state: ReactNode
  i: number
  live?: boolean
}) {
  return (
    <div className={live ? 'v-node v-in is-live' : 'v-node v-in'} style={d(i)}>
      <span className="v-node-ic">
        <Glyph name={glyph} />
      </span>
      <span className="v-grow">
        <strong>{name}</strong>
        <small>{sub}</small>
      </span>
      <span className="v-node-st">{state}</span>
    </div>
  )
}

/** A split (or a join) drawn with borders, so it lines up with the 2-column
 * branch at every width instead of stretching an SVG over the nodes. */
function Pipeline({ en, invoices }: { en: boolean; invoices?: boolean }) {
  const ok = <Glyph name="check" />
  const n = invoices
    ? en
      ? [
          ['mail', 'Incoming email', 'invoice.pdf attached'],
          ['bolt', 'Read the invoice', 'Tax ID, total, date'],
          ['erp', 'Post to the ERP', 'Accounts payable'],
          ['doc', 'File the PDF', 'Folder by supplier'],
          ['users', 'Notify accounting', 'One line, with the link'],
        ]
      : [
          ['mail', 'Correo entrante', 'factura.pdf adjunta'],
          ['bolt', 'Leer la factura', 'RFC, total y fecha'],
          ['erp', 'Registrar en ERP', 'Cuentas por pagar'],
          ['doc', 'Archivar PDF', 'Carpeta por proveedor'],
          ['users', 'Avisar a contabilidad', 'Una línea, con el enlace'],
        ]
    : en
      ? [
          ['form', 'Web form', 'New request'],
          ['rule', 'Validate', 'Email and phone'],
          ['db', 'Create in CRM', 'Contact and deal'],
          ['users', 'Alert the team', 'Email'],
          ['mail', 'Reply to the client', 'Template, in 2 min'],
        ]
      : [
          ['form', 'Formulario web', 'Nueva solicitud'],
          ['rule', 'Validar datos', 'Correo y teléfono'],
          ['db', 'Crear en CRM', 'Contacto y trato'],
          ['users', 'Avisar al equipo', 'Correo'],
          ['mail', 'Responder al cliente', 'Plantilla, en 2 min'],
        ]
  return (
    <Frame
      title={invoices ? (en ? 'Flow · supplier invoices' : 'Flujo · facturas de proveedor') : en ? 'Flow · new request' : 'Flujo · nueva solicitud'}
      en={en}
      kind="pipeline"
      meta={<Chip tone="brand">{en ? 'Running' : 'En curso'}</Chip>}
    >
      <div className="v-flow">
        <Node glyph={n[0][0] as GlyphName} name={n[0][1]} sub={n[0][2]} state={<time>09:41</time>} i={0} />
        <span className="v-wire" />
        <Node glyph={n[1][0] as GlyphName} name={n[1][1]} sub={n[1][2]} state={ok} i={1} />
        {/* La rama paralela: el bus y sus derivaciones los dibuja
            `.v-branch` en su propio relleno, así que ninguna línea entra
            en una tarjeta ni pasa por detrás de ella. Mismo nodo que el
            resto del flujo. */}
        <div className="v-branch">
          <span className="v-par">{en ? 'In parallel' : 'En paralelo'}</span>
          <div className="v-lane">
            <Node glyph={n[2][0] as GlyphName} name={n[2][1]} sub={n[2][2]} state={ok} i={2} />
          </div>
          <div className="v-lane">
            <Node glyph={n[3][0] as GlyphName} name={n[3][1]} sub={n[3][2]} state={ok} i={3} />
          </div>
        </div>
        <span className="v-wire" />
        <Node
          glyph={n[4][0] as GlyphName}
          name={n[4][1]}
          sub={n[4][2]}
          state={<span className="v-spin" />}
          i={4}
          live
        />
      </div>
      <p className="v-foot v-in" style={d(5)}>
        <span>{en ? 'Run #1287 · 5 steps · 2.1 s' : 'Ejecución #1287 · 5 pasos · 2.1 s'}</span>
      </p>
    </Frame>
  )
}

/* ── Asistente ──────────────────────────────────────────────── */

function Chat({ en }: { en: boolean }) {
  return (
    <Frame
      title={en ? 'Internal assistant' : 'Asistente interno'}
      en={en}
      kind="chat"
      meta={<Chip tone="muted">{en ? '3 sources' : '3 fuentes'}</Chip>}
    >
      <div className="v-chat">
        <p className="v-msg is-me v-in r9-msg" style={d(0)}>
          <Av id="sofia" size={22} className="r9-msg-av" />
          <span>{en ? 'When does order 4471 ship?' : '¿Cuándo sale el pedido 4471?'}</span>
        </p>
        <div className="v-msg is-bot v-in" style={d(1)}>
          <p>
            {en
              ? 'It ships Thursday. The customer asked for pickup at the branch.'
              : 'Sale el jueves. El cliente pidió recogerlo en sucursal.'}
          </p>
          <span className="v-src">
            <Chip tone="brand">{en ? 'Orders' : 'Pedidos'}</Chip>
            <Chip tone="brand">{en ? 'Email · 12/03' : 'Correo · 12/03'}</Chip>
          </span>
        </div>
        <p className="v-msg is-me v-in r9-msg" style={d(2)}>
          <Av id="sofia" size={22} className="r9-msg-av" />
          <span>{en ? 'Draft an email to let them know.' : 'Prepara un correo para avisarle.'}</span>
        </p>
        <div className="v-msg is-bot is-typing v-in" style={d(3)}>
          <Typing label={en ? 'Operations assistant is drafting' : 'El asistente operativo está redactando'} />
        </div>
      </div>
      <div className="v-input v-in" style={d(4)}>
        <span>{en ? 'Ask about your documents' : 'Pregunta sobre tus documentos'}</span>
        <Chip tone="ok">{en ? 'Human review' : 'Revisión humana'}</Chip>
      </div>
    </Frame>
  )
}

/* ── Sistemas conectados ───────────────────────────────────── */

function Systems({ en, cloud }: { en: boolean; cloud?: boolean }) {
  const nodes: [GlyphName, string, string][] = cloud
    ? en
      ? [
          ['globe', 'Web service', '3 instances'],
          ['queue', 'Event queue', '0 pending'],
          ['db', 'Database', 'Backup 02:00'],
          ['pulse', 'Monitoring', 'p95 180 ms'],
        ]
      : [
          ['globe', 'Servicio web', '3 instancias'],
          ['queue', 'Cola de eventos', '0 pendientes'],
          ['db', 'Base de datos', 'Respaldo 02:00'],
          ['pulse', 'Monitoreo', 'p95 180 ms'],
        ]
    : en
      ? [
          ['erp', 'ERP', 'Invoices'],
          ['users', 'CRM', 'Contacts'],
          ['cart', 'E-commerce', 'Orders'],
          ['bank', 'Bank', 'Payments'],
        ]
      : [
          ['erp', 'ERP', 'Facturas'],
          ['users', 'CRM', 'Contactos'],
          ['cart', 'E-commerce', 'Pedidos'],
          ['bank', 'Banco', 'Pagos'],
        ]
  const log: [string, string][] = cloud
    ? [
        ['deploy v1.8.2', 'ok'],
        ['GET /health', '200'],
        ['queue.retry ×2', 'ok'],
      ]
    : [
        ['POST /orders', '201'],
        ['GET /invoices', '200'],
        ['webhook payment.ok', '200'],
      ]
  return (
    <Frame
      title={cloud ? (en ? 'Infrastructure · production' : 'Infraestructura · producción') : en ? 'Integrations' : 'Integraciones'}
      en={en}
      kind="systems"
      meta={<Chip tone="ok">{en ? 'In sync' : 'Sincronizado'}</Chip>}
    >
      <div className="v-hub">
        <svg className="v-hub-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M25 18 L50 50 M75 18 L50 50 M25 82 L50 50 M75 82 L50 50" />
          <path className="v-hub-flow" d="M25 18 L50 50 M75 18 L50 50 M25 82 L50 50 M75 82 L50 50" />
        </svg>
        {nodes.map(([g, name, sub], i) => (
          <div key={name} className={`v-sys v-in v-sys-${i}`} style={d(i)}>
            <span className="v-node-ic">
              <Glyph name={g} />
            </span>
            <span className="v-grow">
              <strong>{name}</strong>
              <small>{sub}</small>
            </span>
            <i className="v-led" />
          </div>
        ))}
        <div className="v-core v-in" style={d(4)}>
          <Glyph name={cloud ? 'cloud' : 'bolt'} />
          <strong>{cloud ? 'Gateway' : 'API'}</strong>
        </div>
      </div>
      <ul className="v-log">
        {log.map(([line, code], i) => (
          <li key={line} className="v-in" style={d(5 + i)}>
            <code>{line}</code>
            <Chip tone="ok">{code}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Core Web Vitals ───────────────────────────────────────── */

function Vitals({ en }: { en: boolean }) {
  const rows: [string, string, string, number, [number, number]][] = [
    ['LCP', en ? 'Largest paint' : 'Carga principal', '1.8 s', 36, [50, 30]],
    ['INP', en ? 'Response to input' : 'Respuesta al toque', '120 ms', 17, [29, 42]],
    ['CLS', en ? 'Layout shift' : 'Estabilidad', '0.04', 11, [29, 42]],
  ]
  const frames = ['0.4 s', '0.8 s', '1.2 s', '1.5 s', '1.8 s']
  return (
    <Frame
      title={en ? 'Core Web Vitals · mobile' : 'Core Web Vitals · móvil'}
      en={en}
      kind="vitals"
      meta={<Chip tone="ok">{en ? 'Passed' : 'Aprobado'}</Chip>}
    >
      <ul className="v-vitals">
        {rows.map(([abbr, name, value, at, [good, mid]], i) => (
          <li key={abbr} className="v-in" style={d(i)}>
            <div className="v-row">
              <span>
                <strong>{abbr}</strong>
                <small>{name}</small>
              </span>
              <b className="v-num-sm">{value}</b>
            </div>
            <span className="v-scale">
              <i data-t="ok" style={{ width: `${good}%` }} />
              <i data-t="warn" style={{ width: `${mid}%` }} />
              <i data-t="bad" style={{ width: `${100 - good - mid}%` }} />
              <em style={{ left: `${at}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="v-film v-in" style={d(3)}>
        <span className="v-k">{en ? 'Load, frame by frame' : 'Carga, cuadro por cuadro'}</span>
        <ol>
          {frames.map((time, i) => (
            <li key={time} data-f={i}>
              <span className="v-frame">
                <i />
                <i />
                <i />
                <i />
              </span>
              <small>{time}</small>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  )
}

/* ── Lighthouse + indexación ───────────────────────────────── */

function Lighthouse({ en }: { en: boolean }) {
  const scores: [string, number][] = en
    ? [['Performance', 98], ['Accessibility', 100], ['Best practices', 100], ['SEO', 100]]
    : [['Rendimiento', 98], ['Accesibilidad', 100], ['Buenas prácticas', 100], ['SEO', 100]]
  const checks: [string, string][] = en
    ? [
        ['sitemap.xml', 'Valid'],
        ['Canonical', 'Matches'],
        ['Structured data', 'FAQ · Article'],
        ['hreflang', 'es-MX · en-US'],
      ]
    : [
        ['sitemap.xml', 'Válido'],
        ['Canonical', 'Coincide'],
        ['Datos estructurados', 'FAQ · Article'],
        ['hreflang', 'es-MX · en-US'],
      ]
  return (
    <Frame title={en ? 'Technical audit' : 'Auditoría técnica'} en={en} kind="lighthouse" meta={<Chip tone="muted">{en ? '/services' : '/servicios'}</Chip>}>
      <ul className="v-rings">
        {scores.map(([name, value], i) => (
          <li key={name} className="v-in" style={d(i)}>
            <Ring value={value} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className="v-index v-in" style={d(4)}>
        <div className="v-row">
          <span className="v-k">{en ? 'Indexed pages' : 'Páginas indexadas'}</span>
          <b className="v-num-sm">128 / 132</b>
        </div>
        <span className="v-meter">
          <b style={{ width: '97%' }} />
        </span>
      </div>
      <ul className="v-list v-list-tight">
        {checks.map(([name, state], i) => (
          <li key={name} className="v-in" style={d(5 + i)}>
            <span className="v-ok">
              <Glyph name="check" />
            </span>
            <span className="v-grow">{name}</span>
            <span className="v-val">{state}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Servicios: 2×2 ────────────────────────────────────────── */

function Modules({ en }: { en: boolean }) {
  return (
    <Frame title={en ? 'Four kinds of work' : 'Cuatro tipos de trabajo'} en={en} kind="modules">
      <div className="v-mods">
        <div className="v-mod v-in" style={d(0)}>
          <span className="v-k">{en ? 'Client portal' : 'Portal de clientes'}</span>
          <span className="v-mini-steps">
            <i data-s="done" />
            <i data-s="done" />
            <i data-s="now" />
            <i />
          </span>
          <small>{en ? 'File, step 3 of 4' : 'Expediente, paso 3 de 4'}</small>
        </div>
        <div className="v-mod v-in" style={d(1)}>
          <span className="v-k">{en ? 'Dashboard' : 'Tablero'}</span>
          <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="v-spark" aria-hidden="true">
            <path d="M0 26 L14 22 L28 24 L42 15 L56 17 L70 9 L84 11 L100 4" pathLength={1} />
          </svg>
          <small>{en ? 'Sales +8%' : 'Ventas +8%'}</small>
        </div>
        <div className="v-mod v-in" style={d(2)}>
          <span className="v-k">{en ? 'Automation' : 'Automatización'}</span>
          <span className="v-mini-flow">
            <i />
            <b />
            <i />
            <b />
            <i />
          </span>
          <small>{en ? 'Form → CRM → email' : 'Formulario → CRM → correo'}</small>
        </div>
        <div className="v-mod v-in" style={d(3)}>
          <span className="v-k">{en ? 'Technical SEO' : 'SEO técnico'}</span>
          <Ring value={98} size="sm" />
          <small>{en ? 'LCP 1.8 s' : 'LCP 1.8 s'}</small>
        </div>
      </div>
    </Frame>
  )
}

/* ── Cotización (precios reales de data/offers) ────────────── */

function Quote({ en }: { en: boolean }) {
  const ids: PriceId[] = ['first', 'portal', 'automation']
  const rows = ids.flatMap((id) => {
    const price = PRICES.find((p) => p.id === id)
    return price ? [price] : []
  })
  return (
    <Frame title={en ? 'Quote · closed scope' : 'Cotización · alcance cerrado'} en={en} kind="quote" meta={<Chip tone="muted">MXN</Chip>}>
      <div className="v-head v-in" style={d(0)}>
        <div>
          <span className="v-k">{en ? 'Quote' : 'Cotización'}</span>
          <strong className="v-id">COT-0107</strong>
        </div>
        <Chip tone="brand">{en ? 'Fixed price' : 'Precio cerrado'}</Chip>
      </div>
      <ul className="v-quote">
        {rows.map((price, i) => (
          <li key={price.id} className="v-in" style={d(1 + i)}>
            <span className="v-grow">
              <strong>{en ? price.en.name : price.es.name}</strong>
            </span>
            <b>{priceLabel(price, en ? 'en' : 'es')}</b>
          </li>
        ))}
      </ul>
      <p className="v-foot v-in" style={d(4)}>
        <Glyph name="check" />
        <span>{en ? 'Scope written before anyone starts' : 'Alcance por escrito antes de empezar'}</span>
      </p>
    </Frame>
  )
}

/* ── Industrias ────────────────────────────────────────────── */

function Industries({ en }: { en: boolean }) {
  const rows: [GlyphName, string, string][] = en
    ? [
        ['crane', 'Construction', 'Site progress'],
        ['box', 'Distributors', 'Orders and stock'],
        ['truck', 'Logistics', 'Shipment tracking'],
        ['gear', 'Manufacturing', 'Line and scrap'],
        ['cal', 'Health', 'Appointments'],
        ['brief', 'Professional services', 'Case files'],
      ]
    : [
        ['crane', 'Construcción', 'Avance de obra'],
        ['box', 'Distribuidores', 'Pedidos e inventario'],
        ['truck', 'Logística', 'Rastreo de guías'],
        ['gear', 'Manufactura', 'Línea y merma'],
        ['cal', 'Salud', 'Agenda y citas'],
        ['brief', 'Servicios profesionales', 'Expedientes'],
      ]
  return (
    <Frame title={en ? 'Six industries' : 'Seis industrias'} en={en} kind="industries">
      <ul className="v-inds">
        {rows.map(([g, name, sys], i) => (
          <li key={name} className="v-in" style={d(i)}>
            <span className="v-node-ic">
              <Glyph name={g} />
            </span>
            <strong>{name}</strong>
            <small>{sys}</small>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Construcción: programa de obra ────────────────────────── */

function Site({ en }: { en: boolean }) {
  const phases: [string, number, number, number][] = en
    ? [
        ['Foundation', 0, 28, 100],
        ['Structure', 18, 40, 85],
        ['Installations', 42, 34, 40],
        ['Finishes', 66, 34, 10],
      ]
    : [
        ['Cimentación', 0, 28, 100],
        ['Estructura', 18, 40, 85],
        ['Instalaciones', 42, 34, 40],
        ['Acabados', 66, 34, 10],
      ]
  return (
    <Frame
      title={en ? 'Site 14 · schedule' : 'Obra 14 · programa'}
      en={en}
      kind="site"
      meta={<Chip tone="muted">{en ? 'Week 9 of 16' : 'Semana 9 de 16'}</Chip>}
    >
      <div className="v-row v-in" style={d(0)}>
        <span>
          <span className="v-k">{en ? 'Overall progress' : 'Avance general'}</span>
          <b className="v-num">58%</b>
        </span>
        <Chip tone="warn">{en ? 'Estimate 4 · in review' : 'Estimación 4 · en revisión'}</Chip>
      </div>
      <div className="v-gantt" style={{ ['--today' as string]: '56%' }}>
        <div className="v-gantt-head">
          <span />
          <span className="v-gantt-weeks">
            {['S1', 'S5', 'S9', 'S13', 'S16'].map((w) => (
              <small key={w}>{en ? w.replace('S', 'W') : w}</small>
            ))}
          </span>
        </div>
        {phases.map(([name, start, width, done], i) => (
          <div key={name} className="v-gantt-row v-in" style={d(1 + i)}>
            <span>{name}</span>
            <span className="v-gantt-track">
              <i style={{ left: `${start}%`, width: `${width}%` }}>
                <b style={{ width: `${done}%` }} />
              </i>
            </span>
          </div>
        ))}
        <span className="v-today">
          <small>{en ? 'today' : 'hoy'}</small>
        </span>
      </div>
    </Frame>
  )
}

/* ── Distribuidores: inventario ────────────────────────────── */

function Orders({ en }: { en: boolean }) {
  const skus: [string, string, string, number, Tone, string][] = en
    ? [
        ['AC-1L', 'Oil 1 L', '1,240', 82, 'ok', 'In stock'],
        ['FL-A20', 'Filter A-20', '86', 18, 'warn', 'Reorder'],
        ['BT-12V', 'Battery 12 V', '312', 54, 'ok', 'In stock'],
        ['LL-R15', 'Tire R15', '58', 12, 'warn', 'Reorder'],
      ]
    : [
        ['AC-1L', 'Aceite 1 L', '1,240', 82, 'ok', 'Con stock'],
        ['FL-A20', 'Filtro A-20', '86', 18, 'warn', 'Reordenar'],
        ['BT-12V', 'Batería 12 V', '312', 54, 'ok', 'Con stock'],
        ['LL-R15', 'Llanta R15', '58', 12, 'warn', 'Reordenar'],
      ]
  return (
    <Frame
      title={en ? 'Stock · North warehouse' : 'Inventario · CEDIS Norte'}
      en={en}
      kind="orders"
      meta={<Chip tone="muted">{en ? '48 orders today' : '48 pedidos hoy'}</Chip>}
    >
      <div className="v-stack v-in" style={d(0)}>
        <span className="v-stack-bar">
          <i style={{ width: '85%' }} data-t="ok" />
          <i style={{ width: '11%' }} data-t="brand" />
          <i style={{ width: '4%' }} data-t="warn" />
        </span>
        <span className="v-legend">
          <span data-t="ok">{en ? 'Packed 41' : 'Surtidos 41'}</span>
          <span data-t="brand">{en ? 'On route 5' : 'En ruta 5'}</span>
          <span data-t="warn">{en ? 'To pack 2' : 'Por surtir 2'}</span>
        </span>
      </div>
      <ul className="v-skus">
        {skus.map(([code, name, qty, level, tone, state], i) => (
          <li key={code} className="v-in" style={d(1 + i)}>
            <span className="v-grow">
              <code>{code}</code>
              <strong>{name}</strong>
            </span>
            <span className="v-level" data-t={tone}>
              <b style={{ width: `${level}%` }} />
              <em />
            </span>
            <b className="v-qty">{qty}</b>
            <Chip tone={tone}>{state}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Logística: ruta ───────────────────────────────────────── */

function Shipments({ en }: { en: boolean }) {
  const stops = ['CEDIS', 'Querétaro', 'León', 'Guadalajara']
  const rows: [string, string, Tone, string][] = en
    ? [
        ['GU-88231', 'Querétaro', 'ok', 'Delivered'],
        ['GU-88236', 'León', 'brand', 'ETA 14:40'],
        ['GU-88240', 'Guadalajara', 'warn', 'Access issue'],
      ]
    : [
        ['GU-88231', 'Querétaro', 'ok', 'Entregada'],
        ['GU-88236', 'León', 'brand', 'Llega 14:40'],
        ['GU-88240', 'Guadalajara', 'warn', 'Incidencia'],
      ]
  return (
    <Frame
      title={en ? 'Route 07 · today' : 'Ruta 07 · hoy'}
      en={en}
      kind="shipments"
      meta={<Chip tone="brand">{en ? 'In transit' : 'En tránsito'}</Chip>}
    >
      <div className="v-route v-in" style={d(0)}>
        <span className="v-route-line">
          <b />
        </span>
        <span className="v-truck">
          <Glyph name="truck" />
        </span>
        <ol>
          {stops.map((stop, i) => (
            <li key={stop} data-s={i < 2 ? 'done' : 'next'}>
              <i />
              <span>{stop}</span>
            </li>
          ))}
        </ol>
      </div>
      <ul className="v-list">
        {rows.map(([guide, city, tone, state], i) => (
          <li key={guide} className="v-in" style={d(1 + i)}>
            <code>{guide}</code>
            <span className="v-grow">{city}</span>
            <Chip tone={tone}>{state}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Manufactura: línea ────────────────────────────────────── */

function Line({ en }: { en: boolean }) {
  const stations: [string, string, Tone][] = en
    ? [
        ['Cutting', '412', 'ok'],
        ['Assembly', '398', 'ok'],
        ['Paint', '371', 'warn'],
        ['Quality', '366', 'ok'],
      ]
    : [
        ['Corte', '412', 'ok'],
        ['Ensamble', '398', 'ok'],
        ['Pintura', '371', 'warn'],
        ['Calidad', '366', 'ok'],
      ]
  const scrap: [string, number][] = [
    [en ? 'Shift 1' : 'Turno 1', 1.8],
    [en ? 'Shift 2' : 'Turno 2', 2.4],
    [en ? 'Shift 3' : 'Turno 3', 1.2],
  ]
  return (
    <Frame
      title={en ? 'Line 2 · morning shift' : 'Línea 2 · turno matutino'}
      en={en}
      kind="line"
      meta={<Chip tone="ok">{en ? 'Running' : 'Operando'}</Chip>}
    >
      <ol className="v-stations">
        {stations.map(([name, pcs, tone], i) => (
          <li key={name} className="v-in" style={d(i)}>
            <span className="v-k">{name}</span>
            <b className="v-num-sm">{pcs}</b>
            <small>
              <i className="v-led" data-t={tone} />
              {en ? 'pcs' : 'pzas'}
            </small>
          </li>
        ))}
      </ol>
      <div className="v-plant">
        <div className="v-oee v-in" style={d(4)}>
          <Ring value={82} />
          <span>
            <span className="v-k">OEE</span>
            <small>{en ? 'Avail. 91 · Perf. 94 · Qual. 96' : 'Disp. 91 · Rend. 94 · Cal. 96'}</small>
          </span>
        </div>
        <ul className="v-scrap v-in" style={d(5)}>
          <li className="v-k">{en ? 'Scrap by shift' : 'Merma por turno'}</li>
          {scrap.map(([shift, pct]) => (
            <li key={shift}>
              <span>{shift}</span>
              <i>
                <b style={{ width: `${(pct / 3) * 100}%` }} />
              </i>
              <em>{pct}%</em>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

/* ── Salud: agenda ─────────────────────────────────────────── */

function Agenda({ en }: { en: boolean }) {
  const rows: [string, string, string, Tone, string][] = en
    ? [
        ['09:00', 'General consultation', 'L. M.', 'ok', 'Confirmed'],
        ['09:30', 'Follow-up', 'R. O.', 'ok', 'Confirmed'],
        ['10:30', 'Lab results review', 'A. P.', 'brand', 'Reminder sent'],
        ['11:00', 'First visit', 'J. S.', 'warn', 'To confirm'],
      ]
    : [
        ['09:00', 'Consulta general', 'L. M.', 'ok', 'Confirmada'],
        ['09:30', 'Seguimiento', 'R. O.', 'ok', 'Confirmada'],
        ['10:30', 'Revisión de estudios', 'A. P.', 'brand', 'Recordatorio'],
        ['11:00', 'Primera vez', 'J. S.', 'warn', 'Por confirmar'],
      ]
  return (
    <Frame
      title={en ? 'Schedule · Tuesday' : 'Agenda · martes'}
      en={en}
      kind="agenda"
      meta={<Chip tone="muted">{en ? '12 visits' : '12 citas'}</Chip>}
    >
      <ol className="v-day">
        {rows.map(([time, what, who, tone, state], i) => (
          <li key={time} className="v-in" style={d(i)} data-t={tone}>
            <time>{time}</time>
            <span className="v-appt">
              <strong>{what}</strong>
              <small>{en ? `Patient ${who}` : `Paciente ${who}`}</small>
            </span>
            <Chip tone={tone}>{state}</Chip>
            {i === 1 ? (
              <span className="v-now">
                <small>10:05</small>
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </Frame>
  )
}

/* ── Servicios profesionales: expedientes ──────────────────── */

function Matters({ en }: { en: boolean }) {
  const cols: [string, [string, string, string][]][] = en
    ? [
        ['To start', [['Employer registration', 'due 05/18', 'MR']]],
        [
          'In progress',
          [
            ['Annual tax return', 'due 05/22', 'CA'],
            ['Lease agreement', 'due 05/24', 'LG'],
          ],
        ],
        ['To sign', [['Power of attorney', 'today', 'MR']]],
      ]
    : [
        ['Por iniciar', [['Alta patronal', 'vence 18/05', 'MR']]],
        [
          'En proceso',
          [
            ['Declaración anual', 'vence 22/05', 'CA'],
            ['Contrato de arrendamiento', 'vence 24/05', 'LG'],
          ],
        ],
        ['Por firmar', [['Poder notarial', 'hoy', 'MR']]],
      ]
  let k = 0
  return (
    <Frame
      title={en ? 'Case files · May' : 'Expedientes · mayo'}
      en={en}
      kind="matters"
      meta={<Chip tone="muted">{en ? '64 h logged' : '64 h registradas'}</Chip>}
    >
      <div className="v-kanban">
        {cols.map(([name, cards], ci) => (
          <section key={name} data-c={ci}>
            <header>
              <span>{name}</span>
              <em>{cards.length}</em>
            </header>
            {cards.map(([title, due, who]) => (
              <div key={title} className="v-card v-in" style={d(k++)}>
                <strong>{title}</strong>
                <span>
                  <small data-t={due === 'hoy' || due === 'today' ? 'warn' : undefined}>{due}</small>
                  <Av id={(({ MR: 'marco', CA: 'camila', LG: 'lucia' }) as Record<string, PersonId>)[who] ?? 'ana'} size={22} />
                </span>
              </div>
            ))}
          </section>
        ))}
      </div>
    </Frame>
  )
}

/* ── Aliados: marca blanca ─────────────────────────────────── */

function Whitelabel({ en }: { en: boolean }) {
  const layers: [string, string, Tone][] = en
    ? [
        ['Your client', 'Sees your brand, your emails, your invoice', 'muted'],
        ['Your brand', 'Portal, dashboard or automation, with your name', 'brand'],
        ['Technical work', 'Code, deployment and changes, by me', 'ok'],
      ]
    : [
        ['Tu cliente', 'Ve tu marca, tus correos y tu factura', 'muted'],
        ['Tu marca', 'Portal, tablero o automatización, con tu nombre', 'brand'],
        ['La parte técnica', 'Código, despliegue y cambios, a mi cargo', 'ok'],
      ]
  return (
    <Frame title={en ? 'White label · who sees what' : 'Marca blanca · quién ve qué'} en={en} kind="whitelabel">
      <ol className="v-layers">
        {layers.map(([name, what, tone], i) => (
          <li key={name} className="v-in" style={d(i)} data-t={tone}>
            <span className="v-layer-mark">{i === 1 ? (en ? 'Your logo' : 'Tu logo') : <Glyph name={i === 0 ? 'users' : 'gear'} />}</span>
            <span className="v-grow">
              <strong>{name}</strong>
              <small>{what}</small>
            </span>
          </li>
        ))}
      </ol>
      <p className="v-foot v-in" style={d(3)}>
        <Glyph name="check" />
        <span>{en ? 'Odoo · CONTPAQi · Excel' : 'Odoo · CONTPAQi · Excel'}</span>
      </p>
    </Frame>
  )
}

/* ── Agenda de 15 minutos ──────────────────────────────────── */

function Calendar({ en }: { en: boolean }) {
  const days = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']
  const slots = ['09:00', '09:30', '10:00', '11:30', '12:00', '16:00']
  return (
    <Frame title={en ? '15-minute call' : 'Llamada de 15 minutos'} en={en} kind="calendar" meta={<Chip tone="muted">{en ? 'Video' : 'Videollamada'}</Chip>}>
      <ol className="v-week v-in" style={d(0)}>
        {days.map((day, i) => (
          <li key={day} data-on={i === 1 ? '1' : undefined}>
            <small>{day}</small>
            <b>{14 + i}</b>
          </li>
        ))}
      </ol>
      <ul className="v-slots">
        {slots.map((slot, i) => (
          <li key={slot} className="v-in" style={d(1 + i)} data-on={i === 2 ? '1' : undefined}>
            {slot}
          </li>
        ))}
      </ul>
      <div className="v-confirm v-in" style={d(7)}>
        <span>
          <strong>{en ? 'Tue 15 · 10:00–10:15' : 'Mar 15 · 10:00–10:15'}</strong>
          <small>{en ? 'Mexico City time' : 'Hora de Ciudad de México'}</small>
        </span>
        <span className="v-btn">{en ? 'Confirm' : 'Confirmar'}</span>
      </div>
    </Frame>
  )
}

/* ── Contacto: el mensaje y su respuesta ───────────────────── */

function Inbox({ en }: { en: boolean }) {
  const fields: [string, string][] = en
    ? [
        ['Company', 'Your company'],
        ['Process', 'Quotes by email'],
      ]
    : [
        ['Empresa', 'Tu empresa'],
        ['Proceso', 'Cotizaciones por correo'],
      ]
  return (
    <Frame title={en ? 'New message' : 'Mensaje nuevo'} en={en} kind="inbox" meta={<Chip tone="ok">{en ? 'Received' : 'Recibido'}</Chip>}>
      <dl className="v-fields">
        {fields.map(([k, v], i) => (
          <div key={k} className="v-in" style={d(i)}>
            <dt className="v-k">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="v-quote-msg v-in" style={d(2)}>
        {en
          ? '“Today every quote is built by hand in a spreadsheet. Can it be a form?”'
          : '«Hoy cada cotización se arma a mano en Excel. ¿Se puede volver un formulario?»'}
      </p>
      <ol className="v-timeline">
        <li className="v-in" style={d(3)} data-s="done">
          <i />
          <span>{en ? 'Received' : 'Recibido'}</span>
          <time>10:02</time>
        </li>
        <li className="v-in" style={d(4)} data-s="done">
          <i />
          <span>{en ? 'Read' : 'Leído'}</span>
          <time>10:15</time>
        </li>
        <li className="v-in" style={d(5)} data-s="now">
          <i />
          <span>{en ? 'Reply' : 'Respuesta'}</span>
          <time>{en ? 'within 24 h' : 'antes de 24 h'}</time>
        </li>
      </ol>
    </Frame>
  )
}

/* ── Ficha de negocio ──────────────────────────────────────── */

function Listing({ en }: { en: boolean }) {
  const checks: [string, Tone, string][] = en
    ? [
        ['Primary category', 'ok', 'Correct'],
        ['Opening hours', 'ok', 'Complete'],
        ['Recent photos', 'warn', 'Add'],
        ['Review replies', 'warn', '3 open'],
      ]
    : [
        ['Categoría principal', 'ok', 'Correcta'],
        ['Horario', 'ok', 'Completo'],
        ['Fotos recientes', 'warn', 'Agregar'],
        ['Respuestas a reseñas', 'warn', '3 abiertas'],
      ]
  return (
    <Frame title={en ? 'Business profile' : 'Perfil de negocio'} en={en} kind="listing" meta={<Chip tone="warn">{en ? '2 fixes' : '2 mejoras'}</Chip>}>
      <div className="v-place v-in" style={d(0)}>
        <span className="v-place-pin">
          <Glyph name="globe" />
        </span>
        <span className="v-grow">
          <strong>{en ? 'Your business' : 'Tu negocio'}</strong>
          <small>{en ? 'Category · Mexico City' : 'Categoría · Ciudad de México'}</small>
          <span className="v-stars">
            <b>4.6</b>
            {[0, 1, 2, 3, 4].map((s) => (
              <Glyph key={s} name="star" />
            ))}
            <small>(128)</small>
          </span>
        </span>
      </div>
      <ul className="v-actions v-in" style={d(1)}>
        <li>{en ? 'Call' : 'Llamar'}</li>
        <li>{en ? 'Directions' : 'Cómo llegar'}</li>
        <li>{en ? 'Website' : 'Sitio web'}</li>
      </ul>
      <ul className="v-list v-list-tight">
        {checks.map(([name, tone, state], i) => (
          <li key={name} className="v-in" style={d(2 + i)}>
            <span className={tone === 'ok' ? 'v-ok' : 'v-warn'}>
              <Glyph name={tone === 'ok' ? 'check' : 'bolt'} />
            </span>
            <span className="v-grow">{name}</span>
            <Chip tone={tone}>{state}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}


/* ── Python · corrida de un proceso ─────────────────────────── */

function PythonRun() {
  const steps: [string, string, Tone][] = [
    ['leer movimientos.csv', '1,284 filas', 'muted'],
    ['validar RFC y montos', 'ok', 'ok'],
    ['cruzar con CFDI', '1,281', 'ok'],
    ['sin comprobante', '3 → revisar', 'warn'],
    ['enviar a finanzas', 'enviado', 'ok'],
  ]
  return (
    <Frame title="conciliar_gastos.py · corrida 08:00" en={false} kind="python-run" meta={<Chip tone="ok">exit 0</Chip>}>
      <div className="v-head v-in" style={d(0)}>
        <div>
          <span className="v-k">Proceso</span>
          <strong className="v-id">Conciliación diaria</strong>
        </div>
        <Chip tone="brand">Python 3.12</Chip>
      </div>
      <ul className="v-log">
        {steps.map(([line, code, tone], i) => (
          <li key={line} className="v-in" style={d(1 + i)}>
            <code>{line}</code>
            <Chip tone={tone}>{code}</Chip>
          </li>
        ))}
      </ul>
      <p className="v-bubble v-in" style={d(7)}>
        <b>Aviso</b>
        <span>3 movimientos esperan a una persona. Nada se marcó solo.</span>
        <time>08:02</time>
      </p>
    </Frame>
  )
}

/* ── Portal · lo que ve tu cliente ──────────────────────────── */

function ClientPortal() {
  const tiles: [string, string, string, Tone][] = [
    ['Pedidos abiertos', '4', 'hoy', 'muted'],
    ['Facturas', '12', 'listas', 'ok'],
    ['Saldo', '$18,420', 'al día', 'ok'],
  ]
  const docs: [string, string, Tone][] = [
    ['Factura F-1182 · XML y PDF', 'Descargar', 'ok'],
    ['Pedido PED-2291 · en ruta', 'Rastrear', 'brand'],
    ['Cotización COT-0417', 'Por aprobar', 'warn'],
  ]
  return (
    <Frame title="Portal · vista de tu cliente" en={false} kind="client-portal" meta={<Chip tone="ok">Sesión segura</Chip>}>
      <dl className="v-tiles">
        {tiles.map(([k, v, delta, tone], i) => (
          <div key={k} className="v-in" style={d(i)}>
            <dt className="v-k">{k}</dt>
            <dd className="v-num">{v}</dd>
            <dd><Chip tone={tone}>{delta}</Chip></dd>
          </div>
        ))}
      </dl>
      <ul className="v-list">
        {docs.map(([name, state, tone], i) => (
          <li key={name} className="v-in" style={d(3 + i)}>
            <Glyph name="doc" />
            <span className="v-grow">{name}</span>
            <Chip tone={tone}>{state}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Integración · mapeo de campos ERP ↔ facturación ────────── */

function ErpMap() {
  const rows: [string, string, Tone][] = [
    ['cliente.rfc → Receptor.Rfc', 'ok', 'ok'],
    ['cliente.cp → DomicilioFiscalReceptor', 'ok', 'ok'],
    ['pedido.total → Comprobante.Total', 'ok', 'ok'],
    ['pedido.uso (vacío) → UsoCFDI', 'regla', 'warn'],
  ]
  const log: [string, string][] = [
    ['webhook pedido.cerrado', '200'],
    ['POST /pac/timbrar', '201'],
    ['PATCH /crm/oportunidad', '200'],
  ]
  return (
    <Frame title="ERP ↔ CRM ↔ facturación" en={false} kind="erp-map" meta={<Chip tone="ok">Sincronizado</Chip>}>
      <ul className="v-list">
        {rows.map(([name, state, tone], i) => (
          <li key={name} className="v-in" style={d(i)}>
            <Glyph name="erp" />
            <span className="v-grow"><code>{name}</code></span>
            <Chip tone={tone}>{state}</Chip>
          </li>
        ))}
      </ul>
      <ul className="v-log">
        {log.map(([line, code], i) => (
          <li key={line} className="v-in" style={d(4 + i)}>
            <code>{line}</code>
            <Chip tone="ok">{code}</Chip>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── Punto de entrada ──────────────────────────────────────── */

export function Visual({ kind, en, compact }: { kind: VisualKind; en: boolean; compact?: boolean }) {
  switch (kind) {
    case 'portal':
      return <Portal en={en} compact={compact} />
    case 'portal-orders':
      return <Portal en={en} orders compact={compact} />
    case 'kpi':
      return <Kpi en={en} />
    case 'kpi-ops':
      return <Kpi en={en} ops />
    case 'pipeline':
      return <Pipeline en={en} />
    case 'pipeline-invoices':
      return <Pipeline en={en} invoices />
    case 'chat':
      return <Chat en={en} />
    case 'systems':
      return <Systems en={en} />
    case 'systems-cloud':
      return <Systems en={en} cloud />
    case 'vitals':
      return <Vitals en={en} />
    case 'lighthouse':
      return <Lighthouse en={en} />
    case 'modules':
      return <Modules en={en} />
    case 'quote':
      return <Quote en={en} />
    case 'industries':
      return <Industries en={en} />
    case 'site':
      return <Site en={en} />
    case 'orders':
      return <Orders en={en} />
    case 'shipments':
      return <Shipments en={en} />
    case 'line':
      return <Line en={en} />
    case 'agenda':
      return <Agenda en={en} />
    case 'matters':
      return <Matters en={en} />
    case 'whitelabel':
      return <Whitelabel en={en} />
    case 'calendar':
      return <Calendar en={en} />
    case 'inbox':
      return <Inbox en={en} />
    case 'python-run':
      return <PythonRun />
    case 'client-portal':
      return <ClientPortal />
    case 'erp-map':
      return <ErpMap />
    case 'listing':
      return <Listing en={en} />
  }
}

/**
 * Cabecera de las páginas internas (ronda 8): la interfaz construida en código
 * es la protagonista, como en la producción anterior, sobre capas de luz con
 * profundidad. Sin fotos de stock.
 */
const AI_KINDS = new Set<VisualKind>(['chat', 'pipeline', 'pipeline-invoices', 'python-run', 'erp-map'])

export function HeroVisual({ kind, en }: { kind: VisualKind; en: boolean }) {
  const x = sceneExtras(kind, en)
  return (
    <div className="hero-visual v8-hv r9-hv">
      <span className="v8-hv-orb v8-hv-orb-a" aria-hidden="true" />
      <span className="v8-hv-orb v8-hv-orb-b" aria-hidden="true" />
      <span className="r10-back" aria-hidden="true" />
      <div className="v8-hv-stage">
        <Visual kind={kind} en={en} />
      </div>
      <MemoryCard en={en} label={x.memory[0]} value={x.memory[1]} className="r9-hv-memory" />
      {AI_KINDS.has(kind) ? (
        <PillStack en={en} title={en ? 'Model per task' : 'Modelo por tarea'} className="r9-hv-pills" />
      ) : (
        <ProfilePicker ids={x.picker} en={en} title={x.pickerTitle} className="r9-hv-picker" />
      )}
      <p className="r9-hv-cap">{en ? 'Example interface · Distribuidora del Bajío' : 'Interfaz de ejemplo · Distribuidora del Bajío'}</p>
    </div>
  )
}
