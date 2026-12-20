import type { Metadata } from 'next'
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
import { ServicePolicies } from '@/components/sections/service-policies'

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
  const spec = getCroSolution(id, locale)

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

  return (
    <div className="cro-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      {/* ── HERO: DOLOR + OFERTA + RANGO DE PRECIO + ESCASEZ + DOBLE CTA ── */}
      <section className="cro-hero" aria-labelledby="cro-hero-title">
        <div className="cro-wrap">
          <nav className="cro-crumb" aria-label="Breadcrumb">
            <Link href="/">{en ? 'Home' : 'Inicio'}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/servicios">{en ? 'Services' : 'Servicios'}</Link>
            <span aria-hidden="true">/</span>
            <span>{spec.nicheLabel}</span>
          </nav>

          <p className="cro-eyebrow">{spec.eyebrow}</p>
          <h1 id="cro-hero-title" className="cro-h1">
            {spec.title}
          </h1>
          <p className="cro-lead">{spec.subtitle}</p>

          <div className="cro-badges" role="list">
            <span className="cro-badge cro-badge-price" role="listitem">
              {spec.priceBadge}
            </span>
            <span className="cro-badge cro-badge-slot" role="listitem">
              {spec.scarcityBadge}
            </span>
          </div>

          <div className="cro-cta-row">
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

          <p className="cro-trust-line">
            {en
              ? 'Persona Física con Actividad Empresarial (formal CFDI in Mexico) · 100% client IP ownership · Direct CEO & dedicated Account Executive · Zero invented reviews.'
              : 'Persona Física con Actividad Empresarial (factura CFDI formal en México) · 100% IP del cliente · CEO involucrado y Ejecutivo de Cuenta dedicado · Cero reseñas inventadas.'}
          </p>
        </div>
      </section>

      {/* ── PRUEBA VERIFICABLE ── */}
      <section className="cro-band cro-band-surface" aria-labelledby="cro-proof-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'Verifiable facts' : 'Datos verificables'}</p>
          <h2 id="cro-proof-title" className="cro-h2">
            {en ? 'Real numbers, never fabricated testimonials' : 'Números reales, nunca testimonios inventados'}
          </h2>
          <div className="cro-metrics-grid">
            {spec.proofMetrics.map((m) => (
              <div key={m.label} className="cro-metric-card">
                <strong className="cro-metric-val">{m.value}</strong>
                <span className="cro-metric-label">{m.label}</span>
                <small className="cro-metric-note">{m.note}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOLOR VS SOLUCIÓN ── */}
      <section className="cro-band" aria-labelledby="cro-pain-title">
        <div className="cro-wrap">
          <div className="cro-two-col">
            <div>
              <p className="cro-kicker">{en ? 'What slows you down today' : 'El cuello de botella actual'}</p>
              <h2 id="cro-pain-title" className="cro-h2">
                {en ? 'The exact operational cost' : 'Dónde se está fugando dinero y tiempo'}
              </h2>
              <ul className="cro-card-list">
                {spec.pains.map((item) => (
                  <li key={item.title} className="cro-card">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="cro-kicker">{en ? 'What we engineer for you' : 'Qué construimos a tu medida'}</p>
              <h2 className="cro-h2">
                {en ? 'Built around your real rules' : 'Tu operación sin cambiar lo que ya funciona'}
              </h2>
              <ul className="cro-card-list">
                {spec.deliverables.map((item) => (
                  <li key={item.title} className="cro-card cro-card-accent">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUÉ INCLUYE / NO INCLUYE + CANDADO DE 3 CUPOS (PARA /primera-version-5-dias) ── */}
      {spec.included && spec.notIncluded ? (
        <section className="cro-band cro-band-surface" aria-labelledby="cro-scope-title">
          <div className="cro-wrap">
            <p className="cro-kicker">{en ? 'Clear boundaries' : 'Alcance transparente'}</p>
            <h2 id="cro-scope-title" className="cro-h2">
              {en ? 'What the 5-day first version includes (and what it does not)' : 'Qué incluye la primera versión en 5 días (y qué no)'}
            </h2>
            <div className="cro-two-col">
              <div className="cro-card cro-card-accent">
                <h3>{en ? 'Included at $0' : 'Incluido sin costo ($0)'}</h3>
                <ul className="cro-bullet-list">
                  {spec.included.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="cro-card">
                <h3>{en ? 'Not included (scoped in Phase 1)' : 'No incluido (entra en Fase 1)'}</h3>
                <ul className="cro-bullet-list">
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
        <section className="cro-band" aria-labelledby="cro-gate-title">
          <div className="cro-wrap">
            <p className="cro-kicker">{en ? 'Qualification gate · 3 slots/month' : 'Candado de calidad · 3 cupos al mes'}</p>
            <h2 id="cro-gate-title" className="cro-h2">
              {en ? '5 requirements to reserve one of the 3 monthly slots' : 'Los 5 requisitos para apartar uno de los 3 cupos mensuales'}
            </h2>
            <ol className="cro-steps-grid">
              {spec.gateRules.map((rule) => (
                <li key={rule.num} className="cro-step-card">
                  <span className="cro-step-num">{rule.num}</span>
                  <h3>{rule.title}</h3>
                  <p>{rule.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* ── ASÍ SON LOS 5 DÍAS ── */}
      <section className="cro-band cro-band-surface" aria-labelledby="cro-days-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'How we work' : 'Así son los 5 días hábiles'}</p>
          <h2 id="cro-days-title" className="cro-h2">
            {en ? 'From 15-minute call to working software in 5 business days' : 'De una llamada de 15 minutos a tu proceso funcionando en 5 días'}
          </h2>
          <ol className="cro-steps-grid">
            {spec.fiveDays.map((step) => (
              <li key={step.day} className="cro-step-card">
                <span className="cro-step-num">{step.day}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── TABLA COMPARATIVA HONESTA ── */}
      <section className="cro-band" aria-labelledby="cro-compare-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'Honest comparison' : 'Comparativa sin adornos'}</p>
          <h2 id="cro-compare-title" className="cro-h2">
            {en ? 'Why B2B companies choose us over paid discoveries or SaaS lock-in' : 'Por qué empresas B2B nos eligen frente a diagnósticos pagados o rentas perpetuas'}
          </h2>
          <div className="cro-table-scroll">
            <table className="cro-table">
              <thead>
                <tr>
                  <th>{en ? 'Criteria' : 'Criterio'}</th>
                  <th>{en ? 'Automation agencies' : 'Agencias de automatización'}</th>
                  <th>{en ? 'Vertical SaaS' : 'SaaS de suscripción'}</th>
                  <th>{en ? 'Software factories' : 'Fábricas tradicionales'}</th>
                  <th className="cro-col-ours">Carlos Anaya Ruiz</th>
                </tr>
              </thead>
              <tbody>
                {spec.comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.agency}</td>
                    <td>{row.saas}</td>
                    <td>{row.factory}</td>
                    <td className="cro-col-ours">{row.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── RANGO DE INVERSIÓN Y MODELO COMERCIAL ── */}
      <section className="cro-band cro-band-surface" aria-labelledby="cro-price-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'Transparent pricing & risk reduction' : 'Inversión transparente y riesgo cero'}</p>
          <h2 id="cro-price-title" className="cro-h2">
            {spec.priceBadge}
          </h2>
          <p className="cro-lead">{spec.priceRangeDetail}</p>
          <div className="cro-guarantees">
            <span>{en ? '30/40/30 milestone payments' : 'Pagos por hitos 30/40/30'}</span>
            <span>{en ? '100% client IP & repository from day 1' : '100% IP y repositorio tuyo desde el día 1'}</span>
            <span>{en ? 'Exit clause per milestone' : 'Cláusula de salida en cada hito'}</span>
            <span>{en ? 'Formal contract + CFDI invoice' : 'Contrato formal + factura CFDI'}</span>
          </div>
          <div className="cro-cta-row">
            <AgendaCta className="btn-primary" location={`cro-price-${id}`}>
              {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta
              placement={`cro-price-${id}`}
              label={en ? 'Ask on WhatsApp' : 'Consultar por WhatsApp'}
              message={spec.whatsappMessage}
            />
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
      </section>

      {/* ── POLÍTICAS DE LA FIRMA (CEO + EQUIPO + EJECUTIVO DE CUENTA) ── */}
      <ServicePolicies en={en} />

      {/* ── PREGUNTAS FRECUENTES ── */}
      <section className="cro-band" aria-labelledby="cro-faq-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'Frequently asked questions' : 'Preguntas frecuentes'}</p>
          <h2 id="cro-faq-title" className="cro-h2">
            {en ? 'Clear answers before we start' : 'Respuestas directas antes de empezar'}
          </h2>
          <div className="saas-faq">
            {spec.faqs.map((item) => (
              <details suppressHydrationWarning key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENLACES INTERNOS ENTRE SOLUCIONES ── */}
      <section className="cro-band cro-band-surface" aria-labelledby="cro-related-title">
        <div className="cro-wrap">
          <p className="cro-kicker">{en ? 'More B2B solutions' : 'Otras soluciones B2B de la firma'}</p>
          <h2 id="cro-related-title" className="cro-h2">
            {en ? 'Explore by industry or see the 5-day offer' : 'Explora por industria o revisa la oferta de 5 días'}
          </h2>
          <div className="cro-related-grid">
            {otherLinks.map((item) => (
              <Link key={item.id} href={item.href} className="cro-related-card">
                <small>{en ? item.tagEn : item.tagEs}</small>
                <strong>{en ? item.en : item.es}</strong>
                <span>{en ? 'View solution →' : 'Ver solución →'}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CIERRE DOBLE CTA ── */}
      <section className="cro-close" aria-labelledby="cro-close-title">
        <div className="cro-wrap">
          <h2 id="cro-close-title" className="cro-h2">
            {en
              ? 'Validate your workflow in 5 business days before committing a budget.'
              : 'Valida tu proceso en 5 días hábiles antes de comprometer presupuesto.'}
          </h2>
          <p className="cro-lead">
            {en
              ? '15 minutes with Carlos Anaya Ruiz to review your process, check slot availability, and define your 1-page scope letter.'
              : '15 minutos con Carlos Anaya Ruiz para revisar tu proceso, confirmar disponibilidad de los 3 cupos del mes y definir tu carta de alcance.'}
          </p>
          <div className="cro-cta-row">
            <AgendaCta className="btn-primary" location={`cro-close-${id}`}>
              {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta
              placement={`cro-close-${id}`}
              variant="ink"
              label={en ? 'WhatsApp (+52 55 6920 1203)' : 'WhatsApp (+52 55 6920 1203)'}
              message={spec.whatsappMessage}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
