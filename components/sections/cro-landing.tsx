import '@/app/cro.css'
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
import { BlurReveal, SpotlightTiltCard, ParallaxAura, SprintTimeline, AnimatedFaq } from './cro-motion-primitives'
import { CroHeroPortrait } from './cro-hero-portrait'

export async function croLandingMetadata(
  paramsPromise: Promise<{ locale: string }>,
  id: CroSolutionId
): Promise<Metadata> {
  const { locale: rawLocale } = await paramsPromise
  if (!hasLocale(routing.locales, rawLocale)) notFound()
  const locale = rawLocale as Locale
  const spec = getCroSolution(id, locale)
  const base = generatePageMetadata({
    locale,
    route: spec.routeKey,
    title: spec.metaTitle,
    description: spec.metaDescription,
    absoluteTitle: true,
  })
  /* Estas landings no tienen `opengraph-image` propio, y el `openGraph` de una
     página REEMPLAZA entero al del segmento padre: Next solo fusiona los
     archivos de imagen del MISMO segmento. Sin esto la imagen de
     `[locale]/opengraph-image` se perdía y las cuatro (×2 idiomas) salían sin
     og:image ni twitter:image. La URL lleva `/card`, que es el `id` de
     `generateImageMetadata`: `/{locale}/opengraph-image` a secas da 404. */
  const card = {
    url: `${SITE_CONFIG.url}/${locale}/opengraph-image/card`,
    width: 1200,
    height: 630,
    type: 'image/png',
    alt:
      locale === 'en'
        ? 'Carlos Anaya Ruiz — portals and automations for businesses'
        : 'Carlos Anaya Ruiz — portales y automatizaciones para empresas',
  }
  return {
    ...base,
    openGraph: { ...base.openGraph, images: [card] },
    twitter: { ...base.twitter, images: [card] },
  }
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

/* ── Lo visual de cada nicho: fotografía de campo e índice ──
   Cero maquetas de interfaz: solo fotografía real, tipografía y reglas de 1 px. */
type Bi = { es: string; en: string }
const NICHE: Record<
  CroSolutionId,
  {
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

/* El titular parte en frase + remate; remate lleva el degradado de la portada.
   lead + ' ' + accent reproduce EXACTO spec.title (un solo h1 indexable). */
const H1_SPLIT: Record<CroSolutionId, [Bi, Bi]> = {
  despachos: [
    { es: 'Tu despacho pierde horas persiguiendo documentos y', en: 'Stop chasing client documents and' },
    { es: 'conciliando CFDIs a mano.', en: 'reconciling CFDIs by hand.' },
  ],
  distribuidoras: [
    { es: 'Tus clientes hacen pedidos por WhatsApp y', en: 'Your customers order on WhatsApp and' },
    { es: 'tu equipo los recaptura en CONTPAQi o Aspel.', en: 'your team re-types every line into CONTPAQi or Aspel.' },
  ],
  manufactura: [
    { es: 'Cotiza en minutos, no en días, y', en: 'Quote in minutes, not days—and' },
    { es: 've tu planta en tiempo real.', en: 'see your plant floor live.' },
  ],
  'primera-version': [
    { es: 'Primera versión funcional de tu proceso en 5 días hábiles,', en: 'A working first version of your process in 5 business days,' },
    { es: 'sin costo.', en: 'at $0.' },
  ],
}

const TEAM_PHOTOS: Record<string, { photo: string; short: string }> = {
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
    locale,
    pageUrl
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
  const [h1Lead, h1Accent] = H1_SPLIT[id].map(L)

  return (
    <div className="cro-page cx v6-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      {/* ── HÉROE v5: hermana gemela de la portada ── */}
      <section className="cx-hero cp-hero" aria-labelledby="cro-hero-title">
        <div className="cp-hero-aura" aria-hidden="true">
          <ParallaxAura className="cp-aura-fill" />
        </div>
        <div className="cx-wrap cp-hero-grid">
          <div className="cx-hero-copy">
            <p className="cx-eyebrow cx-in">{spec.eyebrow}</p>
            <h1 id="cro-hero-title" className="cx-h1 cp-h1">
              {h1Lead}{' '}
              <em className="cp-accent">{h1Accent}</em>
            </h1>
            <BlurReveal hero delay={0.1}>
              <p className="cx-lead">{spec.subtitle}</p>
            </BlurReveal>
            <ul className="cp-promise cx-in" style={{ '--d': '120ms' } as React.CSSProperties} aria-label={en ? 'How it works' : 'Cómo funciona'}>
              <li>{en ? 'Free first version' : 'Primera versión sin costo'}</li>
              <li>{en ? '5 business days' : '5 días hábiles'}</li>
              <li>{en ? 'Closed price, only if you like it' : 'Precio cerrado solo si te gusta'}</li>
            </ul>
            <div className="cx-cta-row cx-in" style={{ '--d': '180ms' } as React.CSSProperties}>
              <AgendaCta className="btn-primary" location={`cro-hero-${id}`}>
                {en ? 'Get your free first version' : 'Pide tu primera versión sin costo'}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </AgendaCta>
              <WhatsAppCta
                placement={`cro-hero-${id}`}
                label={en ? 'Message on WhatsApp' : 'Escribir por WhatsApp'}
                message={spec.whatsappMessage}
              />
            </div>
            <p className="cp-trust cx-in" style={{ '--d': '240ms' } as React.CSSProperties}>
              <span>{en ? '40 projects' : '40 proyectos'}</span>
              <span>{en ? '25 companies' : '25 empresas'}</span>
              <span>USD 150K</span>
              <span>{en ? '+25,000 followers' : '+25,000 seguidores'}</span>
            </p>
          </div>

          <CroHeroPortrait
            id={id}
            alt={en ? 'Carlos Anaya Ruiz, founder and CEO' : 'Carlos Anaya Ruiz, fundador y director general'}
          />
        </div>
      </section>

      {/* ── FRANJA DE CIFRAS ── */}
      <section className="cx-section cxr-proof-band" aria-labelledby="cro-proof-title">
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

      {/* ── BANDA OBSIDIANA: ANTES / DESPUÉS + FLUJO + INTEGRACIONES ── */}
      <section className="cxr-obsidian-band" aria-labelledby="cro-pain-title">
        <div className="cxr-obsidian-card">
        <div className="cxr-obsidian-glow" aria-hidden="true" />
        <div className="cx-wrap cxr-obsidian-inner">
          <div className="cxr-obsidian-head cx-reveal">
            <p className="cxr-kicker-dark">{en ? 'Before vs. after' : 'Antes vs. después'}</p>
            <h2 id="cro-pain-title" className="cxr-h2-dark">
              {en
                ? 'Where time and money leak today—and what replaces it'
                : 'Dónde se fuga dinero y tiempo hoy, y qué lo reemplaza'}
            </h2>
          </div>

          {/* Before/After grid */}
          <div className="cxr-ba-grid">
            <SpotlightTiltCard dark className="cxr-ba-card cxr-ba-before">
              <p className="cxr-ba-label">{en ? 'Before · Today' : 'Antes · Hoy'}</p>
              <ul className="cxr-ba-list">
                {spec.pains.map((p) => (
                  <li key={p.title}>
                    <strong>{p.title}</strong>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </SpotlightTiltCard>
            <SpotlightTiltCard dark className="cxr-ba-card cxr-ba-after">
              <p className="cxr-ba-label">{en ? 'After · Your system' : 'Después · Tu sistema'}</p>
              <ul className="cxr-ba-list">
                {spec.deliverables.map((d) => (
                  <li key={d.title}>
                    <strong>{d.title}</strong>
                    <span>{d.detail}</span>
                  </li>
                ))}
              </ul>
            </SpotlightTiltCard>
          </div>

          {/* Architecture flow: tres nodos píldora unidos por una línea viva */}
          <ol className="cxr-flow" aria-label={en ? 'Architecture' : 'Arquitectura'}>
            {niche.flow.map((node, k) => (
              <li key={node.es} className="cxr-flow-node">
                <span className="cxr-flow-num" aria-hidden="true">{k + 1}</span>
                <span className="cxr-flow-text">
                  <strong>{L(node)}</strong>
                  <span>{L(niche.flowNote[k])}</span>
                </span>
              </li>
            ))}
          </ol>

          {/* Integration pills */}
          <div
            className="cxr-integration-pills"
            aria-label={en ? 'Integrations' : 'Integraciones'}
          >
            {niche.integrations.map((name) => (
              <span key={name} className="cxr-int-pill">{name}</span>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* ── CRONOGRAMA: LOS 5 DÍAS ── */}
      <section className="cx-section" aria-labelledby="cro-days-title">
        <div className="cx-wrap">
          <div className="cx-head cx-reveal">
            <p className="cx-kicker">{en ? 'How we work' : 'Así son los 5 días hábiles'}</p>
            <h2 id="cro-days-title" className="cx-h2">
              {en
                ? 'From a 15-minute call to working software in 5 business days'
                : 'De una llamada de 15 minutos a tu proceso funcionando en 5 días'}
            </h2>
          </div>
          <SprintTimeline steps={spec.fiveDays} en={en} />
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
              <div className="cx-frame cx-frame-portrait cxr-ceo-frame">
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
                <li>{en ? 'The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract' : 'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato'}</li>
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
              <li>{en ? 'Repository from day 1; the intellectual property in the development is transferred to the client upon full payment, in accordance with the contract' : 'Repositorio tuyo desde el día 1; la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato'}</li>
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
            <p className="cx-kicker">{en ? 'Common questions' : 'Preguntas frecuentes'}</p>
            <h2 id="cro-faq-title" className="cx-h2">{en ? 'Answers before you ask' : 'Respuestas antes de que preguntes'}</h2>
          </div>
          <AnimatedFaq items={spec.faqs} en={en} />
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

      {/* ── CIERRE OSCURO ── */}
      <section className="cxr-dark-close" aria-labelledby="cro-close-title">
        <div className="cxr-dark-close-card">
        <div className="cxr-dark-close-aura" aria-hidden="true" />
        <div className="cx-wrap cxr-dark-close-inner">
          <div>
            <h2 id="cro-close-title" className="cxr-dark-close-title">
              {en
                ? 'See your process working in 5 business days, at $0.'
                : 'Ve tu proceso funcionando en 5 días hábiles, sin costo.'}
            </h2>
            <p className="cxr-dark-close-body">{spec.scarcityBadge}</p>
          </div>
          <div className="cxr-dark-close-ctas">
            <AgendaCta className="cxr-btn-dark-primary" location={`cro-close-${id}`}>
              {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta
              placement={`cro-close-${id}`}
              message={spec.whatsappMessage}
            />
          </div>
        </div>
        </div>
      </section>
    </div>
  )
}
