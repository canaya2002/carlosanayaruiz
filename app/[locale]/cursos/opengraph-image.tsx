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
          ? 'Python and automation courses, coming soon'
          : 'Cursos de Python y automatización, próximamente',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'

  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? 'Courses · Coming soon' : 'Cursos · Próximamente',
    title: en ? 'Python and automation in production' : 'Python y automatización en producción',
    subtitle: en ? 'Practical training in Python, integrations and applied AI.' : 'Formación práctica en Python, integraciones e IA aplicada.',
    facts: en ? ['In preparation', 'Practical', 'Email notice'] : ['En preparación', 'Práctico', 'Aviso por correo'],
  })
}
