import type { ArtKind } from '@/data/cases'

/**
 * Mini-interfaz ilustrativa por tipo de caso. Sin logos ni nombres: solo
 * cifras y códigos de EJEMPLO (la tarjeta lleva «Ejemplo ilustrativo»).
 * SVG de servidor, cero JS. El texto accesible lo pone `label`.
 *
 * Paleta: el índigo/violeta del sitio + verde/ámbar de estado, sobre una
 * ventana blanca con riel lateral oscuro, apoyada en un fondo con degradado.
 */
const INK = '#0b0b14'
const MUTED = '#8a8f9c'
const LINE = '#ece9f5'
const BRAND = '#4f46e5'
const VIOLET = '#7c3aed'
const GOOD = '#16a34a'
const WARN = '#d97706'

export function CaseArt({ kind, label, en = false }: { kind: ArtKind; label: string; en?: boolean }) {
  const id = `ca-${kind}`
  return (
    <svg className="case-art" viewBox="0 0 320 180" role="img" aria-label={label}>
      <title>{label}</title>
      <defs>
        <radialGradient id={`${id}-bg`} cx="85%" cy="0%" r="110%">
          <stop offset="0" stopColor="#c7d2fe" />
          <stop offset="0.55" stopColor="#ede9fe" />
          <stop offset="1" stopColor="#f6f5f2" />
        </radialGradient>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={BRAND} stopOpacity="0.28" />
          <stop offset="1" stopColor={BRAND} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor={BRAND} />
        </linearGradient>
        <filter id={`${id}-sh`} x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#1e1b4b" floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="320" height="180" rx="14" fill={`url(#${id}-bg)`} />
      <g filter={`url(#${id}-sh)`}>
        <rect x="14" y="14" width="292" height="152" rx="10" fill="#fff" />
      </g>
      <path d="M24 14h0a10 10 0 0 0-10 10v132a10 10 0 0 0 10 10h14V14z" fill="#16133a" />
      <circle cx="26" cy="30" r="5" fill={BRAND} />
      {[52, 68, 84, 100].map((y, i) => (
        <rect key={y} x="21" y={y} width="10" height="3" rx="1.5" fill={i === 0 ? '#a5b4fc' : '#3b3768'} />
      ))}
      <g fontFamily="inherit" fontSize="7" fill={INK}>
        {body(kind, id, en ? EN : ES)}
      </g>
    </svg>
  )
}


type Dict = typeof ES
const ES = {
  pay: 'Pagos', inv: 'Inventario', req: 'Solicitudes', invc: 'Facturas', routes: 'Rutas', claims: 'Siniestros',
  assist: 'Asistente', contracts: 'Contratos', courses: 'Cursos', expenses: 'Gastos',
  live: 'en vivo', sync: 'sincronizado', new3: '3 nuevas', xml: 'XML ✓', ontime: 'a tiempo', sla: 'SLA 98%',
  online: 'en línea', signed: 'firmado', approved: 'aprobado', volume: 'VOLUMEN', txn: 'OPERACIONES',
  matched: 'CONCILIADO', open: 'ABIERTOS', pending: 'pendiente', stamped: 'timbrada', hook: 'webhook 200 ✓',
  total: 'TOTAL', review: 'Revisión', approve: 'Aprobación', sign: 'Firma', travel: 'Viajes', meals: 'Comidas',
  software: 'Software', other: 'Otros', ok: 'listo', eta: 'llega',
}
const EN: Dict = {
  pay: 'Payments', inv: 'Inventory', req: 'Requests', invc: 'Invoices', routes: 'Routes', claims: 'Claims',
  assist: 'Assistant', contracts: 'Contracts', courses: 'Courses', expenses: 'Expenses',
  live: 'live', sync: 'synced', new3: '3 new', xml: 'XML ✓', ontime: 'on time', sla: 'SLA 98%',
  online: 'online', signed: 'signed', approved: 'approved', volume: 'VOLUME', txn: 'TRANSACTIONS',
  matched: 'MATCHED', open: 'OPEN', pending: 'pending', stamped: 'stamped', hook: 'webhook 200 ✓',
  total: 'TOTAL', review: 'Review', approve: 'Approve', sign: 'Sign', travel: 'Travel', meals: 'Meals',
  software: 'Software', other: 'Other', ok: 'done', eta: 'ETA',
}

