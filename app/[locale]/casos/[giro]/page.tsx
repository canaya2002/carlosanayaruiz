import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { SITE_CONFIG } from '@/lib/constants'
import { OG_SIZE } from '@/lib/og'
import {
  generateBreadcrumbSchema,
  type JsonLdNode,
} from '@/lib/schema'
import type { Locale } from '@/data/types'
import { CASE_GROUPS, sectorBySlug, sectorPath } from '@/data/case-register'
import { ProjectSheet, SectorLink } from '@/components/sections/project-sheet'
import { HeroVisual, type VisualKind } from '@/components/visuals/scenes'
import { BlogStrip } from '@/components/sections/blog-strip'

const GROUP_VISUAL: Record<string, VisualKind> = {
  web: 'portal',
  automation: 'pipeline-invoices',
  ai: 'chat',
  cloud: 'systems-cloud',
  integrations: 'systems',
  dashboards: 'kpi-ops',
}

/** El giro enlaza a los artículos del mismo tema: casos → blog → servicio. */
const GROUP_BLOG = {
  '/desarrollo-web': 'desarrolloWeb',
  '/automatizacion-ia': 'automatizacionIa',
  '/dashboards': 'dashboards',
} as const

interface Props {
  params: Promise<{ locale: string; giro: string }>
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CASE_GROUPS.map((group) => ({
      locale,
      giro: group.slug[locale],
    }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, giro } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const lc = locale as Locale
  const group = sectorBySlug(giro, lc)
  if (!group) notFound()
  const esUrl = `${SITE_CONFIG.url}/es${sectorPath('es', group)}`
  const enUrl = `${SITE_CONFIG.url}/en${sectorPath('en', group)}`
  const canonical = lc === 'en' ? enUrl : esUrl
  const title = lc === 'en' ? group.seoTitle.en : group.seoTitle.es
  const description = lc === 'en' ? group.seoDescription.en : group.seoDescription.es
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'es-MX': esUrl,
        'en-US': enUrl,
        'x-default': esUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: lc === 'en' ? 'en_US' : 'es_MX',
      siteName: SITE_CONFIG.name,
      type: 'website',
      images: [
        {
          url: `${canonical}/opengraph-image`,
          width: OG_SIZE.width,
          height: OG_SIZE.height,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${canonical}/opengraph-image`],
    },
  }
}

export default async function SectorCasesPage({ params }: Props) {
  const { locale, giro } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const lc = locale as Locale
  const en = lc === 'en'
  const group = sectorBySlug(giro, lc)
  if (!group) notFound()
  const pageUrl = `${SITE_CONFIG.url}/${lc}${sectorPath(lc, group)}`
  const listId = `${pageUrl}#fichas`

  const itemList: JsonLdNode = {
    '@type': 'ItemList',
    '@id': listId,
    name: en ? group.h1.en : group.h1.es,
    numberOfItems: group.projects.length,
    itemListElement: group.projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: `${en ? project.sector.en : project.sector.es} · ${project.year}`,
        description: en
          ? `${project.problem.en} ${project.built.en} ${project.outcome.en}`
          : `${project.problem.es} ${project.built.es} ${project.outcome.es}`,
        dateCreated: String(project.year),
        keywords: project.stack.join(', '),
        creator: { '@id': `${SITE_CONFIG.url}/#person` },
      },
    })),
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': pageUrl,
        url: pageUrl,
        name: en ? group.h1.en : group.h1.es,
        description: en ? group.seoDescription.en : group.seoDescription.es,
        inLanguage: en ? 'en-US' : 'es-MX',
        isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
        about: { '@id': `${SITE_CONFIG.url}/#person` },
        mainEntity: { '@id': listId },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      itemList,
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Cases' : 'Casos', route: 'casos' },
          { name: en ? group.h1.en : group.h1.es, url: sectorPath(lc, group) },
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
      <section className={GROUP_VISUAL[group.id] ? 'saas-section case-hero has-visual' : 'saas-section case-hero'}>
        <p className="section-more">
          <Link href="/casos">{en ? 'All cases' : 'Todos los casos'}</Link>
        </p>
        <h1>{en ? group.h1.en : group.h1.es}</h1>
        <p className="saas-lead">{en ? group.intro.en : group.intro.es}</p>
        <p className="section-more">
          <Link href={group.service}>{en ? 'Related service' : 'Servicio relacionado'} →</Link>
        </p>
        {GROUP_VISUAL[group.id] ? (
          <div className="case-hero-visual">
            <HeroVisual kind={GROUP_VISUAL[group.id]} en={en} />
          </div>
        ) : null}
      </section>
      {group.projects.map((project) => (
        <section key={project.n} className="saas-section">
          <ProjectSheet project={project} en={en} />
        </section>
      ))}
      <nav className="saas-section" aria-label={en ? 'Other industries' : 'Otros giros'}>
        <h2>{en ? 'Other industries' : 'Otros giros'}</h2>
        <ul className="industry-strip">
          {CASE_GROUPS.filter((item) => item.id !== group.id).map((item) => (
            <li key={item.id}>
              <SectorLink en={en} slug={item.slug}>
                {en ? item.h1.en : item.h1.es}
              </SectorLink>
            </li>
          ))}
        </ul>
      </nav>
      <BlogStrip
        route={GROUP_BLOG[group.service]}
        locale={lc}
        eyebrow={en ? 'from the record' : 'del registro'}
        title={en ? 'Written about this' : 'Escrito sobre esto'}
      />
    </div>
  )
}
