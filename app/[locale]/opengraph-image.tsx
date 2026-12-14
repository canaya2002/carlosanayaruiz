import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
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
          ? 'Carlos Anaya Ruiz — portals and automations for businesses'
          : 'Carlos Anaya Ruiz — portales y automatizaciones para empresas',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  const portrait = await readFile(
    path.join(process.cwd(), 'assets/portraits/carlos-anaya-ruiz-retrato-fondo-negro.jpg')
  )
  return renderOgCard({
    locale: locale as Locale,
    portraitSrc: `data:image/jpeg;base64,${portrait.toString('base64')}`,
    eyebrow: en ? 'Remote · Any country' : 'Remoto · Cualquier país',
    title: en
      ? 'Portals, dashboards and automations for businesses'
      : 'Portales, tableros y automatizaciones para empresas',
    subtitle: en
      ? 'Software consultancy. Carlos leads every project. First version free in 5 business days.'
      : 'Consultora de software. Carlos dirige cada proyecto. Primera versión sin costo en 5 días hábiles.',
    facts: en
      ? ['CDMX · Remote', 'First version free', 'PMP · Scrum Master']
      : ['CDMX · En línea', 'Primera versión sin costo', 'PMP · Scrum Master'],
  })
}
