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
          ? 'Carlos Anaya Ruiz — freelance software developer in Mexico City'
          : 'Carlos Anaya Ruiz — desarrollador de software freelance en Ciudad de México',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'About' : 'Sobre mí',
    // Not the page h1 (which is the name): the card has to say why the
    // profile is worth opening.
    title: en
      ? 'The first version, at no cost and with no commitment'
      : 'La primera versión, sin costo y sin compromiso',
    subtitle: en
      ? 'Engineering graduate of Tecnológico de Monterrey. Ex Amazon SDE II, Wan Hai Lines, and a US immigration law firm.'
      : 'Egresado de Ingeniería del Tecnológico de Monterrey. Ex Amazon SDE II, Wan Hai Lines y un despacho de inmigración en EE. UU.',
    facts: en
      ? ['Tecnológico de Monterrey', 'Ex Amazon SDE II', 'TOEFL iBT 92']
      : ['Tec de Monterrey', 'Ex Amazon SDE II', 'TOEFL iBT 92'],
  })
}
