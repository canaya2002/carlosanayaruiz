import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { Locale } from '@/data/types'

type Params = { params: Promise<{ locale: string }> }

/**
 * `alt` is declared here rather than as a static `export const alt`, because a
 * static export cannot see `params` — which meant every English page shipped
 * the Spanish alt text for its social card.
 */
export async function generateImageMetadata({ params }: Params) {
  const { locale } = await params
  return [
    {
      id: 'card',
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt:
        locale === 'en'
          ? 'Carlos Anaya Ruiz’s services — portals, dashboards and automations'
          : 'Servicios de Carlos Anaya Ruiz — portales, tableros y automatizaciones',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'Services' : 'Servicios',
    title: en
      ? 'Portals, dashboards and automations'
      : 'Portales, tableros y automatizaciones',
    subtitle: en
      ? 'For businesses in any country. The first version is free.'
      : 'Para empresas de cualquier país. La primera versión, sin costo.',
    facts: en
      ? ['Portals', 'Dashboards', 'Automations']
      : ['Portales', 'Tableros', 'Automatizaciones'],
  })
}
