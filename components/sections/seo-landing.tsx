import { readFileSync } from 'node:fs'
import { AgendaCta } from '@/components/agenda-cta'
import { SectionPhoto } from '@/components/visuals/section-photo'
import type { PhotoKey } from '@/data/photos'
import path from 'node:path'
import type { Metadata } from 'next'
import NextLink from 'next/link'
import { permanentRedirect } from 'next/navigation'
import { Rail } from '@/components/instrument/rail'
import { HeroVisual, type VisualKind } from '@/components/visuals/scenes'
import { BlogStrip } from '@/components/sections/blog-strip'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { ContactChannels } from '@/components/sections/contact-channels'
import { PreFooterCta } from '@/components/sections/pre-footer-cta'
import { renderArticle } from '@/lib/blog-render'
import { SITE_CONFIG, type RouteKey } from '@/lib/constants'
import type { Locale } from '@/data/types'
import { Fragment } from 'react'
import { DemoSection } from '@/components/interactive/demo-section'
import type { DemoKind } from '@/components/interactive/demo'
import { Count } from '@/components/interactive/count'
import { HydrateNear } from '@/components/motion/hydrate-near'
import { SavingsCalculator } from '@/components/home/savings-calculator'

/**
 * La demo de cada landing (ronda 5), justo después de la primera sección de
 * texto. Datos de ejemplo, «Ejemplo ilustrativo» en el marco. Las landings son
 * solo en español.
 */
const LANDING_DEMO: Record<LandingSlug, { kind: DemoKind; title: string; lead: string; calc?: boolean }> = {
  'desarrollador-python-freelance': {
    kind: 'flow:python',
    title: 'Un script que se ve trabajar',
    lead: 'Ejecuta el reporte semanal: lee el archivo, limpia, valida, sube por API y envía. Con un dato que no cuadra, se detiene y pregunta.',
    calc: true,
  },
  'portal-de-clientes': {
    kind: 'track:portal',
    title: 'El portal, desde el lado del cliente',
    lead: 'Filtra los pedidos por estado y avanza uno: tu cliente ve el cambio y recibe el aviso sin llamarte.',
  },
  'integraciones-api-erp': {
    kind: 'flow:sync',
    title: 'Un pedido recorriendo tus sistemas',
    lead: 'Ejecuta la sincronización: tienda, API, inventario, ERP y facturación. Si falta existencia, se detiene para que alguien decida.',
  },
}

/**
 * ════════════════════════════════════════════════════════════════
 * LANDINGS SEO — solo en español
 *
 * Tres páginas de intención comercial (Python freelance, portal de clientes,
 * integraciones). El texto vive en content/landings/*.md, igual que el blog:
 * una sola fuente para la página y para su FAQPage. El cuerpo se parte en
 * secciones por cada «## » y cada una se imprime con el ritmo de las páginas
 * de servicio (sello, regla, d1), no como un artículo corrido.
 *
 * Existen solo en /es: el texto está escrito para México. /en/{slug} redirige
 * con 308 y el hreflang declara es-MX y x-default, igual que los artículos.
 * ════════════════════════════════════════════════════════════════
 */

export type LandingSlug =
  | 'desarrollador-python-freelance'
  | 'portal-de-clientes'
  | 'integraciones-api-erp'

export interface LandingConfig {
  slug: LandingSlug
  stamp: string
  serviceType: string
  visual: VisualKind
  blogRoute: RouteKey
  blogTitle: string
  waMessage: string
  crumb: string
  /** Fotos de ambiente para las primeras secciones de texto, en orden. */
  photos: PhotoKey[]
}

