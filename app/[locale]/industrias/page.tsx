import { IndustriesPage, industriesMetadata } from '@/components/sections/catalog-pages'

import { hasLocale } from 'next-intl'
import type { Locale } from '@/data/types'
import { routeUrl } from '@/lib/constants'
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/schema'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return industriesMetadata(props.params)
}

export default async function Page(props: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await props.params
  const locale = (hasLocale(['es', 'en'], raw) ? raw : 'es') as Locale
  const en = locale === 'en'
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({ locale, route: 'industrias', name: en ? 'Industries' : 'Industrias', hasBreadcrumb: true }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Industries' : 'Industrias', route: 'industrias' },
        ],
        locale,
        routeUrl('industrias', locale)
      ),
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <IndustriesPage params={props.params} />
    </>
  )
}
