import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { Locale } from '@/data/types'
import { bookAvailability } from '@/data/books'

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
          ? 'Automate Your Business with Python and AI, a book by Carlos Anaya Ruiz'
          : 'Automatiza tu empresa con Python e IA, libro de Carlos Anaya Ruiz',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'

  return renderOgCard({
    locale: locale as Locale,
    eyebrow: en ? `Book · ${bookAvailability(true)}` : `Libro · ${bookAvailability(false)}`,
    title: en ? 'Automate Your Business with Python and AI' : 'Automatiza tu empresa con Python e IA',
    subtitle: en ? 'Practical engineering to connect processes and reduce operating costs.' : 'Ingeniería práctica para conectar procesos y reducir costos operativos.',
    facts: en ? ['eBook', 'Paperback', 'Audiobook'] : ['eBook', 'Tapa blanda', 'Audiolibro'],
  })
}
