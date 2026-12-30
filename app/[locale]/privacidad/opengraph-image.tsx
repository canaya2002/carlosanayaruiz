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
          ? 'Privacy notice — Carlos Anaya Ruiz'
          : 'Aviso de privacidad — Carlos Anaya Ruiz',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'Privacy notice · LFPDPPP' : 'Aviso de privacidad · LFPDPPP',
    // The genuine differentiator, not the page h1 restated.
    title: en
      ? 'Your data, its uses, and your choices.'
      : 'Tus datos, sus usos y tus decisiones.',
    subtitle: en
      ? 'The site uses Google Analytics, Meta and TikTok for measurement and advertising. Learn how we process your data and how to exercise your ARCO rights.'
      : 'El sitio usa Google Analytics, Meta y TikTok para medición y publicidad. Consulta cómo tratamos tus datos y cómo ejercer tus derechos ARCO.',
    facts: en
      ? ['ARCO rights', 'Cookies and advertising', 'Opt-out options']
      : ['Derechos ARCO', 'Cookies y publicidad', 'Opciones para desactivarlas'],
  })
}
