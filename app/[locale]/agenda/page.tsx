import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { SOCIAL_LINKS, routeUrl } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/schema'
import type { Locale } from '@/data/types'
import { HeroVisual } from '@/components/visuals/scenes'
import { CalBooking } from '@/components/analytics/cal-booking'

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
      ? 'A 15-minute call with Carlos Anaya Ruiz. Bring the portal, the tool, or the process. The first version stays free and without commitment.'
      : 'Una llamada de 15 minutos con Carlos Anaya Ruiz. Trae el portal, la herramienta o el proceso. La primera versión sigue sin costo y sin compromiso.',
  })
}

export default async function AgendaPage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  // Cal.com ignores `locale` on the default English path. The Spanish
  // booker is the /es/ prefix. `locale=` stays so the page still asks
  // for a language in the query. `timeFormat=24` is read when Cal supports it.
  const src = en
    ? `${SOCIAL_LINKS.calendar}?embed=true&theme=light&locale=en`
    : `https://cal.com/es/carlos-r-kmbjhd/reunion-con-carlos?embed=true&theme=light&locale=es&timeFormat=24`
  const points = en
    ? [
        'What you want built, in one sentence.',
        'What the first version includes, and what it does not.',
        'Whether it is worth continuing, with a closed scope.',
      ]
    : [
        'Qué quieres construir, en una frase.',
        'Qué entra en la primera versión y qué no.',
        'Si vale la pena seguir, con un alcance cerrado.',
      ]

  const pageUrl = routeUrl('agenda', locale)
  const agendaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({ locale, route: 'agenda', name: en ? 'Book a call' : 'Agenda una llamada', hasBreadcrumb: true }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Book 15 minutes' : 'Agenda 15 minutos', route: 'agenda' },
        ],
        locale,
        pageUrl
      ),
    ],
  }

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agendaGraph) }} />
    <section className="agenda-wrap">
      <div className="agenda-page hero-in hero-split">
        <div className="agenda-copy">
          <p className="stamp">{en ? '15 minutes' : '15 minutos'}</p>
          <h1>{en ? 'Book a call' : 'Agenda una llamada'}</h1>
          <p>
            {en
              ? 'No cost and no commitment. If the first version is useful, we continue in writing.'
              : 'Sin costo y sin compromiso. Si la primera versión sirve, seguimos por escrito.'}
          </p>
          <ol>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
          <a className="agenda-fallback" href={src.replace(/[?].*/, '')}>
            {en ? 'Open the calendar in a new page' : 'Abrir el calendario en otra página'}
          </a>
        </div>
        <HeroVisual kind="calendar" en={en} />
        <CalBooking />
        <iframe
          className="agenda-frame"
          src={src}
          title={en ? 'Calendar' : 'Calendario'}
        />
      </div>
    </section>
    </>
  )
}
