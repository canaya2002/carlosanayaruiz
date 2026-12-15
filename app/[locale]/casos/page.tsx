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
import { HeroVisual } from '@/components/visuals/scenes'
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
  const title = en ? 'Case studies by project type' : 'Casos por tipo de proyecto'
  const description = en
    ? 'Custom software: web portals, process automation, dashboards, integrations, and AI for businesses. No client names.'
    : 'Software a medida: portales web, automatización de procesos, tableros, integraciones e IA para empresas. Sin nombres de cliente.'
  const canonical = routeUrl('casos', locale as Locale)
  const meta = generatePageMetadata({
    locale: locale as Locale,
    route: 'casos',
    title,
    description,
  })
  const card = `${canonical}/opengraph-image`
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
        description: en
          ? `${project.problem.en} ${project.built.en} ${project.outcome.en}`
          : `${project.problem.es} ${project.built.es} ${project.outcome.es}`,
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
          ? 'Projects built as outside development for company teams in any country. Client names are not published.'
          : 'Proyectos hechos como desarrollo externo para equipos de empresas en cualquier país. No se publican nombres de cliente.',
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
            ? 'Projects built as outside development for company teams in any country: custom software, web portals, process automation, dashboards, integrations, and AI for businesses. We do not publish their names. Each outcome is estimated.'
            : 'Proyectos hechos como desarrollo externo para equipos de empresas en cualquier país: desarrollo de software a medida, portales web, automatización de procesos, tableros, integraciones e IA para empresas. Por confidencialidad no publicamos sus nombres. El resultado de cada ficha es estimado.'}
        </p>
        <div className="saas-actions">
          <AgendaCta className="btn-primary" location="cases-hero">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
        </div>
        {/* Índice de giros: salta a cada grupo con su recuento. */}
        <nav className="r5-jump" aria-label={en ? 'Jump to an industry' : 'Ir a un giro'}>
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
