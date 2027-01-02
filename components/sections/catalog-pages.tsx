import { CityLinks } from '@/components/sections/seo-landing'
import { DealDesk } from '@/components/partners/deal-desk'
import { FlowDiagram } from '@/components/media/flow-diagram'
import { StateMachine } from '@/components/media/state-machine'
import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { HeroVisual, type VisualKind } from '@/components/visuals/scenes'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'
import { AgendaCta } from '@/components/agenda-cta'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { NearshoreOffers, ProductizedOffers, QuoteOptions } from '@/components/sections/productized-offers'
import { CroHubStrip } from '@/components/sections/cro-hub-strip'
import { PreFooterCta } from '@/components/sections/pre-footer-cta'
import { routing } from '@/i18n/routing'
import type { Locale } from '@/data/types'
import { getDemos } from '@/data/demos'
import {
  INDUSTRIES,
  PRICE_ANCHOR,
  PRICE_TRICK,
  PRICES,
  industryById,
  priceById,
  priceLabel,
  type Industry,
  type IndustryId,
  type PriceId,
} from '@/data/offers'
import { SAVINGS_EXAMPLE } from '@/data/practice'
import { generatePageMetadata } from '@/lib/seo'
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  type JsonLdNode,
} from '@/lib/schema'
import { routeUrl } from '@/lib/constants'
import { DemoSection } from '@/components/interactive/demo-section'
import { Demo, type DemoKind } from '@/components/interactive/demo'
import { Tabs } from '@/components/interactive/tabs'
import { Tilt } from '@/components/interactive/tilt'
import { Count } from '@/components/interactive/count'
import { HydrateNear } from '@/components/motion/hydrate-near'
import { B2BDiagnostic, type DiagnosticVertical } from '@/components/sections/b2b-diagnostic'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import type { StaticPathname } from '@/i18n/routing'

/**
 * La demo de cada giro (ronda 5). Un solo juego de componentes con
 * preajustes: inventario, registro de estados o tablero. Datos de ejemplo.
 * Distribuidores lleva INVENTARIO a propósito: la demo no cotiza en línea, así
 * que la página no puede sugerir que lo hace.
 */
const INDUSTRY_DEMO: Record<IndustryId, { kind: DemoKind; es: [string, string]; en: [string, string] }> = {
  distribuidores: {
    kind: 'stock:distributor',
    es: ['Existencias que avisan solas', 'Busca un SKU, registra salidas y mira cómo aparece la alerta de reorden cuando un producto cruza su mínimo.'],
    en: ['Stock that warns you', 'Search a SKU, record outgoing units, and watch the reorder alert appear when a product crosses its minimum.'],
  },
  construccion: {
    kind: 'track:site',
    es: ['El avance de obra, por partida', 'Mueve cada partida de etapa: el porcentaje se actualiza y sale el reporte al residente.'],
    en: ['Site progress, by work item', 'Move each work item along: the percentage updates and the report goes to the site lead.'],
  },
  manufactura: {
    kind: 'board:oee',
    es: ['La línea, contra su meta', 'Eficiencia por turno, por día o por mes, con la meta marcada. Pasa el puntero, toca una barra o usa las flechas.'],
    en: ['The line, against its target', 'Efficiency by shift, by day, or by month, with the target marked. Hover, tap a bar, or use the arrow keys.'],
  },
  logistica: {
    kind: 'track:shipments',
    es: ['Cada guía, con su estado', 'Avanza un envío y el destinatario recibe el aviso. Nadie llama para preguntar dónde va.'],
    en: ['Every waybill, with its status', 'Move a shipment along and the recipient gets the notice. Nobody calls to ask where it is.'],
  },
  salud: {
    kind: 'track:agenda',
    es: ['La agenda del día, sin llamadas', 'Confirma, registra la llegada y cierra cada cita. Cada cambio deja el recordatorio listo.'],
    en: ["The day's schedule, without calls", 'Confirm, check in, and close each appointment. Every change leaves the reminder ready.'],
  },
  'servicios-profesionales': {
    kind: 'track:matters',
    es: ['Expedientes con estado visible', 'Filtra por etapa y mueve un expediente: el cliente ve dónde está sin escribir.'],
    en: ['Matters with a visible status', 'Filter by stage and move a matter along: the client sees where it is without writing.'],
  },
  'despachos-contables': {
    kind: 'flow:invoice',
    es: ['Una factura que se revisa sola', 'Ejecuta el flujo: lee el documento, valida los datos y se detiene cuando algo no cuadra para que lo apruebe una persona.'],
    en: ['An invoice that checks itself', 'Run the flow: it reads the document, validates the data, and stops for a person when something does not match.'],
  },
}

