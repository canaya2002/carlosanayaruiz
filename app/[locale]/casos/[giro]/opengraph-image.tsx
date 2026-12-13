import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { sectorBySlug } from '@/data/case-register'
import type { Locale } from '@/data/types'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; giro: string }>
}) {
  const { locale, giro } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const lc = locale as Locale
  const group = sectorBySlug(giro, lc)
  if (!group) notFound()
  const en = lc === 'en'
  return renderOgCard({
    locale: lc,
    eyebrow: en ? 'Cases · Remote' : 'Casos · Remoto',
    title: en ? group.h1.en : group.h1.es,
    subtitle: en ? 'No client names. Estimated outcome.' : 'Sin nombres de cliente. Resultado estimado.',
    facts: [String(group.projects.length), en ? 'projects' : 'proyectos', en ? 'Any country' : 'Cualquier país'],
  })
}
