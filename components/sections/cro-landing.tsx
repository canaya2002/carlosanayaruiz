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
import { TEAM } from '@/data/team'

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

/* ── Lo visual de cada nicho: fotografía de estudio, foto de campo e índice ──
   Cero maquetas de interfaz: solo fotografía real, tipografía y reglas de 1 px. */
type Bi = { es: string; en: string }
const NICHE: Record<
  CroSolutionId,
  {
    hero: string
    heroAlt: Bi
    heroCaption: Bi
    photo: string
    photoW: number
    photoH: number
    photoAlt: Bi
    photoCaption: Bi
    flow: [Bi, Bi, Bi]
    flowNote: [Bi, Bi, Bi]
    integrations: string[]
  }
> = {
  despachos: {
    hero: '/landings/hero-despachos.webp',
    heroAlt: {
      es: 'Escritorio de piedra oscura con una laptop cerrada, carpetas de lino negro y una pluma sobre una charola de travertino',
      en: 'Dark stone desk with a closed laptop, black linen binders and a pen on a travertine tray',
    },
    heroCaption: { es: 'Mesa de trabajo de un despacho contable', en: 'Working desk of an accounting firm' },
    photo: '/photos/caso-facturas-3a12ee98.jpg',
    photoW: 1800,
    photoH: 1013,
    photoAlt: { es: 'Revisión de facturas y comprobantes fiscales en un despacho', en: 'Reviewing invoices and tax receipts at a firm' },
    photoCaption: { es: 'Facturas y comprobantes: lo que hoy se concilia a mano', en: 'Invoices and receipts: what gets reconciled by hand today' },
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
    hero: '/landings/hero-distribuidoras.webp',
    heroAlt: {
      es: 'Sala de juntas con mesa de madera frente a un ventanal que da a un almacén de racks iluminados',
      en: 'Meeting room with a wooden table facing a glass wall onto a warehouse of lit racks',
    },
    heroCaption: { es: 'Del almacén a la mesa de dirección', en: 'From the warehouse floor to the leadership table' },
    photo: '/photos/ind-distribuidores-e72ae9b7.jpg',
    photoW: 1800,
    photoH: 1200,
    photoAlt: { es: 'Almacén de una distribuidora con pedidos listos para salir', en: 'Distributor warehouse with orders ready to ship' },
    photoCaption: { es: 'Pedidos listos para salir, sin capturarlos dos veces', en: 'Orders ready to ship, never keyed in twice' },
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
    hero: '/landings/hero-manufactura.webp',
    heroAlt: {
      es: 'Piezas maquinadas de acero y latón junto a un calibrador vernier sobre un plano técnico',
      en: 'Machined steel and brass parts beside a vernier caliper on a technical drawing',
    },
    heroCaption: { es: 'Pieza, plano y tolerancia: la base de una cotización', en: 'Part, drawing and tolerance: the basis of a quote' },
    photo: '/photos/ind-manufactura-78f52ab2.jpg',
    photoW: 1800,
    photoH: 723,
    photoAlt: { es: 'Línea de manufactura con piezas metálicas en proceso', en: 'Manufacturing line with metal parts in process' },
    photoCaption: { es: 'La planta, con cada orden visible para dirección', en: 'The plant, with every work order visible to leadership' },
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
    hero: '/landings/hero-5-dias.webp',
    heroAlt: {
      es: 'Cinco bloques oscuros de altura creciente sobre una base de travertino, con luz lateral',
      en: 'Five dark blocks of rising height on a travertine base, lit from the side',
    },
    heroCaption: { es: 'Cinco días hábiles, cinco tramos', en: 'Five business days, five stages' },
    photo: '/photos/practica-equipo-f4a2e036.jpg',
    photoW: 1800,
    photoH: 1168,
    photoAlt: { es: 'Equipo de ingeniería revisando una primera versión', en: 'Engineering team reviewing a first version' },
    photoCaption: { es: 'La revisión del día 5, con tus datos de muestra', en: 'The day-5 review, with your sample data' },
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

const TEAM_PHOTOS: Record<string, { photo: string; short: string }> = {
  'juan-pablo-mendoza-alcazar': { photo: '/equipo/juan-pablo-mendoza.webp', short: 'Juan Pablo Mendoza' },
  'ximena-fernanda-valdes-robles': { photo: '/equipo/ximena-valdes.webp', short: 'Ximena Valdés' },
  'jorge-alejandro-cardenas-villasenor': { photo: '/equipo/jorge-cardenas.webp', short: 'Jorge Cárdenas' },
}

/** Cifra de índice tipográfica: solo para lo que SÍ es una secuencia. */
const idx = (k: number) => String(k + 1).padStart(2, '0')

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
  // La línea de condiciones del héroe: corta, para que quepa en un renglón.
  const heroPrice =
    id === 'primera-version'
      ? en
        ? '$0 · Phase 1 from $25,000 MXN'
        : '$0 · Fase 1 desde $25,000 MXN'
      : spec.priceBadge.replace(/^Proyectos /, '')
  const terms = [
    heroPrice,
    en ? '3 slots / month' : '3 cupos al mes',
    en ? 'No fit, no fee' : 'Si no te sirve, no pagas',
  ]

  return (
    <div className="cro-page cx">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      {/* ── HÉROE: copia a la izquierda, fotografía de estudio a la derecha ── */}
      <section className="cx-hero" aria-labelledby="cro-hero-title">
        <div className="cx-wrap cx-hero-grid">
          <div className="cx-hero-copy">
            <p className="cx-eyebrow cx-in">{spec.eyebrow}</p>
            <h1 id="cro-hero-title" className="cx-h1">
              {spec.title}
            </h1>
            <p className="cx-lead cx-in" style={{ ['--d' as string]: '80ms' }}>
              {spec.subtitle}
            </p>

            <div className="cx-cta-row cx-in" style={{ ['--d' as string]: '160ms' }}>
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

            <p className="cx-terms cx-in" style={{ ['--d' as string]: '240ms' }}>
              {terms.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
          </div>

          <figure className="cx-hero-figure">
            <div className="cx-frame cx-frame-hero">
              <Image
                src={niche.hero}
                alt={L(niche.heroAlt)}
                width={1440}
                height={1080}
                priority
                sizes="(max-width: 960px) 100vw, 50vw"
              />
            </div>
            <figcaption className="cx-caption">
              <span>{en ? 'Plate I' : 'Lámina I'}</span>
              {L(niche.heroCaption)}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── FRANJA DE CIFRAS ── */}
      <section className="cx-section" aria-labelledby="cro-proof-title">
        <div className="cx-wrap">
          <div className="cx-head cx-reveal">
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
          <dl className="cx-figures">
            {spec.proofMetrics.map((m) => (
              <div key={m.label} className="cx-figure">
                <dt>
                  <span className="cx-figure-label">{m.label}</span>
                  <small className="cx-figure-note">{m.note}</small>
                </dt>
                <dd className="cx-figure-val">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── FOTOGRAFÍA DE CAMPO + ANTES / DESPUÉS ── */}
      <section className="cx-section" aria-labelledby="cro-pain-title">
        <div className="cx-wrap">
          <figure className="cx-plate">
            <div className="cx-frame cx-frame-wide">
              <Image
                src={niche.photo}
                alt={L(niche.photoAlt)}
                width={niche.photoW}
                height={niche.photoH}
                sizes="(min-width: 76rem) 1136px, 100vw"
                loading="lazy"
              />
            </div>
            <figcaption className="cx-caption">
              <span>{en ? 'Plate II' : 'Lámina II'}</span>
              {L(niche.photoCaption)}
            </figcaption>
          </figure>

          <div className="cx-aside-grid">
            <div className="cx-head cx-reveal">
              <p className="cx-kicker">{en ? 'Before vs. after' : 'Antes vs. después'}</p>
              <h2 id="cro-pain-title" className="cx-h2">
                {en ? 'Where time and money leak today—and what replaces it' : 'Dónde se fuga dinero y tiempo hoy, y qué lo reemplaza'}
              </h2>
            </div>

            <div className="cx-ledger">
              <div className="cx-ledger-col">
                <h3 className="cx-ledger-head">{en ? 'Before · today' : 'Antes · hoy'}</h3>
                <ul className="cx-ledger-list">
                  {spec.pains.map((item) => (
                    <li key={item.title}>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cx-ledger-col cx-ledger-after">
                <h3 className="cx-ledger-head">{en ? 'After · with your custom system' : 'Después · con tu sistema a medida'}</h3>
                <ul className="cx-ledger-list">
                  {spec.deliverables.map((item) => (
                    <li key={item.title}>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ÍNDICE: FLUJO, INTEGRACIONES, CONTINUIDAD ── */}
      <section className="cx-section" aria-labelledby="cro-arch-title">
        <div className="cx-wrap cx-aside-grid">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'Architecture & integrations' : 'Arquitectura e integraciones'}</p>
            <h2 id="cro-arch-title" className="cx-h2">
              {en ? 'Built on what you already run' : 'Construido sobre lo que ya usas'}
            </h2>
          </div>

          <div>
            <h3 className="cx-subhead">{en ? 'Data flow' : 'Flujo de datos'}</h3>
            <ol className="cx-index">
              {niche.flow.map((node, k) => (
                <li key={node.es}>
                  <span className="cx-index-num" aria-hidden="true">{idx(k)}</span>
                  <strong>{L(node)}</strong>
                  <span className="cx-index-note">{L(niche.flowNote[k])}</span>
                </li>
              ))}
            </ol>

            <dl className="cx-spec">
              <div>
                <dt>{en ? 'Integrations' : 'Integraciones'}</dt>
                <dd>
                  <span className="cx-inline-list">
                    {niche.integrations.map((name) => (
                      <span key={name}>{name}</span>
                    ))}
                  </span>
                  <span className="cx-spec-note">
                    {en ? 'No ERP migration. We connect via API, exports, or SQL.' : 'Sin migrar tu ERP. Conectamos por API, exportaciones o SQL.'}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{en ? 'Security & continuity' : 'Seguridad y continuidad'}</dt>
                <dd>
                  <span className="cx-inline-list">
                    <span>{en ? 'Role-based access' : 'Accesos por rol'}</span>
                    <span>{en ? 'Automatic backups' : 'Respaldos automáticos'}</span>
                    <span>{en ? 'Change log per record' : 'Bitácora de cambios'}</span>
                  </span>
                </dd>
              </div>
              <div>
                <dt>{en ? 'Ownership' : 'Propiedad'}</dt>
                <dd>
                  <strong className="cx-spec-big">100% IP</strong>
                  <span className="cx-spec-note">
                    {en ? 'Repository in your account from Phase 1 · formal CFDI invoice.' : 'Repositorio en tu cuenta desde Fase 1 · factura CFDI formal.'}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{en ? 'First version' : 'Primera versión'}</dt>
                <dd>
                  <strong className="cx-spec-big">{en ? '5 days' : '5 días'}</strong>
                  <span className="cx-spec-note">
                    {en ? 'Business days, with your sample data, at $0.' : 'Hábiles, con tus datos de muestra, sin costo.'}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ── QUÉ INCLUYE / NO INCLUYE (primera-version) ── */}
      {spec.included && spec.notIncluded ? (
        <section className="cx-section" aria-labelledby="cro-scope-title">
          <div className="cx-wrap cx-aside-grid">
            <div className="cx-head cx-reveal">
              <p className="cx-kicker">{en ? 'Clear boundaries' : 'Alcance transparente'}</p>
              <h2 id="cro-scope-title" className="cx-h2">
                {en ? 'What the 5-day first version includes (and what it does not)' : 'Qué incluye la primera versión en 5 días (y qué no)'}
              </h2>
            </div>
            <div className="cx-ledger">
              <div className="cx-ledger-col cx-ledger-after">
                <h3 className="cx-ledger-head">{en ? 'Included at $0' : 'Incluido sin costo ($0)'}</h3>
                <ul className="cx-ledger-list cx-ledger-plain">
                  {spec.included.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="cx-ledger-col">
                <h3 className="cx-ledger-head">{en ? 'Not included (scoped in Phase 1)' : 'No incluido (entra en Fase 1)'}</h3>
                <ul className="cx-ledger-list cx-ledger-plain">
                  {spec.notIncluded.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {spec.gateRules ? (
        <section className="cx-section" aria-labelledby="cro-gate-title">
          <div className="cx-wrap cx-aside-grid">
            <div className="cx-head cx-reveal">
              <p className="cx-kicker">
                {en ? 'Qualification gate · 3 slots/month' : 'Candado de calidad · 3 cupos al mes'}
              </p>
              <h2 id="cro-gate-title" className="cx-h2">
                {en ? '5 requirements to reserve one of the 3 monthly slots' : 'Los 5 requisitos para apartar uno de los 3 cupos mensuales'}
              </h2>
            </div>
            <ol className="cx-index cx-index-long">
              {spec.gateRules.map((rule) => (
                <li key={rule.num}>
                  <span className="cx-index-num" aria-hidden="true">{rule.num}</span>
                  <strong>{rule.title}</strong>
                  <span className="cx-index-note">{rule.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ── CRONOGRAMA: LOS 5 DÍAS ── */}
      <section className="cx-section" aria-labelledby="cro-days-title">
        <div className="cx-wrap cx-aside-grid">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'How we work' : 'Así son los 5 días hábiles'}</p>
            <h2 id="cro-days-title" className="cx-h2">
              {en ? 'From a 15-minute call to working software in 5 business days' : 'De una llamada de 15 minutos a tu proceso funcionando en 5 días'}
            </h2>
          </div>
          <ol className="cx-index cx-index-long cx-index-days">
            {spec.fiveDays.map((step) => (
              <li key={step.day}>
                <span className="cx-index-num">{step.day}</span>
                <strong>{step.title}</strong>
                <span className="cx-index-note">{step.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── RESPALDO: CEO + EQUIPO ── */}
      <section className="cx-section" aria-labelledby="cro-team-title">
        <div className="cx-wrap">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'Firm with a real team' : 'Firma con equipo real'}</p>
            <h2 id="cro-team-title" className="cx-h2">
              {en ? 'The CEO stays in your project, start to finish' : 'El CEO se queda en tu proyecto de principio a fin'}
            </h2>
          </div>

          <div className="cx-team">
            <figure className="cx-ceo">
              <div className="cx-frame cx-frame-portrait">
                <Image
                  src="/carlos-anaya-ruiz-estudio-hombros-851.avif"
                  alt={en ? 'Carlos Anaya Ruiz, Founder & CEO' : 'Carlos Anaya Ruiz, Fundador y Director General'}
                  width={851}
                  height={710}
                  sizes="(min-width: 64rem) 460px, 100vw"
                  loading="lazy"
                />
              </div>
              <figcaption className="cx-caption cx-caption-name">
                <strong>Carlos Anaya Ruiz</strong>
                {en ? 'Founder & CEO · PMP · Scrum Master' : 'Fundador y Director General · PMP · Scrum Master'}
              </figcaption>
            </figure>

            <div className="cx-team-side">
              <dl className="cx-figures cx-figures-tight">
                <div className="cx-figure">
                  <dt><span className="cx-figure-label">{en ? 'projects' : 'proyectos'}</span></dt>
                  <dd className="cx-figure-val">40</dd>
                </div>
                <div className="cx-figure">
                  <dt><span className="cx-figure-label">{en ? 'companies' : 'empresas'}</span></dt>
                  <dd className="cx-figure-val">25</dd>
                </div>
                <div className="cx-figure">
                  <dt><span className="cx-figure-label">{en ? 'billed' : 'facturados'}</span></dt>
                  <dd className="cx-figure-val">USD 150K</dd>
                </div>
                <div className="cx-figure">
                  <dt><span className="cx-figure-label">{en ? 'followers' : 'seguidores en redes'}</span></dt>
                  <dd className="cx-figure-val">+25,000</dd>
                </div>
              </dl>

              <ul className="cx-rules">
                <li>{en ? 'CEO involved from start to finish' : 'CEO involucrado de principio a fin'}</li>
                <li>{en ? 'Dedicated human Account Executive' : 'Ejecutivo de Cuenta humano dedicado'}</li>
                <li>{en ? '100% client IP' : '100% IP del cliente'}</li>
                <li>{en ? 'CFDI invoice · Persona Física con Actividad Empresarial' : 'Factura CFDI · Persona Física con Actividad Empresarial'}</li>
              </ul>

              <ul className="cx-directors">
                {directors.map((m) => (
                  <li key={m.slug}>
                    <div className="cx-frame cx-frame-director">
                      <Image
                        src={TEAM_PHOTOS[m.slug]?.photo ?? m.image}
                        alt={m.name}
                        width={800}
                        height={1421}
                        sizes="(min-width: 64rem) 180px, 30vw"
                        loading="lazy"
                      />
                    </div>
                    <strong>{TEAM_PHOTOS[m.slug]?.short ?? m.name}</strong>
                    <small>{en ? m.role.en : m.role.es}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPARATIVA ── */}
      <section className="cx-section" aria-labelledby="cro-compare-title">
        <div className="cx-wrap">
          <div className="cx-head cx-reveal">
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
                    <td className="cx-ours">{row.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── INVERSIÓN ── */}
      <section className="cx-section" aria-labelledby="cro-price-title">
        <div className="cx-wrap cx-aside-grid">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'Transparent pricing & risk reduction' : 'Inversión transparente y riesgo cero'}</p>
            <h2 id="cro-price-title" className="cx-h2 cx-h2-price">
              {spec.priceBadge}
            </h2>
          </div>
          <div className="cx-price">
            <p className="cx-body">{spec.priceRangeDetail}</p>
            <p className="cx-price-slot">{spec.scarcityBadge}</p>
            <ul className="cx-rules">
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
              <Link className="link-stylus cx-more" href="/primera-version-5-dias">
                {en ? 'See 5-day rules & 3 monthly slots →' : 'Ver reglas de los 5 días y los 3 cupos/mes →'}
              </Link>
            ) : (
              <Link className="link-stylus cx-more" href="/precios">
                {en ? 'View full pricing guide →' : 'Ver guía completa de precios →'}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── PREGUNTAS FRECUENTES ── */}
      <section className="cx-section" aria-labelledby="cro-faq-title">
        <div className="cx-wrap cx-aside-grid">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'Frequently asked questions' : 'Preguntas frecuentes'}</p>
            <h2 id="cro-faq-title" className="cx-h2">
              {en ? 'Clear answers before we start' : 'Respuestas directas antes de empezar'}
            </h2>
          </div>
          <div className="cx-faq">
            {spec.faqs.map((item) => (
              <details suppressHydrationWarning data-manual key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <i className="cx-faq-mark" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── OTRAS SOLUCIONES ── */}
      <section className="cx-section" aria-labelledby="cro-related-title">
        <div className="cx-wrap cx-aside-grid">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'More B2B solutions' : 'Otras soluciones B2B de la firma'}</p>
            <h2 id="cro-related-title" className="cx-h2">
              {en ? 'Explore by industry or see the 5-day offer' : 'Explora por industria o revisa la oferta de 5 días'}
            </h2>
          </div>
          <ul className="cx-related">
            {otherLinks.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="cx-related-row">
                  <strong>{en ? item.en : item.es}</strong>
                  <small>{en ? item.tagEn : item.tagEs}</small>
                  <span className="cx-related-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CIERRE: BANDA DE TINTA ── */}
      <section className="cx-close" aria-labelledby="cro-close-title">
        <div className="cx-wrap cx-close-inner">
          <h2 id="cro-close-title" className="cx-h2 cx-close-title">
            {en
              ? 'Validate your workflow in 5 business days before committing a budget.'
              : 'Valida tu proceso en 5 días hábiles antes de comprometer presupuesto.'}
          </h2>
          <div className="cx-close-side">
            <p className="cx-body">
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
        </div>
      </section>
    </div>
  )
}