const INDUSTRY_VISUAL: Record<IndustryId, VisualKind> = {
  construccion: 'site',
  distribuidores: 'orders',
  logistica: 'shipments',
  manufactura: 'line',
  salud: 'agenda',
  'servicios-profesionales': 'matters',
  'despachos-contables': 'pipeline-invoices',
}

/** Una foto real por giro (Pexels, ver public/photos/CREDITS.md). */
const INDUSTRY_PHOTO: Record<IndustryId, PhotoKey> = {
  construccion: 'ind-construccion',
  distribuidores: 'ind-distribuidores',
  logistica: 'ind-logistica',
  manufactura: 'ind-manufactura',
  salud: 'ind-salud',
  'servicios-profesionales': 'ind-servicios',
  'despachos-contables': 'caso-facturas',
}

/** Los tres giros con diagnóstico propio y la solución que lo detalla. */
const INDUSTRY_DIAGNOSTIC: Partial<
  Record<IndustryId, { vertical: DiagnosticVertical; solution: StaticPathname; es: string; en: string }>
> = {
  distribuidores: {
    vertical: 'distribucion',
    solution: '/soluciones/portal-pedidos-cobranza-distribuidoras',
    es: 'Portal de pedidos y cobranza para distribuidoras',
    en: 'Order portal and collections for distributors',
  },
  manufactura: {
    vertical: 'manufactura',
    solution: '/soluciones/cotizador-produccion-manufactura',
    es: 'Cotizador y control de producción para manufactura',
    en: 'Quoting and production control for manufacturing',
  },
  'despachos-contables': {
    vertical: 'despacho',
    solution: '/soluciones/automatizacion-despachos-contables',
    es: 'Automatización para despachos contables, paso a paso',
    en: 'Automation for accounting firms, step by step',
  },
}

const PRICE_INCLUDES: Record<PriceId, { es: string[]; en: string[] }> = {
  first: {
    es: ['Un proceso', 'Alcance por escrito', '5 días hábiles', 'Máximo 2 en paralelo'],
    en: ['One process', 'Scope in writing', '5 business days', 'At most 2 at once'],
  },
  automation: {
    es: ['Un flujo que hoy se hace a mano', 'Conectado a lo que ya usas', 'Alcance escrito antes de empezar'],
    en: ['One flow done by hand today', 'Connected to what you already use', 'Scope written before anyone starts'],
  },
  dashboard: {
    es: ['Las cifras que ya tienes', 'Una sola lectura', 'Exportación'],
    en: ['The figures you already have', 'One reading', 'An export'],
  },
  portal: {
    es: ['El cliente ve su estado', 'O arma una cotización', 'Sin una llamada'],
    en: ['The client sees their status', 'Or builds a quote', 'Without a call'],
  },
  support: {
    es: ['Cambios pequeños', 'El sistema que ya está en marcha', 'No es el primer proyecto a plazos'],
    en: ['Small changes', 'The system that is already running', 'Not the first project in installments'],
  },
}

function moneyTiles(locale: Locale) {
  const en = locale === 'en'
  return [
    { value: '0', label: en ? 'First version, MXN' : 'Primera versión, MXN', hint: en ? 'one process' : 'un proceso' },
    { value: '5', label: en ? 'Business days' : 'Días hábiles', hint: en ? 'for that first version' : 'de esa primera versión' },
    { value: '2', label: en ? 'At the same time' : 'A la vez', hint: en ? 'maximum in parallel' : 'máximo en paralelo' },
  ]
}

/**
 * The one price sentence every service page carries, so the promise reads the
 * same everywhere: the first version is free and built on the client's own
 * process; continuing is a closed price in writing. Amounts come from
 * `data/offers.ts`, the source of truth for prices.
 */
/** «KPI dashboard» stays as is; «Tablero de…» becomes «tablero de…». */
function lowerFirst(text: string): string {
  return /^[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ]/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1)
}