export const LANDINGS: Record<LandingSlug, LandingConfig> = {
  'desarrollador-python-freelance': {
    slug: 'desarrollador-python-freelance',
    stamp: 'Python · a la medida · remoto',
    serviceType: 'Desarrollo de software en Python',
    visual: 'python-run',
    blogRoute: 'automatizacionIa',
    blogTitle: 'Escrito sobre automatización',
    waMessage: 'Hola Carlos, vengo de tu página de desarrollador Python. Mi proceso es ',
    crumb: 'Desarrollador Python',
    photos: ['show-flujo', 'caso-facturas', 'hero-equipo'],
  },
  'portal-de-clientes': {
    slug: 'portal-de-clientes',
    stamp: 'Portal de clientes · a la medida',
    serviceType: 'Desarrollo de portales de clientes',
    visual: 'client-portal',
    blogRoute: 'desarrolloWeb',
    blogTitle: 'Escrito sobre desarrollo web',
    waMessage: 'Hola Carlos, vengo de tu página de portal de clientes. Mis clientes hoy preguntan por ',
    crumb: 'Portal de clientes',
    photos: ['show-portal', 'caso-envios', 'caso-whatsapp'],
  },
  'integraciones-api-erp': {
    slug: 'integraciones-api-erp',
    stamp: 'Integraciones · APIs · ERP',
    serviceType: 'Integración de sistemas, APIs y ERP',
    visual: 'erp-map',
    blogRoute: 'automatizacionIa',
    blogTitle: 'Escrito sobre automatización e integraciones',
    waMessage: 'Hola Carlos, vengo de tu página de integraciones. Los sistemas que no se hablan son ',
    crumb: 'Integraciones de sistemas',
    photos: ['caso-erp', 'caso-pagos', 'hero-almacen'],
  },
}

export const LANDING_SLUGS = Object.keys(LANDINGS) as LandingSlug[]

interface LandingDoc {
  title: string
  seoTitle: string
  description: string
  intro: string
  sections: { heading: string; body: string }[]
}

function loadLanding(slug: LandingSlug): LandingDoc {
  const raw = readFileSync(path.join(process.cwd(), 'content', 'landings', slug + '.md'), 'utf8')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/)
  if (!m) throw new Error(slug + ': sin frontmatter')
  const fm: Record<string, string> = {}
  for (const line of m[1]!.split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) fm[line.slice(0, i).trim()] = JSON.parse(line.slice(i + 1).trim())
  }
  const body = raw.slice(m[0].length)
  const parts = body.split(/^## /m)
  const intro = parts.shift() ?? ''
  const sections = parts.map((p) => {
    const nl = p.indexOf('\n')
    return { heading: p.slice(0, nl).trim(), body: p.slice(nl + 1).trim() }
  })
  return { title: fm.title!, seoTitle: fm.seoTitle!, description: fm.description!, intro, sections }
}

/** Ruta pública. Ronda 7: /es/desarrollador-python-freelance pasó a /es/desarrollador-python (301). */
export const LANDING_PATH: Record<LandingSlug, string> = {
  'desarrollador-python-freelance': 'desarrollador-python',
  'portal-de-clientes': 'portal-de-clientes',
  'integraciones-api-erp': 'integraciones-api-erp',
}
const urlOf = (slug: LandingSlug) => SITE_CONFIG.url + '/es/' + LANDING_PATH[slug]

export function landingMetadata(slug: LandingSlug): Metadata {
  const doc = loadLanding(slug)
  const url = urlOf(slug)
  return {
    title: { absolute: doc.seoTitle },
    description: doc.description,
    alternates: { canonical: url, languages: { 'es-MX': url, 'x-default': url } },
    openGraph: {
      type: 'website',
      locale: 'es_MX',
      url,
      title: doc.seoTitle,
      description: doc.description,
      siteName: 'Carlos Anaya Ruiz',
      images: [{ url: SITE_CONFIG.url + '/es/opengraph-image', width: 1200, height: 630, alt: doc.seoTitle }],
    },
    twitter: { card: 'summary_large_image', title: doc.seoTitle, description: doc.description },
    robots: { index: true, follow: true },
  }
}

/** Sección comercial: la del FAQ y la de fuentes se tratan aparte. */
const FAQ_RE = /^preguntas frecuentes$/i
const SOURCES_RE = /^fuentes$/i