function Pill({ x, y, tone, text, end = false }: { x: number; y: number; tone: 'good' | 'warn' | 'brand'; text: string; end?: boolean }) {
  const c = tone === 'good' ? GOOD : tone === 'warn' ? WARN : BRAND
  const bg = tone === 'good' ? '#e7f6ee' : tone === 'warn' ? '#fdf3dc' : '#eef0ff'
  const w = text.length * 4.1 + 10
  if (end) x -= w
  return (
    <g>
      <rect x={x} y={y - 7} width={w} height="10" rx="5" fill={bg} />
      <text x={x + w / 2} y={y} textAnchor="middle" fontSize="6" fontWeight="700" fill={c}>
        {text}
      </text>
    </g>
  )
}

function Kpi({ x, y, w, label, value, delta, tone = 'good' }: { x: number; y: number; w: number; label: string; value: string; delta?: string; tone?: 'good' | 'warn' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="30" rx="6" fill="#faf9ff" stroke={LINE} />
      <text x={x + 7} y={y + 10} fontSize="5.5" fill={MUTED} fontWeight="600">
        {label}
      </text>
      <text x={x + 7} y={y + 23} fontSize="10" fontWeight="800" letterSpacing="-0.3">
        {value}
      </text>
      {delta ? (
        <text x={x + w - 6} y={y + 23} fontSize="6" fontWeight="700" textAnchor="end" fill={tone === 'good' ? GOOD : WARN}>
          {delta}
        </text>
      ) : null}
    </g>
  )
}

function Head({ title, right }: { title: string; right?: string }) {
  return (
    <g>
      <text x="48" y="31" fontSize="8" fontWeight="800">
        {title}
      </text>
      {right ? <Pill x={296} y={31} tone="good" text={right} end /> : null}
      <line x1="48" x2="296" y1="38" y2="38" stroke={LINE} />
    </g>
  )
}