export function PriceLine({ id, en }: { id?: PriceId; en: boolean }) {
  const price = id ? priceById(id) : null
  return (
    <p className="price-line mt-6 max-w-[54ch] text-ink">
      <span>
        {en ? 'First version: ' : 'Primera versión: '}
        <strong className="font-mono tabular-nums">$0 MXN</strong>
        {en ? ', built on your own process. ' : ', sobre tu propio proceso. '}
      </span>
      <span className="text-ink-muted">
        {price
          ? en
            ? `If you continue, ${lowerFirst(price.en.name)} ${priceLabel(price, 'en')}, closed price in writing. `
            : `Si sigues, ${lowerFirst(price.es.name)} ${priceLabel(price, 'es')}, precio cerrado por escrito. `
          : en
            ? 'If you continue, a closed price in writing. '
            : 'Si sigues, precio cerrado por escrito. '}
      </span>
      <Link className="link-stylus" href="/precios">
        {en ? 'All prices' : 'Todos los precios'}
      </Link>
    </p>
  )
}

export async function pricingMetadata(params: Promise<{ locale: string }>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'precios',
    title: en
      ? 'Custom software pricing, from $0'
      : 'Precios de software a medida, desde $0',
    description: en
      ? 'First version at no cost; closed price only if you like it. Automation from MXN 15,000, dashboards from 25,000, portals from 45,000, plus VAT.'
      : 'Primera versión sin costo; precio cerrado solo si te gusta. Automatización desde $15,000, tablero desde $25,000 y portal desde $45,000 MXN más IVA.',
  })
}

