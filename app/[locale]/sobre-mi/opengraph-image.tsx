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
          ? 'Carlos Anaya Ruiz — founder of the software consultancy, Mexico City'
          : 'Carlos Anaya Ruiz — fundador de la consultora de software, Ciudad de México',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'The founder' : 'El fundador',
    // Not the page h1 (which is the name): the card has to say why the
    // profile is worth opening.
    title: en
      ? 'Carlos personally leads every project'
      : 'Cada proyecto lo dirige Carlos personalmente',
    subtitle: en
      ? 'Tecnológico de Monterrey engineering graduate. Former SDE II at a multinational tech company; IT at a shipping line and a US law firm.'
      : 'Egresado de Ingeniería del Tec de Monterrey. Ex SDE II en una tecnológica multinacional; TI en una naviera y un despacho en EE. UU.',
    facts: en
      ? ['Tecnológico de Monterrey', 'PMP · Scrum Master', 'TOEFL iBT 92']
      : ['Tec de Monterrey', 'PMP · Scrum Master', 'TOEFL iBT 92'],
  })
}