function body(kind: ArtKind, id: string, t: Dict) {
  switch (kind) {
    case 'payments':
      return (
        <>
          <Head title={t.pay} right={t.live} />
          <Kpi x={48} y={44} w={76} label={t.volume} value="$48.2K" delta="+6.1%" />
          <Kpi x={130} y={44} w={76} label={t.txn} value="1,284" delta="+3.4%" />
          <Kpi x={212} y={44} w={84} label={t.matched} value="99.2%" delta="+0.4%" />
          <path className="ca-area" d="M52 150 L80 138 L108 142 L136 126 L164 130 L192 114 L220 118 L248 100 L276 104 L292 92 L292 156 L52 156 Z" fill={`url(#${id}-fill)`} />
          <path className="ca-line" pathLength="1" d="M52 150 L80 138 L108 142 L136 126 L164 130 L192 114 L220 118 L248 100 L276 104 L292 92" fill="none" stroke={BRAND} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="292" cy="92" r="3" fill="#fff" stroke={BRAND} strokeWidth="2" />
          <g>
            <rect x="214" y="80" width="64" height="16" rx="4" fill={INK} />
            <text x="246" y="91" fontSize="6" fontWeight="700" fill="#fff" textAnchor="middle">
              {t.hook}
            </text>
          </g>
        </>
      )
    case 'erp':
      return (
        <>
          <Head title={t.inv} right={t.sync} />
          {[
            ['SKU-1042', 0.82, 'good'],
            ['SKU-2210', 0.56, 'brand'],
            ['SKU-3387', 0.24, 'warn'],
            ['SKU-4105', 0.68, 'good'],
          ].map(([sku, p, tone], i) => (
            <g key={sku as string}>
              <text x="50" y={56 + i * 24} fontSize="6.5" fontWeight="700">
                {sku as string}
              </text>
              <rect x="96" y={51 + i * 24} width="110" height="5" rx="2.5" fill={LINE} />
              <rect x="96" y={51 + i * 24} width={110 * (p as number)} height="5" rx="2.5" fill={tone === 'warn' ? WARN : tone === 'good' ? GOOD : BRAND} />
              <text x="214" y={56 + i * 24} fontSize="6" fill={MUTED} fontWeight="600">
                {Math.round((p as number) * 480)} u
              </text>
            </g>
          ))}
          <circle cx="270" cy="96" r="20" fill="none" stroke={LINE} strokeWidth="7" />
          <circle cx="270" cy="96" r="20" fill="none" stroke={BRAND} strokeWidth="7" strokeDasharray="80 126" transform="rotate(-90 270 96)" />
          <circle cx="270" cy="96" r="20" fill="none" stroke={VIOLET} strokeWidth="7" strokeDasharray="30 126" strokeDashoffset="-80" transform="rotate(-90 270 96)" />
          <text x="270" y="99" fontSize="8" fontWeight="800" textAnchor="middle">
            64%
          </text>
        </>
      )
    case 'hr':
      return (
        <>
          <Head title={t.req} right={t.new3} />
          {[
            ['#4096', 'good', 'OK', '#a5b4fc'],
            ['#4097', 'brand', '2/3', '#c4b5fd'],
            ['#4098', 'warn', '1/3', '#fbcfe8'],
            ['#4099', 'good', 'OK', '#bae6fd'],
          ].map(([idn, tone, s, c], i) => (
            <g key={idn}>
              <circle cx="58" cy={54 + i * 26} r="8" fill={c} />
              <rect x="72" y={49 + i * 26} width="70" height="5" rx="2.5" fill="#d6d3e6" />
              <text x="72" y={62 + i * 26} fontSize="5.5" fill={MUTED} fontWeight="600">
                {idn}
              </text>
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={170 + k * 14} cy={54 + i * 26} r="3.5" fill={k < (s === 'OK' ? 3 : Number(s[0])) ? BRAND : LINE} />
              ))}
              <Pill x={296} end y={57 + i * 26} tone={tone as 'good' | 'warn' | 'brand'} text={s === 'OK' ? t.ok : s} />
            </g>
          ))}
        </>
      )
    case 'invoice':
      return (
        <>
          <Head title={t.invc} right={t.xml} />
          <rect x="50" y="46" width="120" height="110" rx="6" fill="#faf9ff" stroke={LINE} />
          <rect x="60" y="56" width="44" height="6" rx="3" fill={BRAND} />
          {[72, 82, 92, 102].map((y, i) => (
            <g key={y}>
              <rect x="60" y={y} width={70 - i * 8} height="4" rx="2" fill="#d6d3e6" />
              <text x="160" y={y + 4} fontSize="5.5" fontWeight="700" textAnchor="end">
                ${[1250, 830, 2400, 615][i]}
              </text>
            </g>
          ))}
          <line x1="60" x2="160" y1="116" y2="116" stroke={LINE} />
          <text x="60" y="130" fontSize="6" fill={MUTED} fontWeight="700">
            {t.total}
          </text>
          <text x="160" y="131" fontSize="10" fontWeight="800" textAnchor="end">
            $5,095
          </text>
          <circle cx="146" cy="146" r="9" fill="none" stroke={GOOD} strokeWidth="1.6" />
          <path d="M141.5 146l3 3 6-6" fill="none" stroke={GOOD} strokeWidth="1.8" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="182" y={46 + i * 38} width="114" height="30" rx="6" fill={i === 0 ? '#eef0ff' : '#faf9ff'} stroke={i === 0 ? '#c7d2fe' : LINE} />
              <text x="190" y={58 + i * 38} fontSize="6.5" fontWeight="700">
                A-{1042 + i}
              </text>
              <Pill x={290} end y={66 + i * 38} tone={i === 2 ? 'warn' : 'good'} text={i === 2 ? t.pending : t.stamped} />
            </g>
          ))}
        </>
      )
    case 'logistics':
      return (
        <>
          <Head title={t.routes} right={t.ontime} />
          <rect x="48" y="44" width="160" height="112" rx="6" fill="#eef2ff" />
          {[60, 80, 100, 120, 140].map((y) => (
            <line key={y} x1="48" x2="208" y1={y} y2={y} stroke="#dfe3fb" />
          ))}
          {[72, 104, 136, 168].map((x) => (
            <line key={x} x1={x} x2={x} y1="44" y2="156" stroke="#dfe3fb" />
          ))}
          <path className="ca-line" pathLength="1" d="M62 140 C 90 130, 92 96, 120 100 S 160 70, 192 58" fill="none" stroke={BRAND} strokeWidth="2.4" strokeDasharray="1" strokeLinecap="round" />
          <circle cx="62" cy="140" r="5" fill="#fff" stroke={BRAND} strokeWidth="2" />
          <circle cx="120" cy="100" r="4" fill={VIOLET} />
          <path d="M192 48c-5 0-8 4-8 8 0 6 8 13 8 13s8-7 8-13c0-4-3-8-8-8z" fill={BRAND} />
          <circle cx="192" cy="56" r="2.6" fill="#fff" />
          {['14:20', '15:05', '16:40'].map((eta, i) => (
            <g key={eta}>
              <rect x="216" y={46 + i * 36} width="80" height="28" rx="6" fill="#faf9ff" stroke={LINE} />
              <text x="224" y={58 + i * 36} fontSize="6.5" fontWeight="700">
                R-{12 + i}
              </text>
              <text x="224" y={68 + i * 36} fontSize="5.5" fill={MUTED} fontWeight="600">
                {t.eta} {eta}
              </text>
              <circle cx="286" cy={60 + i * 36} r="3" fill={i === 2 ? WARN : GOOD} />
            </g>
          ))}
        </>
      )
    case 'insurance':
      return (
        <>
          <Head title={t.claims} right={t.sla} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const h = [34, 48, 40, 62, 56, 74, 86][i]!
            return <rect key={i} x={54 + i * 20} y={152 - h} width="12" height={h} rx="3" fill={i === 6 ? `url(#${id}-bar)` : '#c7d2fe'} />
          })}
          <line x1="50" x2="196" y1="152" y2="152" stroke={LINE} />
          <path d="M248 48l26 9v20c0 18-12 28-26 33-14-5-26-15-26-33V57z" fill="#eef0ff" stroke={BRAND} strokeWidth="1.6" />
          <path d="M238 78l7 7 14-15" fill="none" stroke={BRAND} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <Kpi x={214} y={120} w={82} label={t.open} value="37" delta="−12%" />
        </>
      )
    case 'chat':
      return (
        <>
          <Head title={t.assist} right={t.online} />
          <rect x="52" y="46" width="120" height="22" rx="8" fill="#f1f0f7" />
          <rect x="60" y="53" width="90" height="4" rx="2" fill="#c9c6d6" />
          <rect x="60" y="60" width="60" height="4" rx="2" fill="#c9c6d6" />
          <rect x="150" y="76" width="140" height="30" rx="8" fill={BRAND} />
          <rect x="160" y="84" width="110" height="4" rx="2" fill="#c7d2fe" />
          <rect x="160" y="92" width="80" height="4" rx="2" fill="#c7d2fe" />
          <circle cx="62" cy="122" r="7" fill={VIOLET} />
          <path d="M59 122l2 2 4-4" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="74" y="114" width="96" height="18" rx="8" fill="#f1f0f7" />
          {[0, 1, 2].map((i) => (
            <circle key={i} className="ca-typing" cx={88 + i * 9} cy="123" r="2.4" fill="#9ca3af" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
          <rect x="52" y="142" width="244" height="16" rx="8" fill="#fff" stroke={LINE} />
          <circle cx="286" cy="150" r="5" fill={BRAND} />
        </>
      )
    case 'contract':
      return (
        <>
          <Head title={t.contracts} right={t.signed} />
          <rect x="54" y="46" width="112" height="110" rx="6" fill="#faf9ff" stroke={LINE} />
          {[58, 68, 78, 88, 98].map((y, i) => (
            <rect key={y} x="64" y={y} width={88 - (i % 3) * 14} height="4" rx="2" fill="#d6d3e6" />
          ))}
          <path className="ca-line" pathLength="1" d="M66 134c8-10 14 6 22-4s12 4 20-2 10 2 16-3" fill="none" stroke={BRAND} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1" />
          <line x1="64" x2="150" y1="142" y2="142" stroke={MUTED} strokeWidth="0.8" />
          {[t.review, t.approve, t.sign].map((step, i) => (
            <g key={step}>
              <circle cx="190" cy={58 + i * 32} r="8" fill={i < 2 ? BRAND : '#eef0ff'} stroke={BRAND} />
              {i < 2 ? <path d={`M186 ${58 + i * 32}l3 3 5-5`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /> : null}
              {i < 2 ? <line x1="190" x2="190" y1={66 + i * 32} y2={82 + i * 32} stroke={BRAND} strokeWidth="1.4" /> : null}
              <text x="204" y={61 + i * 32} fontSize="7" fontWeight="700">
                {step}
              </text>
            </g>
          ))}
        </>
      )
    case 'education':
      return (
        <>
          <Head title={t.courses} right="72%" />
          {[0, 1, 2].map((i) => {
            const p = [0.92, 0.64, 0.3][i]!
            const cx = 82 + i * 72
            return (
              <g key={i}>
                <circle cx={cx} cy="84" r="22" fill="none" stroke={LINE} strokeWidth="6" />
                <circle cx={cx} cy="84" r="22" fill="none" stroke={i === 2 ? VIOLET : BRAND} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${138 * p} 138`} transform={`rotate(-90 ${cx} 84)`} />
                <text x={cx} y="87" fontSize="8" fontWeight="800" textAnchor="middle">
                  {Math.round(p * 100)}%
                </text>
                <rect x={cx - 24} y="118" width="48" height="5" rx="2.5" fill="#d6d3e6" />
                <rect x={cx - 16} y="128" width="32" height="4" rx="2" fill={LINE} />
              </g>
            )
          })}
          <rect x="262" y="52" width="34" height="96" rx="6" fill="#faf9ff" stroke={LINE} />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x="270" y={62 + k * 17} width="18" height="9" rx="3" fill={k < 3 ? '#c7d2fe' : LINE} />
          ))}
        </>
      )
    case 'expenses':
      return (
        <>
          <Head title={t.expenses} right={t.approved} />
          {[
            [t.travel, 0.78, BRAND],
            [t.meals, 0.46, VIOLET],
            [t.software, 0.62, '#0ea5e9'],
            [t.other, 0.22, WARN],
          ].map(([name, p, c], i) => (
            <g key={name as string}>
              <text x="50" y={56 + i * 22} fontSize="6.5" fontWeight="700">
                {name as string}
              </text>
              <rect x="94" y={51 + i * 22} width="110" height="6" rx="3" fill={LINE} />
              <rect x="94" y={51 + i * 22} width={110 * (p as number)} height="6" rx="3" fill={c as string} />
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i} transform={`rotate(${i ? 6 : -4} ${250 + i * 10} 100)`}>
              <rect x={220 + i * 12} y={50 + i * 10} width="62" height="86" rx="4" fill="#fff" stroke={LINE} />
              <rect x={228 + i * 12} y={60 + i * 10} width="30" height="5" rx="2.5" fill={BRAND} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={228 + i * 12} y={72 + k * 9 + i * 10} width={44 - k * 6} height="3.5" rx="1.75" fill="#d6d3e6" />
              ))}
              <text x={274 + i * 12} y={128 + i * 10} fontSize="8" fontWeight="800" textAnchor="end">
                ${i ? '86' : '142'}
              </text>
            </g>
          ))}
        </>
      )
  }
}
