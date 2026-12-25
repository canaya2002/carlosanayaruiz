import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { routeUrl } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateBreadcrumbSchema, generateWebPageSchema, generateFAQSchema } from '@/lib/schema'
import { getAgendaFaqs } from '@/components/agenda/agenda-faq-data'
import type { Locale } from '@/data/types'
import { AgendaStudio } from '@/components/agenda/agenda-studio'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'agenda',
    title: en ? 'Book 15 minutes' : 'Agenda 15 minutos',
    description: en
      ? 'A 15-minute call with one of our Senior Project Managers. Bring the portal, the tool, or the process. The first version stays free and without commitment.'
      : 'Una llamada de 15 minutos con uno de nuestros Project Managers. Trae el portal, la herramienta o el proceso. La primera versión sigue sin costo y sin compromiso.',
  })
}

export default async function AgendaPage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const en = locale === 'en'
  const pageUrl = routeUrl('agenda', locale)
  const faqs = getAgendaFaqs(en)

  const agendaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({
        locale,
        route: 'agenda',
        name: en ? 'Book a call' : 'Agenda una llamada',
        hasBreadcrumb: true,
      }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Book 15 minutes' : 'Agenda 15 minutos', route: 'agenda' },
        ],
        locale,
        pageUrl
      ),
      generateFAQSchema(faqs, { locale: locale as Locale, pageUrl }),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agendaGraph) }}
      />
      <AgendaStudio locale={locale as Locale} />
    </>
  )
}
