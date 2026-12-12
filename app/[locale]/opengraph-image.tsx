import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { Locale } from '@/data/types'

type Params = { params: Promise<{ locale: string }> }

/**
 * `alt` lives here rather than in a static `export const alt`, because a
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
          ? 'Carlos Anaya Ruiz — portals and automations for businesses in Mexico'
          : 'Carlos Anaya Ruiz — portales y automatizaciones para empresas en México',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'Mexico' : 'México',
    title: en
      ? 'Portals and automations for businesses in Mexico'
      : 'Portales y automatizaciones para empresas en México',
    subtitle: en
      ? 'Software developer. PMP and Scrum Master. The first version is free.'
      : 'Desarrollador de software. PMP y Scrum Master. La primera versión, sin costo.',
    facts: en
      ? ['Mexico City', 'First version free', 'PMP · Scrum Master']
      : ['CDMX', 'Primera versión sin costo', 'PMP · Scrum Master'],
  })
}