export function LandingPage({ slug, locale }: { slug: LandingSlug; locale: Locale }) {
  if (locale !== 'es') permanentRedirect('/es/' + LANDING_PATH[slug])
  const cfg = LANDINGS[slug]
  const doc = loadLanding(slug)
  const url = urlOf(slug)
  const intro = renderArticle(doc.intro)

  const rendered = doc.sections.map((s) => ({
    ...s,
    out: renderArticle(FAQ_RE.test(s.heading) ? '## ' + s.heading + '\n\n' + s.body : s.body),
  }))
  const faq = rendered.flatMap((s) => s.out.faq)
  const main = rendered.filter((s) => !SOURCES_RE.test(s.heading))
  const sources = rendered.find((s) => SOURCES_RE.test(s.heading))

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: doc.seoTitle,
        description: doc.description,
        inLanguage: 'es-MX',
        isPartOf: { '@id': SITE_CONFIG.url + '/#website' },
        breadcrumb: { '@id': url + '#breadcrumb' },
        mainEntity: { '@id': url + '#service' },
      },
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: doc.title,
        serviceType: cfg.serviceType,
        description: doc.description,
        url,
        areaServed: [
          { '@type': 'Country', name: 'México' },
          { '@type': 'Place', name: 'Todo el mundo' },
        ],
        provider: { '@type': 'Person', '@id': SITE_CONFIG.url + '/#person', name: 'Carlos Anaya Ruiz', url: SITE_CONFIG.url + '/es/sobre-mi' },
        offers: {
          '@type': 'Offer',
          name: 'Primera versión con tu propio proceso',
          description: 'Versión inicial sin costo sobre tu propio proceso en 5 días hábiles; si te gusta, precio cerrado por escrito.',
          price: '0',
          priceCurrency: 'MXN',
          url: SITE_CONFIG.url + '/es/precios',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_CONFIG.url + '/es' },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: SITE_CONFIG.url + '/es/servicios' },
          { '@type': 'ListItem', position: 3, name: cfg.crumb, item: url },
        ],
      },
      ...(faq.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': url + '#faq',
              mainEntity: faq.map((q) => ({
                '@type': 'Question',
                name: q.question,
                acceptedAnswer: { '@type': 'Answer', text: q.answer },
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div className="grid" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pb-16 pt-16 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <nav aria-label="Migas" className="text-sm text-ink-subtle">
                  <NextLink className="link-stylus" href="/es">Inicio</NextLink> / <NextLink className="link-stylus" href="/es/servicios">Servicios</NextLink> / <span aria-current="page">{cfg.crumb}</span>
                </nav>
                <p className="stamp mt-6">{cfg.stamp}</p>
                <h1 className="mt-6 max-w-[16ch] text-hero text-ink">{doc.title}</h1>
                <div className="article landing-intro mt-10 max-w-[60ch]" dangerouslySetInnerHTML={{ __html: intro.html }} />
                <p className="mt-8 font-mono text-sm tabular-nums text-ink"><Count value={40} /> proyectos · <Count value={25} /> empresas · USD <Count value={150} />K* ahorro anual estimado</p>
                <p className="mt-2 max-w-[56ch] text-xs text-ink-subtle">*Estimación agregada de los proyectos entregados: horas liberadas × costo por hora del cliente.</p>
                <p className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <AgendaCta className="btn-primary" location="landing-hero">
                    Quiero mi primera versión sin costo
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </AgendaCta>
                  <WhatsAppCta placement="landing-hero" />
                  <NextLink className="link-stylus" href="/es/precios">Precios publicados →</NextLink>
                </p>
              </div>
              <aside className="margin margin-sticky">
                <HeroVisual kind={cfg.visual} en={false} />
              </aside>
            </div>
          </section>

          {main.map((s, i) => {
            const faqSection = FAQ_RE.test(s.heading)
            const photo = faqSection ? undefined : cfg.photos[i]
            const demo = i === 0 ? LANDING_DEMO[slug] : undefined
            return (
              <Fragment key={s.heading}>
              <section
                className={'border-t border-hairline px-(--gutter) pb-20 pt-14 sm:px-10' + (photo ? ' ed-split' : '')}
              >
                <div className="min-w-0">
                  <p className="stamp">{faqSection ? 'FAQ' : cfg.crumb.toLowerCase()}</p>
                  <h2 className="mt-5 max-w-[22ch] text-d1 text-ink">{s.heading}</h2>
                  <div
                    className={'article landing-body mt-10 max-w-[68ch]' + (faqSection ? ' landing-faq' : '')}
                    dangerouslySetInnerHTML={{ __html: s.out.html }}
                  />
                </div>
                {photo ? <SectionPhoto k={photo} en={false} /> : null}
              </section>
              {demo ? (
                <DemoSection id={`demo-${slug}`} kind={demo.kind} en={false} title={demo.title} lead={demo.lead} />
              ) : null}
              {demo?.calc ? (
                <HydrateNear target="#calc-landing">
                  <div className="r5-calc-wrap">
                    <SavingsCalculator en={false} idPrefix="calc-landing" location={`calculadora-${slug}`} sectionId="calc-landing" />
                  </div>
                </HydrateNear>
              ) : null}
              </Fragment>
            )
          })}

          <section className="border-t border-hairline px-(--gutter) pb-16 pt-14 sm:px-10">
            <p className="stamp">sigue leyendo</p>
            <h2 className="mt-5 max-w-[22ch] text-d2 text-ink">Servicios y guías relacionadas</h2>
            <LandingLinks exclude={slug} className="mt-8" />
          </section>

          <BlogStrip route={cfg.blogRoute} locale={locale} title={cfg.blogTitle} />

          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <ContactChannels locale={locale} waMessage={cfg.waMessage} />
          </section>

          {sources ? (
            <section className="border-t border-hairline px-(--gutter) pb-16 pt-10 sm:px-10">
              <p className="stamp">fuentes</p>
              <div className="article landing-sources mt-6 max-w-[68ch] text-sm text-ink-subtle" dangerouslySetInnerHTML={{ __html: sources.out.html }} />
            </section>
          ) : null}
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}

const LINKS: { href: string; label: string; note: string; slug?: LandingSlug }[] = [
  { href: '/es/desarrollador-python', slug: 'desarrollador-python-freelance', label: 'Desarrollador Python', note: 'APIs, automatizaciones, datos e IA aplicada en Python.' },
  { href: '/es/portal-de-clientes', slug: 'portal-de-clientes', label: 'Portal de clientes a la medida', note: 'Pedidos, documentos y estados que tu cliente consulta solo.' },
  { href: '/es/integraciones-api-erp', slug: 'integraciones-api-erp', label: 'Integraciones de sistemas, APIs y ERP', note: 'ERP, CRM, facturación y pagos hablando entre sí.' },
  { href: '/es/blog/automatizar-facturacion-cfdi-4-0', label: 'Automatizar la facturación CFDI 4.0', note: 'Validación, timbrado con PAC y cancelación.' },
  { href: '/es/blog/cuanto-cuesta-portal-de-clientes-mexico', label: 'Cuánto cuesta un portal de clientes en México', note: 'Qué mueve el precio y cómo verlo antes de pagar.' },
]

/** Enlaces internos a las landings nuevas, para las páginas de servicio. */
export function LandingLinks({ exclude, className = '' }: { exclude?: LandingSlug; className?: string }) {
  return (
    <ul className={className}>
      {LINKS.filter((l) => l.slug !== exclude).map((l) => (
        <li key={l.href}>
          <NextLink href={l.href} className="channel group border-hairline text-ink">
            <span className="channel-id" aria-hidden="true">—</span>
            <span>
              <span className="text-d3">{l.label}</span>
              <span className="channel-note mt-1 block max-w-[52ch] text-sm text-ink-muted">{l.note}</span>
              <span className="channel-pen mt-3" aria-hidden="true" />
            </span>
            <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1">→</span>
          </NextLink>
        </li>
      ))}
    </ul>
  )
}

/** Bloque para las páginas de servicio (solo en /es). */
export function LandingLinksSection({ locale }: { locale: Locale }) {
  if (locale !== 'es') return null
  return (
    <section className="border-t border-hairline px-(--gutter) pb-20 pt-14 sm:px-10">
      <p className="stamp">más servicios</p>
      <h2 className="mt-5 max-w-[22ch] text-d2 text-ink">También construyo</h2>
      <LandingLinks className="mt-8" />
    </section>
  )
}
