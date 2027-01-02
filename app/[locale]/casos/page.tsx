import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { generatePageMetadata } from '@/lib/seo'
import { routeUrl } from '@/lib/constants'
import { OG_SIZE } from '@/lib/og'
import {
  generateBreadcrumbSchema,
  generateRealCaseSchemas,
  generateWebPageSchema,
  type JsonLdNode,
} from '@/lib/schema'
import type { Locale } from '@/data/types'
import {
  CASE_GROUPS,
  CASE_PROJECTS,
  COMPANY_COUNT,
  FEATURED_CASES,
} from '@/data/cases'
import { CaseCard } from '@/components/sections/cases-preview'
import { RealCaseGrid } from '@/components/sections/real-cases'
import { REAL_CASES } from '@/data/real-cases'
import { HeroVisual } from '@/components/visuals/scenes'
import { FlowDiagram } from '@/components/media/flow-diagram'
import { AgendaCta } from '@/components/agenda-cta'
import { SectorLink } from '@/components/sections/project-sheet'
import { projectAnchor } from '@/data/case-register'
import { SITE_CONFIG } from '@/lib/constants'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  const title = en ? 'Cases: 3 named, 40 projects, 25 companies' : 'Casos: 3 con nombre, 40 proyectos, 25 empresas'
  const description = en
    ? 'Three named cases with the real label: development, design, or implementation. 40 projects for 25 companies. No invented impact figures.'
    : 'Tres casos con nombre y etiqueta real: desarrollo, diseño o implementación. 40 proyectos en 25 empresas. Sin cifras de impacto inventadas.'
  const canonical = routeUrl('casos', locale as Locale)
  const meta = generatePageMetadata({
    locale: locale as Locale,
    route: 'casos',
    title,
    description,
    // Sin el sufijo « | Carlos Anaya Ruiz» del template: con él pasaba de 60 caracteres.
    absoluteTitle: true,
  })
  const card = `${canonical}/opengraph-image/card`
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: card, width: OG_SIZE.width, height: OG_SIZE.height, alt: title }],
    },
    twitter: {
      ...meta.twitter,
      images: [card],
    },
  }
}

export default async function CasesPage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  const lc = locale as Locale
  const pageUrl = routeUrl('casos', lc)
  const listId = `${pageUrl}#casos`

  const itemList: JsonLdNode = {
    '@type': 'ItemList',
    '@id': listId,
    name: en ? 'Cases by industry' : 'Casos por giro',
    numberOfItems: CASE_PROJECTS.length,
    itemListElement: CASE_PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: `${en ? project.sector.en : project.sector.es} · ${project.year}`,
        description: en ? `${project.problem.en} ${project.built.en}` : `${project.problem.es} ${project.built.es}`,
        dateCreated: String(project.year),
        creator: { '@id': `${SITE_CONFIG.url}/#person` },
      },
    })),
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({
        locale: lc,
        route: 'casos',
        name: en ? 'Cases by industry' : 'Casos por giro',
        description: en
          ? 'Three named cases, labeled as development, design, or implementation, plus a register of projects whose company names are not published.'
          : 'Tres casos con nombre, etiquetados como desarrollo, diseño o implementación, y un registro de proyectos cuyo nombre de empresa no se publica.',
        type: 'CollectionPage',
        hasBreadcrumb: true,
        mainEntityId: listId,
      }),
      itemList,
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Cases' : 'Casos', route: 'casos' },
        ],
        lc,
        pageUrl
      ),
      ...generateRealCaseSchemas(lc),
    ],
  }

  return (
    <div className="case-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />
      <section className="saas-section case-hero has-visual">
        <p className="proof-line">
          <strong>
            {CASE_PROJECTS.length} {en ? 'projects' : 'proyectos'}
          </strong>
          <span aria-hidden="true"> · </span>
          <strong>
            {COMPANY_COUNT} {en ? 'companies' : 'empresas'}
          </strong>
        </p>
        <h1>{en ? 'Cases by industry' : 'Casos por giro'}</h1>
        <p className="saas-lead">
          {en
            ? 'Five engagements are published with a name and with the label the work has. The register below keeps the company names off the page. There are no client reviews on this site.'
            : 'Cinco trabajos se publican con nombre y con la etiqueta del encargo. El registro de abajo no pone el nombre de la empresa. En este sitio no hay reseñas de clientes.'}
        </p>
        <div className="saas-actions">
          <AgendaCta className="btn-primary" location="cases-hero">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
        </div>
        {/* Índice de giros: salta a cada grupo con su recuento. */}
        <nav className="r5-jump" aria-label={en ? 'Jump to an industry' : 'Ir a un giro'}>
          <a href="#con-nombre">
            {en ? 'Named' : 'Con nombre'} <span>{REAL_CASES.length}</span>
          </a>
          <a href="#featured-title">
            {en ? 'In detail' : 'En detalle'} <span>{FEATURED_CASES.length}</span>
          </a>
          {CASE_GROUPS.map((group) => (
            <a key={group.id} href={`#group-${group.id}`}>
              {en ? group.title.en : group.title.es} <span>{group.projects.length}</span>
            </a>
          ))}
        </nav>
        <div className="case-hero-visual">
          <HeroVisual kind="kpi-ops" en={en} />
        </div>
      </section>

      <section className="saas-section" id="con-nombre" aria-labelledby="con-nombre-title">
        <h2 id="con-nombre-title">{en ? 'Named cases' : 'Casos con nombre'}</h2>
        <p className="saas-lead">
          {en
            ? 'The label is the one in the source: product analysis, an owned product, development and design, a design proposal, or an implementation. Impact figures appear only on the anonymized implementation, and only the four that were approved.'
            : 'La etiqueta es la de la fuente: análisis de producto, producto propio, desarrollo y diseño, propuesta, o implementación. Las cifras de impacto solo aparecen en la implementación anonimizada, y solo las cuatro que están aprobadas.'}
        </p>
        <RealCaseGrid en={en} />
      </section>

      <section className="saas-section">
        <FlowDiagram
          src="/diagrams/servicios.svg"
          title={en ? 'How an engagement moves' : 'Cómo avanza un encargo'}
        />
      </section>

      <section className="saas-section" aria-labelledby="featured-title">
        <h2 id="featured-title">{en ? 'In detail' : 'En detalle'}</h2>
        <div className="case-grid case-grid-full">
          {FEATURED_CASES.map((item) => (
            <CaseCard key={item.id} item={item} en={en} />
          ))}
        </div>
      </section>

      {CASE_GROUPS.map((group) => (
        <section key={group.id} className="saas-section" aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`}>
            <SectorLink en={en} slug={group.slug}>
              {en ? group.title.en : group.title.es}
            </SectorLink>
            <span className="group-count"> {group.projects.length}</span>
          </h2>
          <p className="saas-lead">{en ? group.intro.en : group.intro.es}</p>
          <ol className="case-register">
            {group.projects.map((project) => (
              <li key={project.n} id={`caso-${projectAnchor(project.n)}`}>
                <h3>
                  {en ? project.sector.en : project.sector.es}
                  <span className="group-count"> {project.year}</span>
                </h3>
                <p>{en ? project.problem.en : project.problem.es}</p>
                <p className="section-more">
                  <SectorLink en={en} slug={group.slug} hash={projectAnchor(project.n)}>
                    {en ? 'Full record' : 'Ficha completa'}
                    <span aria-hidden="true"> →</span>
                  </SectorLink>
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