export async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  const trick = en ? PRICE_TRICK.en : PRICE_TRICK.es
  const faq = [
    trick,
    {
      question: en ? 'What does “from” mean?' : '¿Qué quiere decir «desde»?',
      answer: en
        ? 'It is the floor for that kind of work, in MXN, before VAT. A written scope can be higher. It is not a quote for your process until we write the scope.'
        : 'Es el piso de ese tipo de trabajo, en MXN, antes de IVA. Un alcance escrito puede ser más alto. No es la cotización de tu proceso hasta que el alcance está escrito.',
    },
    {
      question: en ? 'When does monthly support start?' : '¿Cuándo empieza el soporte mensual?',
      answer: en
        ? 'After something is already running. It is from $2,500 MXN a month, plus VAT, for small changes. It is not a way to buy the first build in installments.'
        : 'Cuando ya hay algo en marcha. Es desde $2,500 MXN al mes, más IVA, para cambios pequeños. No es una forma de pagar la primera construcción a plazos.',
    },
    {
      question: en ? 'How much does custom software cost?' : '¿Cuánto cuesta un software a la medida en México?',
      answer: en
        ? 'It depends on the scope: how many processes, roles, and systems it connects. As a floor, automating one process is from $15,000 MXN, a dashboard from $25,000, and a client portal from $45,000, plus VAT. Before any price you see a first version on your own process, at no cost, in 5 business days.'
        : 'Depende del alcance: cuántos procesos, roles y sistemas conecta. Como piso, automatizar un proceso parte de $15,000 MXN, un tablero desde $25,000 y un portal de clientes desde $45,000, más IVA. Antes de cualquier precio ves una primera versión con tu propio proceso, sin costo, en 5 días hábiles.',
    },
    {
      question: en ? 'Do you work with companies outside Mexico City?' : '¿Trabajan con empresas fuera de la Ciudad de México?',
      answer: en
        ? 'Yes. We work with companies in any country, remotely, and with visits when the project needs them.'
        : 'Sí. Trabajamos con empresas de cualquier país, en remoto, y con visitas cuando el proyecto lo pide.',
    },
  ]
  const pageUrl = routeUrl('precios', locale)
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({
        locale,
        route: 'precios',
        name: en ? 'Pricing' : 'Precios',
        description: en ? PRICE_ANCHOR.en : PRICE_ANCHOR.es,
        hasBreadcrumb: true,
      }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Pricing' : 'Precios', route: 'precios' },
        ],
        locale,
        pageUrl
      ),
      generateFAQSchema(faq, { locale, pageUrl }),
      {
        '@type': 'OfferCatalog',
        name: en ? 'Published starting prices' : 'Precios de entrada publicados',
        itemListElement: PRICES.map((price) => ({
          '@type': 'Offer',
          name: en ? price.en.name : price.es.name,
          priceCurrency: 'MXN',
          price: String(price.amount),
          ...(price.amount > 0
            ? {
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  ...(price.fixed
                    ? { price: String(price.amount) }
                    : { minPrice: String(price.amount) }),
                  priceCurrency: 'MXN',
                  valueAddedTaxIncluded: false,
                },
              }
            : {}),
        })),
      } satisfies JsonLdNode,
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div className="grid" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pt-16 pb-16 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">{en ? 'prices · MXN, before VAT' : 'precios · MXN, antes de IVA'}</p>
                <h1 className="mt-6 max-w-[14ch] text-hero text-ink">
                  {en ? 'You see it working before you pay.' : 'Lo ves funcionar antes de pagar.'}
                </h1>
                <p className="mt-8 max-w-[52ch] text-lead text-ink-muted">
                  {en
                    ? 'Five starting prices, in MXN, before VAT. The scope is written before anyone starts.'
                    : 'Cinco precios de entrada, en MXN, antes de IVA. El alcance se escribe antes de empezar.'}
                </p>
                <p className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <AgendaCta location="pricing" className="btn-primary">
                    {en ? 'Book 15 min on Cal.com' : 'Agendar 15 min en Cal.com'}
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </AgendaCta>
                  <WhatsAppCta
                    placement="pricing-hero"
                    message="Hola Carlos, vengo de /es/precios y quiero revisar un proyecto y la primera versión sin costo en 5 días."
                  />
                </p>
              </div>
              <aside className="margin margin-sticky">
                <HeroVisual kind="quote" en={en} />
              </aside>
            </div>
            <dl className="count-grid mt-14">
              {moneyTiles(locale).map((stat) => (
                <div key={stat.label} className="count-tile">
                  <dd className="count-num m-0">
                    <Count value={Number(stat.value)} />
                  </dd>
                  <dt>
                    <span>{stat.label}</span>
                    <span className="stamp mt-1 block">{stat.hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
          </section>

          <CroHubStrip en={en} />

          <section className="border-t border-hairline px-(--gutter) pb-20 pt-14 sm:px-10">
            <h2 className="max-w-[18ch] text-d1 text-ink">
              {en ? 'Starting prices' : 'Precios de entrada'}
            </h2>
            <p className="mt-6 max-w-[46rem] text-lead text-ink">
              {en ? PRICE_ANCHOR.en : PRICE_ANCHOR.es}
            </p>
            <ol className="offer-grid price-grid">
              {PRICES.map((price) => {
                const copy = en ? price.en : price.es
                const included = PRICE_INCLUDES[price.id][en ? 'en' : 'es']
                return (
                  <li key={price.id} className="band" data-lead={price.id === 'first' ? '' : undefined}>
                    <p className="price-amount">{priceLabel(price, locale)}</p>
                    <h3 className="mt-3 text-d3 text-ink">{copy.name}</h3>
                    <p className="mt-4 flex flex-col gap-1.5 text-sm text-ink">
                      {included.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </p>
                  </li>
                )
              })}
            </ol>
            <aside className="savings-example" aria-label={en ? SAVINGS_EXAMPLE.en.label : SAVINGS_EXAMPLE.es.label}>
              <p className="stamp">{en ? SAVINGS_EXAMPLE.en.label : SAVINGS_EXAMPLE.es.label}</p>
              <h3>{en ? SAVINGS_EXAMPLE.en.title : SAVINGS_EXAMPLE.es.title}</h3>
              <p>{en ? SAVINGS_EXAMPLE.en.body : SAVINGS_EXAMPLE.es.body}</p>
            </aside>
          </section>

          {en ? <NearshoreOffers location="pricing-nearshore" /> : null}
          <ProductizedOffers locale={locale} />
          <QuoteOptions locale={locale} location="pricing-options" />

          <HydrateNear target="#calc-precios">
            <div className="r5-calc-wrap">
              <SavingsCalculator en={en} idPrefix="calc-precios" location="calculadora-precios" sectionId="calc-precios" />
            </div>
          </HydrateNear>

          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <p className="stamp">FAQ</p>
            <h2 className="mt-5 max-w-[16ch] text-d1 text-ink">{trick.question}</h2>
            <div className="mt-10">
              {faq.map((item) => (
                <details suppressHydrationWarning key={item.question} className="band group" open={item.question === trick.question}>
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-ink">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="stamp shrink-0 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[62ch] text-ink-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}

export async function industryMetadata(
  params: Promise<{ locale: string }>,
  id: IndustryId
): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const row = industryById(id)
  const copy = locale === 'en' ? row.en : row.es
  return generatePageMetadata({
    locale: locale as Locale,
    route: row.route,
    title: copy.seoTitle ?? copy.title,
    absoluteTitle: Boolean(copy.seoTitle),
    // Meta descripción de 110–160: la de la ficha es corta en algunos giros;
    // se completa solo en el metadata, el texto visible no cambia.
    description:
      copy.description.length < 110
        ? copy.description + (locale === 'en' ? ' Free first version in 5 business days.' : ' Primera versión sin costo en 5 días hábiles.')
        : copy.description,
  })
}

export async function IndustryView({
  params,
  id,
}: {
  params: Promise<{ locale: string }>
  id: IndustryId
}) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  const row = industryById(id)
  const copy = en ? row.en : row.es
  const demos = getDemos(locale).filter((demo) => copy.demos.includes(demo.slug))
  const diagnostic = INDUSTRY_DIAGNOSTIC[row.id]
  const pageUrl = routeUrl(row.route, locale)
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({
        locale,
        route: row.route,
        name: copy.title,
        description: copy.description,
        hasBreadcrumb: true,
      }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Industries' : 'Industrias', route: 'industrias' },
          { name: copy.name, route: row.route },
        ],
        locale,
        pageUrl
      ),
      generateFAQSchema(copy.faq, { locale, pageUrl }),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div className="grid" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pt-16 pb-16 sm:px-10">
            {/* En móvil el visual va JUSTO después de la frase de entrada:
                antes caía bajo los dolores y el CTA, fuera de la primera
                pantalla. Ver `.ledger-industry` en visuals.css. */}
            <div className="ledger ledger-industry">
              <div className="ind-intro min-w-0">
                <p className="stamp">{en ? 'industry · remote' : 'industria · remoto'}</p>
                <h1 className="mt-6 max-w-[16ch] text-hero text-ink">{copy.title}</h1>
                <p className="mt-8 max-w-[52ch] text-lead text-ink-muted">{copy.description}</p>
              </div>
              <div className="ind-rest min-w-0">
                <ul className="max-w-[58ch] space-y-3 text-ink-muted">
                  {copy.pains.map((pain) => (
                    <li key={pain}>{pain}</li>
                  ))}
                </ul>
                <p className="mt-10 flex flex-wrap items-center gap-3">
                  <AgendaCta location="industry" className="btn-primary">
                    {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </AgendaCta>
                  {diagnostic ? (
                    <WhatsAppCta
                      placement={`industry-${row.id}`}
                      message={
                        en
                          ? `Hi Carlos, I came from your ${copy.name.toLowerCase()} page. The process I want to fix is `
                          : `Hola Carlos, vengo de tu página de ${copy.name.toLowerCase()}. El proceso que quiero arreglar es `
                      }
                    />
                  ) : null}
                </p>
              </div>
              <aside className="margin margin-sticky">
                <HeroVisual kind={INDUSTRY_VISUAL[row.id]} en={en} />
              </aside>
            </div>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-16 pt-14 sm:px-10">
            <h2 className="max-w-[18ch] text-d1 text-ink">
              {en ? 'What I would build' : 'Lo que construyo'}
            </h2>
            <ol className="offer-grid mt-10">
              {copy.builds.map((build) => (
                <li key={build.name} className="band">
                  <h3 className="text-d3 text-ink">{build.name}</h3>
                  <p className="mt-2 text-ink-muted">{build.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {diagnostic ? (
            <section
              id="diagnostico"
              className="border-t border-hairline px-(--gutter) pb-20 pt-14 sm:px-10"
              aria-labelledby="diagnostico-title"
            >
              <h2 id="diagnostico-title" className="max-w-[20ch] text-d1 text-ink">
                {en ? 'What would you fix first?' : '¿Qué conviene arreglar primero?'}
              </h2>
              <p className="mt-6 max-w-[54ch] text-lead text-ink-muted">
                {en
                  ? 'Answer a few quick questions about your operation and get a suggested first version, ready to discuss.'
                  : 'Responde unas preguntas rápidas sobre tu operación y recibe una propuesta de primera versión, lista para platicarla.'}
              </p>
              <div className="mt-10">
                <B2BDiagnostic locale={locale} vertical={diagnostic.vertical} placement={`diagnostico-${row.id}`} />
              </div>
              <p className="mt-8">
                <Link className="link-stylus" href={diagnostic.solution}>
                  {en ? diagnostic.en : diagnostic.es} →
                </Link>
              </p>
            </section>
          ) : null}

          <DemoSection
            id={`demo-${row.id}`}
            kind={INDUSTRY_DEMO[row.id].kind}
            en={en}
            title={INDUSTRY_DEMO[row.id][en ? 'en' : 'es'][0]}
            lead={INDUSTRY_DEMO[row.id][en ? 'en' : 'es'][1]}
          />

          {demos.length > 0 ? (
            <section className="border-t border-hairline px-(--gutter) pb-16 pt-14 sm:px-10">
              <p className="stamp">{en ? 'Demo project' : 'Proyecto demo'}</p>
              <h2 className="mt-5 max-w-[20ch] text-d1 text-ink">
                {en ? 'Concepts, not clients' : 'Conceptos, no clientes'}
              </h2>
              <p className="mt-4 max-w-[58ch] text-ink-muted">
                {en
                  ? 'These pages are product concepts. They are not a company I delivered this for, and they do not carry a result.'
                  : 'Estas fichas son conceptos de producto. No son una empresa a la que se lo haya entregado, y no traen un resultado.'}
              </p>
              <ul className="mt-8 max-w-3xl">
                {demos.map((demo) => (
                  <li key={demo.slug} className="band">
                    <Link
                      className="link-stylus"
                      href={{ pathname: '/proyectos/[slug]', params: { slug: demo.slug } }}
                    >
                      {demo.name}
                    </Link>
                    <p className="stamp mt-2">{en ? 'Demo project' : 'Proyecto demo'}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="border-t border-hairline px-(--gutter) pb-16 pt-14 sm:px-10">
            <h2 className="max-w-[18ch] text-d1 text-ink">
              {en ? 'What the free first version includes' : 'Qué incluye la primera versión sin costo'}
            </h2>
            <p className="mt-6 max-w-[52ch] text-ink-muted">
              {en ? priceById('first').en.detail : priceById('first').es.detail}
            </p>
            <ul className="mt-6 max-w-3xl">
              {PRICE_INCLUDES.first[en ? 'en' : 'es'].map((line) => (
                <li key={line} className="band">
                  <p className="text-ink">{line}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-8">
              <Link className="link-stylus" href="/precios">
                {en ? 'Published prices' : 'Precios publicados'} →
              </Link>
              {demos[0] ? (
                <Link
                  className="link-stylus"
                  href={{ pathname: '/proyectos/[slug]', params: { slug: demos[0].slug } }}
                >
                  {en ? 'Demo project' : 'Proyecto demo'} →
                </Link>
              ) : null}
            </p>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-16 pt-14 sm:px-10">
            <h2 className="text-d1 text-ink">{en ? 'Price anchors' : 'Precios de entrada'}</h2>
            <ul className="mt-8 max-w-3xl">
              {copy.prices.map((priceId) => {
                const price = priceById(priceId)
                const label = en ? price.en.name : price.es.name
                return (
                  <li key={priceId} className="band">
                    <p className="stamp">{priceLabel(price, locale)}</p>
                    <p className="mt-2 text-ink">{label}</p>
                  </li>
                )
              })}
            </ul>
            <p className="mt-6">
              <Link className="link-stylus" href="/precios">
                {en ? 'Full price list' : 'Lista completa de precios'} →
              </Link>
            </p>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <p className="stamp">FAQ</p>
            <div className="mt-8">
              {copy.faq.map((item) => (
                <details suppressHydrationWarning key={item.question} className="band group" open>
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-ink">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="stamp shrink-0 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-[62ch] text-ink-muted">{item.answer}</p>
                </details>
              ))}
            </div>
            {en ? null : <CityLinks className="mt-10" />}
          </section>
          {row.id === 'distribuidores' ||
          row.id === 'manufactura' ||
          row.id === 'despachos-contables' ||
          row.id === 'servicios-profesionales' ? (
            <section className="px-(--gutter) pb-16 sm:px-10">
              <FlowDiagram
                src={
                  row.id === 'distribuidores'
                    ? '/diagrams/distribuidoras.svg'
                    : row.id === 'manufactura'
                      ? '/diagrams/manufactura.svg'
                      : row.id === 'despachos-contables'
                        ? '/diagrams/despachos-contables.svg'
                        : '/diagrams/servicios.svg'
                }
                title={en ? 'Operating states' : 'Estados de la operación'}
              />
              {row.id === 'servicios-profesionales' ? null : (
                <StateMachine
                  id={
                    row.id === 'distribuidores'
                      ? 'distribuidoras'
                      : row.id === 'manufactura'
                        ? 'manufactura'
                        : 'despachos'
                  }
                  en={en}
                />
              )}
            </section>
          ) : null}
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}

export async function industriesMetadata(params: Promise<{ locale: string }>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'industrias',
    title: en ? 'Software for businesses, by industry' : 'Software para empresas, por giro',
    description: en
      ? 'Software for distributors, builders, plants, logistics, professional firms, and clinics. First version at no cost.'
      : 'Software para distribuidores, constructoras, plantas, logística, despachos y clínicas. La primera versión, sin costo.',
  })
}

export async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  return (
    <>
      <div className="grid" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pt-16 pb-20 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">{en ? 'industries' : 'industrias'}</p>
                <h1 className="mt-6 max-w-[14ch] text-hero text-ink">
                  {en ? 'The work, by industry' : 'El trabajo, por industria'}
                </h1>
                <p className="mt-8 max-w-[52ch] text-lead text-ink-muted">
                  {en
                    ? 'What hurts in a small business in that trade, and the systems I build for it. No client names and no results I cannot show.'
                    : 'Lo que duele en una pyme de ese giro, y los sistemas que construyo para eso. Sin nombres de cliente y sin resultados que no pueda mostrar.'}
                </p>
              </div>
              <aside className="margin margin-sticky">
                <HeroVisual kind="industries" en={en} />
              </aside>
            </div>
            <ul className="cover-grid mt-14">
              {INDUSTRIES.map((row) => {
                const copy = en ? row.en : row.es
                return (
                  <li key={row.id}>
                    <Link href={routeHref(row.route)} className="channel group ed-card">
                      <span className="ed-card-photo r5-tilt" aria-hidden="true">
                        <Photo
                          k={INDUSTRY_PHOTO[row.id]}
                          en={en}
                          decorative
                          sizes="(min-width: 800px) 30vw, 92vw"
                        />
                      </span>
                      <span className="channel-id">{en ? 'Industry' : 'Industria'}</span>
                      <span>
                        <span className="text-d3">{copy.name}</span>
                        <span className="channel-note mt-1 block text-sm">
                          {copy.pains[0]}
                        </span>
                        <span className="channel-pen mt-3" aria-hidden="true" />
                      </span>
                      <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Tilt />
          </section>

          {/* ═══ UNA DEMO POR GIRO (ronda 5) ═══
              Pestañas: todos los paneles van en el HTML servido; solo se
              muestran y ocultan. Se hidrata al acercarse. */}
          <HydrateNear target="#demos-giro">
            <section
              id="demos-giro"
              className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10"
              aria-labelledby="demos-giro-title"
            >
              <p className="stamp">{en ? 'Try it' : 'Pruébalo'}</p>
              <h2 id="demos-giro-title" className="mt-5 max-w-[20ch] text-d1 text-ink">
                {en ? 'One working example per industry' : 'Un ejemplo que funciona, por giro'}
              </h2>
              <p className="mt-6 max-w-[52ch] text-lead text-ink-muted">
                {en
                  ? 'Pick an industry and use the example: the data is illustrative, the logic is the kind of first version I build on your process.'
                  : 'Elige un giro y usa el ejemplo: los datos son ilustrativos; la lógica es el tipo de primera versión que construyo sobre tu proceso.'}
              </p>
              <Tabs
                className="mt-12"
                label={en ? 'Industries' : 'Industrias'}
                tabs={INDUSTRIES.map((row) => ({ id: `giro-${row.id}`, label: (en ? row.en : row.es).name }))}
              >
                {INDUSTRIES.map((row) => {
                  const d = INDUSTRY_DEMO[row.id]
                  const c = d[en ? 'en' : 'es']
                  return (
                    <div key={row.id} className="r5-lab-panel">
                      <div>
                        <h3 className="text-d3 text-ink">{c[0]}</h3>
                        <p className="mt-3 text-ink-muted">{c[1]}</p>
                        <p className="mt-6">
                          <Link className="link-stylus" href={routeHref(row.route)}>
                            {(en ? row.en : row.es).name} →
                          </Link>
                        </p>
                      </div>
                      <Demo kind={d.kind} en={en} compact />
                    </div>
                  )
                })}
              </Tabs>
            </section>
          </HydrateNear>
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}

function routeHref(route: Industry['route']): StaticPathname {
  const map: Record<Industry['route'], StaticPathname> = {
    distribuidores: '/distribuidores',
    construccion: '/construccion',
    manufactura: '/manufactura',
    logistica: '/logistica',
    serviciosProfesionales: '/servicios-profesionales',
    despachosContables: '/despachos-contables',
    salud: '/salud',
  }
  return map[route]
}

export async function partnersMetadata(params: Promise<{ locale: string }>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'aliados',
    title: en ? 'Partners' : 'Aliados',
    description: en
      ? 'For agencies, firms, and Odoo or CONTPAQi partners. I do the technical work. You keep the client. 10% if the first project sells, or white-label.'
      : 'Para agencias, despachos y partners de Odoo o CONTPAQi. Yo hago lo técnico. Tú conservas al cliente. 10% del primer proyecto si hay venta, o marca blanca.',
  })
}

export async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  const points = en
    ? [
        {
          name: 'You keep the relationship',
          detail: 'The client stays yours. I do not go around you, and I do not put my name on the work unless you ask.',
        },
        {
          name: 'I do the technical part',
          detail: 'The portal, the quote tool, the dashboard, the automation, and the bridge to Excel, CONTPAQi, or Odoo.',
        },
        {
          name: '10% of the first project, only if it sells',
          detail: 'The referral is 10% of the first project, and only when there is a sale. Nothing on a conversation that does not close. After that first project, the referral ends.',
        },
        {
          name: 'Or white-label',
          detail: 'The same work under your brand, scoped in writing, instead of a referral. We pick one of the two before anyone starts.',
        },
        {
          name: 'Shared delivery',
          detail: 'Your team holds the relationship and ours does the technical work, under one scope.',
        },
        {
          name: 'Implementation',
          detail: 'When the client already has Odoo, CONTPAQi, or an ERP and the bridge is missing.',
        },
      ]
    : [
        {
          name: 'Tú conservas la relación',
          detail: 'El cliente sigue siendo tuyo. No lo rodeo, y no pongo mi nombre en el trabajo salvo que lo pidas.',
        },
        {
          name: 'Yo hago la parte técnica',
          detail: 'El portal, el cotizador, el tablero, la automatización y el puente con Excel, CONTPAQi u Odoo.',
        },
        {
          name: '10% del primer proyecto, solo si hay venta',
          detail: 'La referencia es el 10% del primer proyecto, y solo cuando se cierra una venta. Nada por una conversación que no cierra. Después de ese primer proyecto, la referencia termina.',
        },
        {
          name: 'O marca blanca',
          detail: 'El mismo trabajo bajo tu marca, con alcance por escrito, en lugar de la referencia. Se elige una de las dos antes de empezar.',
        },
        {
          name: 'Entrega compartida',
          detail: 'Tu equipo lleva la relación y el nuestro la parte técnica, con un solo alcance.',
        },
        {
          name: 'Implantación',
          detail: 'Cuando el cliente ya tiene Odoo, CONTPAQi o un ERP y falta el puente.',
        },
      ]

  return (
    <>
      <div className="grid v6-page" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pt-16 pb-20 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">
                  {en ? 'agencies · accountants · Odoo / CONTPAQi' : 'agencias · contadores · Odoo / CONTPAQi'}
                </p>
                <h1 className="mt-6 max-w-[14ch] text-hero text-ink">
                  {en ? 'You keep the client. I build.' : 'Tú conservas al cliente. Yo construyo.'}
                </h1>
                <p className="mt-8 max-w-[52ch] text-lead text-ink-muted">
                  {en
                    ? 'For marketing agencies, accounting firms, and Odoo or CONTPAQi partners who need the technical piece and do not want to hand over the relationship.'
                    : 'Para agencias de marketing, despachos contables y partners de Odoo o CONTPAQi que necesitan la parte técnica y no quieren soltar la relación.'}
                </p>
                <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                  <AgendaCta location="partners" className="link-stylus">
                    {en ? 'Book 15 minutes' : 'Agenda 15 minutos'} →
                  </AgendaCta>
                  <Link className="link-stylus" href="/contacto">
                    {en ? 'Write instead' : 'O escríbeme'} →
                  </Link>
                </p>
              </div>
              <aside className="margin margin-sticky">
                <figure className="portrait-frame m-0">
                  <img
                    src="/carlos-anaya-ruiz-estudio-hombros-640.avif"
                    alt={en ? 'Carlos Anaya Ruiz' : 'Carlos Anaya Ruiz'}
                    width={640}
                    height={534}
                    className="portrait-shot"
                  />
                </figure>
              </aside>
            </div>
            <ol className="offer-grid mt-14">
              {points.map((point) => (
                <li key={point.name} className="band">
                  <h2 className="text-d3 text-ink">{point.name}</h2>
                  <p className="mt-2 text-ink-muted">{point.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="px-(--gutter) pb-8 sm:px-10">
            <FlowDiagram
              src="/diagrams/aliados.svg"
              title={en ? 'Partner states' : 'Estados de la alianza'}
            />
          </section>

          <StateMachine id="aliados" en={en} />

          <DealDesk en={en} />

          <DemoSection
            id="demo-aliados"
            kind="track:partners"
            en={en}
            title={en ? 'You see where each project is' : 'Ves en qué va cada proyecto'}
            lead={
              en
                ? 'Every project you bring has a visible stage. Move one along and see the notice it would send you.'
                : 'Cada proyecto que traes tiene una etapa visible. Mueve uno y mira el aviso que te llegaría.'
            }
          />
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}
