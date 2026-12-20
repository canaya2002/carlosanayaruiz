import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing, type StaticPathname } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import type { Locale } from '@/data/types'
import { getCroSolution, type CroSolutionId } from '@/data/cro-solutions'
import { generatePageMetadata } from '@/lib/seo'
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
} from '@/lib/schema'
import { NAP, routeUrl, SITE_CONFIG } from '@/lib/constants'
import { AgendaCta } from '@/components/agenda-cta'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { CroHeroVisual } from '@/components/sections/cro-hero-visuals'
import { TEAM } from '@/data/team'
import {
  Award,
  Building2,
  CalendarDays,
  CircleCheck,
  CircleX,
  Clock,
  Database,
  FileText,
  Folder,
  GitBranch,
  HardDriveDownload,
  KeyRound,
  Layers,
  Lock,
  PhoneOff,
  Plug,
  Receipt,
  Repeat,
  ShieldCheck,
  Table2,
  TriangleAlert,
  Users,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export async function croLandingMetadata(
  paramsPromise: Promise<{ locale: string }>,
  id: CroSolutionId
): Promise<Metadata> {
  const { locale: rawLocale } = await paramsPromise
  if (!hasLocale(routing.locales, rawLocale)) notFound()
  const locale = rawLocale as Locale
  const spec = getCroSolution(id, locale)
  return generatePageMetadata({
    locale,
    route: spec.routeKey,
    title: spec.metaTitle,
    description: spec.metaDescription,
  })
}

const RELATED_LINKS: { id: CroSolutionId; href: StaticPathname; es: string; en: string; tagEs: string; tagEn: string }[] = [
  {
    id: 'despachos',
    href: '/soluciones/automatizacion-despachos-contables',
    es: 'Automatización para Despachos Contables',
    en: 'Automation for Accounting Firms',
    tagEs: 'Desde $25,000 MXN · Caso real',
    tagEn: 'From $25,000 MXN · Verified case',
  },
  {
    id: 'distribuidoras',
    href: '/soluciones/portal-pedidos-cobranza-distribuidoras',
    es: 'Portal de Pedidos y Cobranza para Distribuidoras',
    en: 'B2B Order & Collections Portal for Distributors',
    tagEs: 'Desde $45,000 MXN · Sin cambiar ERP',
    tagEn: 'From $45,000 MXN · Keep your ERP',
  },
  {
    id: 'manufactura',
    href: '/soluciones/cotizador-produccion-manufactura',
    es: 'Cotizador Técnico y Producción para Manufactura',
    en: 'Technical Quoting & Production for Manufacturing',
    tagEs: 'Desde $50,000 MXN · Adiós Excel',
    tagEn: 'From $50,000 MXN · Replace Excel',
  },
  {
    id: 'primera-version',
    href: '/primera-version-5-dias',
    es: 'Primera Versión Funcional en 5 Días ($0)',
    en: 'Working First Version in 5 Days ($0)',
    tagEs: '3 cupos/mes · Reglas y garantías',
    tagEn: '3 slots/month · Rules & guarantees',
  },
]

/* ── Lo visual de cada nicho: foto del «después», iconos y flujo de datos ── */
type Bi = { es: string; en: string }
const NICHE: Record<
  CroSolutionId,
  {
    photo: string
    photoW: number
    photoH: number
    photoAlt: Bi
    metricIcons: LucideIcon[]
    painIcons: LucideIcon[]
    flow: [Bi, Bi, Bi]
    flowNote: [Bi, Bi, Bi]
    integrations: string[]
  }
> = {
  despachos: {
    photo: '/photos/caso-facturas-3a12ee98.jpg',
    photoW: 1800,
    photoH: 1013,
    photoAlt: { es: 'Revisión de facturas y comprobantes fiscales en un despacho', en: 'Reviewing invoices and tax receipts at a firm' },
    metricIcons: [Folder, FileText, Clock, ShieldCheck],
    painIcons: [PhoneOff, Table2, Wallet],
    flow: [
      { es: 'Portal del cliente', en: 'Client portal' },
      { es: 'Motor CFDI + 69-B', en: 'CFDI + 69-B engine' },
      { es: 'Expediente y tablero', en: 'Case file & dashboard' },
    ],
    flowNote: [
      { es: 'PDF, XML y estados de cuenta', en: 'PDF, XML & statements' },
      { es: 'Valida, cruza y alerta', en: 'Validates, matches, alerts' },
      { es: 'Por cliente y periodo', en: 'By client & period' },
    ],
    integrations: ['SAT / CFDI 4.0', 'Lista 69-B', 'CONTPAQi', 'Aspel', 'WhatsApp', 'Correo'],
  },
  distribuidoras: {
    photo: '/photos/ind-distribuidores-e72ae9b7.jpg',
    photoW: 1800,
    photoH: 1200,
    photoAlt: { es: 'Almacén de una distribuidora con pedidos listos para salir', en: 'Distributor warehouse with orders ready to ship' },
    metricIcons: [Layers, Building2, Zap, Lock],
    painIcons: [Repeat, Wallet, PhoneOff],
    flow: [
      { es: 'Portal B2B 24/7', en: '24/7 B2B portal' },
      { es: 'Reglas de precio y crédito', en: 'Price & credit rules' },
      { es: 'Tu ERP sin migrar', en: 'Your ERP, unchanged' },
    ],
    flowNote: [
      { es: 'Pedido del cliente', en: 'Customer order' },
      { es: 'Lista, límite y vencidos', en: 'List, limit & overdue' },
      { es: 'CONTPAQi · SAP · Odoo', en: 'CONTPAQi · SAP · Odoo' },
    ],
    integrations: ['CONTPAQi', 'Aspel SAE', 'SAP B1', 'Odoo', 'WhatsApp', 'ERP / SQL'],
  },
  manufactura: {
    photo: '/photos/ind-manufactura-78f52ab2.jpg',
    photoW: 1800,
    photoH: 723,
    photoAlt: { es: 'Línea de manufactura con piezas metálicas en proceso', en: 'Manufacturing line with metal parts in process' },
    metricIcons: [Layers, Building2, Zap, Lock],
    painIcons: [Table2, Repeat, Clock],
    flow: [
      { es: 'Cotizador paramétrico', en: 'Parametric quoter' },
      { es: 'Orden de producción', en: 'Work order' },
      { es: 'Tablero de planta', en: 'Plant dashboard' },
    ],
    flowNote: [
      { es: 'Material, espesor, volumen', en: 'Material, gauge, volume' },
      { es: 'Corte → Doblez → QA', en: 'Cut → Bend → QA' },
      { es: 'Avance para dirección', en: 'Progress for leadership' },
    ],
    integrations: ['ERP / SQL', 'SAP B1', 'Odoo', 'CONTPAQi', 'Excel (importación)', 'WhatsApp'],
  },
  'primera-version': {
    photo: '/photos/practica-equipo-f4a2e036.jpg',
    photoW: 1800,
    photoH: 1168,
    photoAlt: { es: 'Equipo de ingeniería revisando una primera versión', en: 'Engineering team reviewing a first version' },
    metricIcons: [CalendarDays, Users, Wallet, Lock],
    painIcons: [Receipt, TriangleAlert, Table2],
    flow: [
      { es: 'Carta de alcance', en: 'Scope letter' },
      { es: 'Primera versión', en: 'First version' },
      { es: 'Fase 1 a precio fijo', en: 'Fixed-price Phase 1' },
    ],
    flowNote: [
      { es: '1 página, día 1', en: '1 page, day 1' },
      { es: 'Con tus datos, día 5', en: 'With your data, day 5' },
      { es: 'Solo si te sirve', en: 'Only if it fits' },
    ],
    integrations: ['SAT / CFDI', 'CONTPAQi', 'SAP B1', 'Odoo', 'WhatsApp', 'ERP / SQL'],
  },
}

const TEAM_CARDS: Record<string, { photo: string; short: string }> = {
  'juan-pablo-mendoza-alcazar': { photo: '/equipo/juan-pablo-mendoza.webp', short: 'Juan Pablo Mendoza' },
  'ximena-fernanda-valdes-robles': { photo: '/equipo/ximena-valdes.webp', short: 'Ximena Valdés' },
  'jorge-alejandro-cardenas-villasenor': { photo: '/equipo/jorge-cardenas.webp', short: 'Jorge Cárdenas' },
}

export async function CroLandingView({
  params: paramsPromise,
  id,
}: {
  params: Promise<{ locale: string }>
  id: CroSolutionId
}) {
  const { locale: rawLocale } = await paramsPromise
  if (!hasLocale(routing.locales, rawLocale)) notFound()
  setRequestLocale(rawLocale)
  const locale = rawLocale as Locale
  const en = locale === 'en'
  const L = (b: Bi) => (en ? b.en : b.es)
  const spec = getCroSolution(id, locale)
  const niche = NICHE[id]

  const pageUrl = routeUrl(spec.routeKey, locale)
  const breadcrumb = generateBreadcrumbSchema(
    [
      { name: en ? 'Home' : 'Inicio', route: 'home' },
      { name: en ? 'Services' : 'Servicios', route: 'services' },
      { name: spec.nicheLabel, route: spec.routeKey },
    ],
    locale
  )
  const webPage = generateWebPageSchema({
    route: spec.routeKey,
    name: spec.metaTitle,
    description: spec.metaDescription,
    locale,
  })
  const faqSchema = generateFAQSchema(spec.faqs, { pageUrl, locale })
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: spec.serviceName,
    serviceType: spec.serviceType,
    description: spec.metaDescription,
    url: pageUrl,
    areaServed: { '@type': 'Country', name: 'Mexico' },
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.businessName,
      url: SITE_CONFIG.url,
      telephone: NAP.phone,
      email: NAP.email,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'MXN',
      availability: 'https://schema.org/LimitedAvailability',
      description: spec.priceRangeDetail,
    },
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [webPage, breadcrumb, serviceSchema, faqSchema],
  }

  const otherLinks = RELATED_LINKS.filter((item) => item.id !== id)
  const directors = TEAM.filter((m) => m.slug !== 'carlos-anaya-ruiz')
  const isVerifiedCase = id === 'despachos'
  // Píldora del héroe: corta, para que las dos quepan en una fila.
  const heroPrice =
    id === 'primera-version'
      ? en
        ? '$0 · Phase 1 from $25,000 MXN'
        : '$0 · Fase 1 desde $25,000 MXN'
      : spec.priceBadge.replace(/^Proyectos /, '')

  return (
    <div className="cro-page cx">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      {/* ── HERO A DOS COLUMNAS: OFERTA + SHOWCASE INTERACTIVO ── */}
      <section className="cx-hero" aria-labelledby="cro-hero-title">
        <div className="cx-hero-atmo" aria-hidden="true" />
        <div className="cx-wrap cx-hero-grid">
          <div className="cx-hero-copy">
            <nav className="cx-crumb" aria-label="Breadcrumb">
              <Link href="/">{en ? 'Home' : 'Inicio'}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/servicios">{en ? 'Services' : 'Servicios'}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{spec.nicheLabel}</span>
            </nav>

            <p className="cx-eyebrow cx-in">
              <span className="cx-pulse" aria-hidden="true" />
              {spec.eyebrow}
            </p>
            <h1 id="cro-hero-title" className="cx-h1">
              {spec.title}
            </h1>
            <p className="cx-lead cx-in" style={{ ['--d' as string]: '80ms' }}>
              {spec.subtitle}
            </p>

            <ul className="cx-pills cx-in" style={{ ['--d' as string]: '140ms' }}>
              <li className="cx-pill cx-pill-price">{heroPrice}</li>
              <li className="cx-pill cx-pill-slot">
                <span className="cx-pulse" aria-hidden="true" />
                {en ? '3 slots / month' : '3 cupos al mes'}
              </li>
            </ul>

            <div className="cx-cta-row cx-in" style={{ ['--d' as string]: '200ms' }}>
              <AgendaCta className="btn-primary" location={`cro-hero-${id}`}>
                {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </AgendaCta>
              <WhatsAppCta
                placement={`cro-hero-${id}`}
                label={en ? 'Message on WhatsApp' : 'Escribir por WhatsApp'}
                message={spec.whatsappMessage}
              />
            </div>

            <ul className="cx-trust cx-in" style={{ ['--d' as string]: '260ms' }}>
              <li>{en ? 'Formal CFDI invoice' : 'Factura CFDI formal'}</li>
              <li>{en ? '100% client IP' : '100% IP del cliente'}</li>
              <li>{en ? 'CEO involved + dedicated Account Executive' : 'CEO involucrado + Ejecutivo de Cuenta dedicado'}</li>
              <li>{en ? 'Since 2024' : 'Desde 2024'}</li>
            </ul>
          </div>

          <div className="cx-hero-visual">
            <CroHeroVisual id={id} en={en} />
          </div>
        </div>
      </section>

      {/* ── BANDA DE MÉTRICAS ── */}
      <section className="cx-band" aria-labelledby="cro-proof-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">
              {isVerifiedCase
                ? en
                  ? 'Verified case · accounting & legal firm'
                  : 'Caso real verificable · despacho contable-legal'
                : en
                  ? 'Firm track record'
                  : 'Trayectoria de la firma'}
            </p>
            <h2 id="cro-proof-title" className="cx-h2">
              {en ? 'Verifiable metrics & real execution' : 'Resultados verificables y operación real'}
            </h2>
          </div>
          <ul className="cx-metrics">
            {spec.proofMetrics.map((m, k) => {
              const Icon = niche.metricIcons[k] ?? CircleCheck
              return (
                <li key={m.label} className="cx-metric">
                  <span className="cx-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <strong className="cx-metric-val">{m.value}</strong>
                  <span className="cx-metric-label">{m.label}</span>
                  <small className="cx-metric-note">{m.note}</small>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* ── ANTES VS. DESPUÉS ── */}
      <section className="cx-band cx-band-tint" aria-labelledby="cro-pain-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'Before vs. after' : 'Antes vs. después'}</p>
            <h2 id="cro-pain-title" className="cx-h2">
              {en ? 'Where time and money leak today—and what replaces it' : 'Dónde se fuga dinero y tiempo hoy, y qué lo reemplaza'}
            </h2>
          </div>
          <div className="cx-split">
            <article className="cx-before">
              <div className="cx-split-head">
                <span className="cx-badge cx-badge-before">{en ? 'Before' : 'Antes'}</span>
                <h3>{en ? 'Today · operational leak' : 'Hoy · fuga operativa'}</h3>
              </div>
              <ul className="cx-split-list">
                {spec.pains.map((item, k) => {
                  const Icon = niche.painIcons[k] ?? TriangleAlert
                  return (
                    <li key={item.title}>
                      <span className="cx-split-ico cx-split-ico-before" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </article>

            <article className="cx-after">
              <div className="cx-after-photo">
                <Image
                  src={niche.photo}
                  alt={L(niche.photoAlt)}
                  width={niche.photoW}
                  height={niche.photoH}
                  sizes="(min-width: 64rem) 560px, 100vw"
                  loading="lazy"
                />
              </div>
              <div className="cx-split-head">
                <span className="cx-badge cx-badge-after">{en ? 'After' : 'Después'}</span>
                <h3>{en ? 'With your custom system' : 'Con tu sistema a medida'}</h3>
              </div>
              <ul className="cx-split-list">
                {spec.deliverables.map((item) => (
                  <li key={item.title}>
                    <span className="cx-split-ico cx-split-ico-after" aria-hidden="true">
                      <CircleCheck size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ── BENTO: ARQUITECTURA, INTEGRACIONES, SEGURIDAD ── */}
      <section className="cx-band" aria-labelledby="cro-arch-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'Architecture & integrations' : 'Arquitectura e integraciones'}</p>
            <h2 id="cro-arch-title" className="cx-h2">
              {en ? 'Built on what you already run' : 'Construido sobre lo que ya usas'}
            </h2>
          </div>
          <div className="cx-bento">
            <article className="cx-tile cx-tile-flow">
              <p className="cx-tile-kicker">
                <Workflow size={15} strokeWidth={1.75} aria-hidden="true" />
                {en ? 'Data flow' : 'Flujo de datos'}
              </p>
              <ol className="cx-flow">
                {niche.flow.map((node, k) => (
                  <li key={node.es} className="cx-node">
                    <span className="cx-node-idx" aria-hidden="true">
                      {k === 0 ? <HardDriveDownload size={16} /> : k === 1 ? <GitBranch size={16} /> : <Database size={16} />}
                    </span>
                    <strong>{L(node)}</strong>
                    <small>{L(niche.flowNote[k])}</small>
                  </li>
                ))}
              </ol>
            </article>

            <article className="cx-tile cx-tile-int">
              <p className="cx-tile-kicker">
                <Plug size={15} strokeWidth={1.75} aria-hidden="true" />
                {en ? 'Integrations' : 'Integraciones'}
              </p>
              <ul className="cx-chips">
                {niche.integrations.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <p className="cx-tile-note">
                {en ? 'No ERP migration. We connect via API, exports, or SQL.' : 'Sin migrar tu ERP. Conectamos por API, exportaciones o SQL.'}
              </p>
            </article>

            <article className="cx-tile cx-tile-sec">
              <p className="cx-tile-kicker">
                <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />
                {en ? 'Security & continuity' : 'Seguridad y continuidad'}
              </p>
              <ul className="cx-ticks">
                <li>{en ? 'Role-based access' : 'Accesos por rol'}</li>
                <li>{en ? 'Automatic backups' : 'Respaldos automáticos'}</li>
                <li>{en ? 'Change log per record' : 'Bitácora de cambios'}</li>
              </ul>
            </article>

            <article className="cx-tile cx-tile-own">
              <p className="cx-tile-kicker">
                <KeyRound size={15} strokeWidth={1.75} aria-hidden="true" />
                {en ? 'Ownership' : 'Propiedad'}
              </p>
              <strong className="cx-tile-big">100% IP</strong>
              <p className="cx-tile-note">
                {en ? 'Repository in your account from Phase 1 · formal CFDI invoice.' : 'Repositorio en tu cuenta desde Fase 1 · factura CFDI formal.'}
              </p>
            </article>

            <article className="cx-tile cx-tile-time">
              <p className="cx-tile-kicker">
                <CalendarDays size={15} strokeWidth={1.75} aria-hidden="true" />
                {en ? 'First version' : 'Primera versión'}
              </p>
              <strong className="cx-tile-big">{en ? '5 days' : '5 días'}</strong>
              <p className="cx-tile-note">{en ? 'Business days, with your sample data, at $0.' : 'Hábiles, con tus datos de muestra, sin costo.'}</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── QUÉ INCLUYE / NO INCLUYE (primera-version) ── */}
      {spec.included && spec.notIncluded ? (
        <section className="cx-band cx-band-tint" aria-labelledby="cro-scope-title">
          <div className="cx-wrap">
            <div className="cx-head">
              <p className="cx-kicker">{en ? 'Clear boundaries' : 'Alcance transparente'}</p>
              <h2 id="cro-scope-title" className="cx-h2">
                {en ? 'What the 5-day first version includes (and what it does not)' : 'Qué incluye la primera versión en 5 días (y qué no)'}
              </h2>
            </div>
            <div className="cx-split">
              <article className="cx-after cx-after-plain">
                <div className="cx-split-head">
                  <span className="cx-badge cx-badge-after">$0</span>
                  <h3>{en ? 'Included at $0' : 'Incluido sin costo ($0)'}</h3>
                </div>
                <ul className="cx-ticks cx-ticks-lg">
                  {spec.included.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
              <article className="cx-before">
                <div className="cx-split-head">
                  <span className="cx-badge cx-badge-neutral">{en ? 'Phase 1' : 'Fase 1'}</span>
                  <h3>{en ? 'Not included (scoped in Phase 1)' : 'No incluido (entra en Fase 1)'}</h3>
                </div>
                <ul className="cx-ticks cx-ticks-lg cx-ticks-x">
                  {spec.notIncluded.map((line) => (
                    <li key={line}>
                      <CircleX size={15} strokeWidth={1.75} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      ) : null}

      {spec.gateRules ? (
        <section className="cx-band" aria-labelledby="cro-gate-title">
          <div className="cx-wrap">
            <div className="cx-head">
              <p className="cx-kicker">
                <Lock size={13} strokeWidth={2} aria-hidden="true" />
                {en ? 'Qualification gate · 3 slots/month' : 'Candado de calidad · 3 cupos al mes'}
              </p>
              <h2 id="cro-gate-title" className="cx-h2">
                {en ? '5 requirements to reserve one of the 3 monthly slots' : 'Los 5 requisitos para apartar uno de los 3 cupos mensuales'}
              </h2>
            </div>
            <ol className="cx-gate">
              {spec.gateRules.map((rule) => (
                <li key={rule.num}>
                  <span className="cx-gate-num">{rule.num}</span>
                  <h3>{rule.title}</h3>
                  <p>{rule.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ── TIMELINE: LOS 5 DÍAS ── */}
      <section className="cx-band cx-band-tint" aria-labelledby="cro-days-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'How we work' : 'Así son los 5 días hábiles'}</p>
            <h2 id="cro-days-title" className="cx-h2">
              {en ? 'From a 15-minute call to working software in 5 business days' : 'De una llamada de 15 minutos a tu proceso funcionando en 5 días'}
            </h2>
          </div>
          <ol className="cx-timeline">
            {spec.fiveDays.map((step, k) => (
              <li key={step.day} className={k === spec.fiveDays.length - 1 ? 'is-last' : undefined}>
                <span className="cx-tl-dot" aria-hidden="true" />
                <span className="cx-tl-day">{step.day}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── RESPALDO REAL: CEO + EQUIPO ── */}
      <section className="cx-band" aria-labelledby="cro-team-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'Firm with a real team' : 'Firma con equipo real'}</p>
            <h2 id="cro-team-title" className="cx-h2">
              {en ? 'The CEO stays in your project, start to finish' : 'El CEO se queda en tu proyecto de principio a fin'}
            </h2>
          </div>
          <div className="cx-team">
            <figure className="cx-ceo">
              <div className="cx-ceo-photo">
                <Image
                  src="/carlos-anaya-ruiz-estudio-hombros-851.avif"
                  alt={en ? 'Carlos Anaya Ruiz, Founder & CEO' : 'Carlos Anaya Ruiz, Fundador y Director General'}
                  width={851}
                  height={710}
                  sizes="(min-width: 64rem) 440px, 100vw"
                  loading="lazy"
                />
              </div>
              <figcaption>
                <strong>Carlos Anaya Ruiz</strong>
                <span>{en ? 'Founder & CEO · PMP · Scrum Master' : 'Fundador y Director General · PMP · Scrum Master'}</span>
              </figcaption>
            </figure>

            <div className="cx-team-side">
              <ul className="cx-stats">
                <li>
                  <strong>40</strong>
                  <span>{en ? 'projects' : 'proyectos'}</span>
                </li>
                <li>
                  <strong>25</strong>
                  <span>{en ? 'companies' : 'empresas'}</span>
                </li>
                <li>
                  <strong>USD 150K</strong>
                  <span>{en ? 'billed' : 'facturados'}</span>
                </li>
                <li>
                  <strong>+25,000</strong>
                  <span>{en ? 'followers' : 'seguidores en redes'}</span>
                </li>
              </ul>

              <ul className="cx-pillars">
                <li>
                  <Award size={16} strokeWidth={1.75} aria-hidden="true" />
                  {en ? 'CEO involved from start to finish' : 'CEO involucrado de principio a fin'}
                </li>
                <li>
                  <Users size={16} strokeWidth={1.75} aria-hidden="true" />
                  {en ? 'Dedicated human Account Executive' : 'Ejecutivo de Cuenta humano dedicado'}
                </li>
                <li>
                  <KeyRound size={16} strokeWidth={1.75} aria-hidden="true" />
                  {en ? '100% client IP' : '100% IP del cliente'}
                </li>
                <li>
                  <Receipt size={16} strokeWidth={1.75} aria-hidden="true" />
                  {en ? 'CFDI invoice · Persona Física con Actividad Empresarial' : 'Factura CFDI · Persona Física con Actividad Empresarial'}
                </li>
              </ul>

              <ul className="cx-directors">
                {directors.map((m) => (
                  <li key={m.slug}>
                    <span className="cx-director-photo">
                      <Image
                        src={TEAM_CARDS[m.slug]?.photo ?? m.image}
                        alt={m.name}
                        width={800}
                        height={1421}
                        sizes="96px"
                        loading="lazy"
                      />
                    </span>
                    <strong>{TEAM_CARDS[m.slug]?.short ?? m.name}</strong>
                    <small>{en ? m.role.en : m.role.es}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── TABLA COMPARATIVA ── */}
      <section className="cx-band cx-band-tint" aria-labelledby="cro-compare-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'Honest comparison' : 'Comparativa sin adornos'}</p>
            <h2 id="cro-compare-title" className="cx-h2">
              {en ? 'Why B2B companies choose us over paid discoveries or SaaS lock-in' : 'Por qué empresas B2B nos eligen frente a diagnósticos pagados o rentas perpetuas'}
            </h2>
          </div>
          <div className="cx-table-scroll" tabIndex={0} role="region" aria-labelledby="cro-compare-title">
            <table className="cx-table">
              <thead>
                <tr>
                  <th scope="col">{en ? 'Criteria' : 'Criterio'}</th>
                  <th scope="col">{en ? 'Automation agencies' : 'Agencias de automatización'}</th>
                  <th scope="col">{en ? 'Vertical SaaS' : 'SaaS de suscripción'}</th>
                  <th scope="col">{en ? 'Software factories' : 'Fábricas tradicionales'}</th>
                  <th scope="col" className="cx-ours">
                    Carlos Anaya Ruiz
                  </th>
                </tr>
              </thead>
              <tbody>
                {spec.comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.agency}</td>
                    <td>{row.saas}</td>
                    <td>{row.factory}</td>
                    <td className="cx-ours">
                      <span className="cx-ours-in">
                        <CircleCheck size={15} strokeWidth={2} aria-hidden="true" />
                        {row.ours}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── INVERSIÓN ── */}
      <section className="cx-band" aria-labelledby="cro-price-title">
        <div className="cx-wrap">
          <div className="cx-price">
            <div>
              <p className="cx-kicker">{en ? 'Transparent pricing & risk reduction' : 'Inversión transparente y riesgo cero'}</p>
              <h2 id="cro-price-title" className="cx-h2">
                {spec.priceBadge}
              </h2>
              <p className="cx-lead">{spec.priceRangeDetail}</p>
              <p className="cx-price-slot">
                <span className="cx-pulse" aria-hidden="true" />
                {spec.scarcityBadge}
              </p>
            </div>
            <div className="cx-price-side">
              <ul className="cx-ticks cx-ticks-lg">
                <li>{en ? '30/40/30 milestone payments' : 'Pagos por hitos 30/40/30'}</li>
                <li>{en ? '100% client IP & repository from day 1' : '100% IP y repositorio tuyo desde el día 1'}</li>
                <li>{en ? 'Exit clause per milestone' : 'Cláusula de salida en cada hito'}</li>
                <li>{en ? 'Formal contract + CFDI invoice' : 'Contrato formal + factura CFDI'}</li>
              </ul>
              <div className="cx-cta-row">
                <AgendaCta className="btn-primary" location={`cro-price-${id}`}>
                  {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </AgendaCta>
                <WhatsAppCta
                  placement={`cro-price-${id}`}
                  label={en ? 'Ask on WhatsApp' : 'Consultar por WhatsApp'}
                  message={spec.whatsappMessage}
                />
              </div>
              {id !== 'primera-version' ? (
                <Link className="link-stylus" href="/primera-version-5-dias">
                  {en ? 'See 5-day rules & 3 monthly slots →' : 'Ver reglas de los 5 días y los 3 cupos/mes →'}
                </Link>
              ) : (
                <Link className="link-stylus" href="/precios">
                  {en ? 'View full pricing guide →' : 'Ver guía completa de precios →'}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── PREGUNTAS FRECUENTES ── */}
      <section className="cx-band cx-band-tint" aria-labelledby="cro-faq-title">
        <div className="cx-wrap cx-faq-grid">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'Frequently asked questions' : 'Preguntas frecuentes'}</p>
            <h2 id="cro-faq-title" className="cx-h2">
              {en ? 'Clear answers before we start' : 'Respuestas directas antes de empezar'}
            </h2>
          </div>
          <div className="cx-faq">
            {spec.faqs.map((item) => (
              <details suppressHydrationWarning key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <i className="cx-faq-plus" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENLACES INTERNOS ENTRE SOLUCIONES ── */}
      <section className="cx-band" aria-labelledby="cro-related-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <p className="cx-kicker">{en ? 'More B2B solutions' : 'Otras soluciones B2B de la firma'}</p>
            <h2 id="cro-related-title" className="cx-h2">
              {en ? 'Explore by industry or see the 5-day offer' : 'Explora por industria o revisa la oferta de 5 días'}
            </h2>
          </div>
          <div className="cx-related">
            {otherLinks.map((item) => (
              <Link key={item.id} href={item.href} className="cx-related-card">
                <small>{en ? item.tagEn : item.tagEs}</small>
                <strong>{en ? item.en : item.es}</strong>
                <span>{en ? 'View solution →' : 'Ver solución →'}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CIERRE DOBLE CTA SOBRE MALLA ── */}
      <section className="cx-close" aria-labelledby="cro-close-title">
        <Image
          src="/visuals/cta-mesh.webp"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="cx-close-bg"
        />
        <div className="cx-wrap cx-close-inner">
          <h2 id="cro-close-title" className="cx-h2">
            {en
              ? 'Validate your workflow in 5 business days before committing a budget.'
              : 'Valida tu proceso en 5 días hábiles antes de comprometer presupuesto.'}
          </h2>
          <p className="cx-lead">
            {en
              ? '15 minutes with Carlos Anaya Ruiz to review your process, check slot availability, and define your 1-page scope letter.'
              : '15 minutos con Carlos Anaya Ruiz para revisar tu proceso, confirmar disponibilidad de los 3 cupos del mes y definir tu carta de alcance.'}
          </p>
          <div className="cx-cta-row">
            <AgendaCta className="btn-primary" location={`cro-close-${id}`}>
              {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta
              placement={`cro-close-${id}`}
              variant="ink"
              label="WhatsApp (+52 55 6920 1203)"
              message={spec.whatsappMessage}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
