import { PartnersPage, partnersMetadata } from '@/components/sections/catalog-pages'

import { hasLocale } from 'next-intl'
import type { Locale } from '@/data/types'
import { routeUrl } from '@/lib/constants'
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/schema'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return partnersMetadata(props.params)
}

export default async function Page(props: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await props.params
  const locale = (hasLocale(['es', 'en'], raw) ? raw : 'es') as Locale
  const en = locale === 'en'
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({ locale, route: 'aliados', name: en ? 'Partners' : 'Aliados', hasBreadcrumb: true }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Partners' : 'Aliados', route: 'aliados' },
        ],
        locale,
        routeUrl('aliados', locale)
      ),
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      {/* Mesa de aliados: modelos, simulador, registro y kit. */}
      <PartnersPage params={props.params} />
    </>
  )
}
