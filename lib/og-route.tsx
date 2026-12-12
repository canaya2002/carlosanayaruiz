import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import type { Locale } from '@/data/types'

type Card = {
  eyebrow: string
  title: string
  subtitle: string
  alt: string
  facts?: string[]
}

type Params = { params: Promise<{ locale: string }> }

/** Misma tarjeta que el resto del sitio, con alt por idioma. */
export function ogHandlers(copy: { es: Card; en: Card }) {
  async function generateImageMetadata({ params }: Params) {
    const { locale } = await params
    const row = locale === 'en' ? copy.en : copy.es
    return [
      {
        id: 'card',
        size: OG_SIZE,
        contentType: OG_CONTENT_TYPE,
        alt: row.alt,
      },
    ]
  }

  async function Image({ params }: Params) {
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) notFound()
    const row = locale === 'en' ? copy.en : copy.es
    return renderOgCard({
      locale: locale as Locale,
      eyebrow: row.eyebrow,
      title: row.title,
      subtitle: row.subtitle,
      facts: row.facts,
    })
  }

  return { generateImageMetadata, Image }
}
