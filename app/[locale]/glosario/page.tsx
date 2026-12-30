import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { NavyPage } from '@/components/sections/navy-page'
import { GLOSSARY } from '@/data/glossary'
import { routeUrl } from '@/lib/constants'
import { generateFAQSchema } from '@/lib/schema'
import { generatePageMetadata } from '@/lib/seo'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

const COPY = {
  es: {
    name: 'Glosario',
    title: 'Glosario técnico para dirección',
    description:
      'Qué significan API, RAG, ERP, webhook, dashboard, ETL, FastAPI, CRM, CFDI y nearshore CST, explicado en español de México con ejemplos de empresa.',
    lead: 'Diez términos que aparecen en cotizaciones y juntas de sistemas, con una definición breve y un ejemplo de operación.',
    example: 'Ejemplo:',
    index: 'Términos',
    close: { title: '¿Te cotizaron algo que no quedó claro?', body: 'Tráelo a una llamada de 15 minutos. Uno de nuestros Project Managers te explica los términos y qué preguntas hacer.' },
  },
  en: {
    name: 'Glossary',
    title: 'A technical glossary for executives',
    description:
      'What API, RAG, ERP, webhook, dashboard, ETL, FastAPI, CRM, CFDI, and nearshore CST mean, in plain language and with everyday business examples.',
    lead: 'Ten terms that show up in quotes and systems meetings, each with a short definition and an example from daily operations.',
    example: 'Example:',
    index: 'Terms',
    close: { title: 'Did a quote leave you with questions?', body: 'Bring it to a 15-minute call. One of our Project Managers will explain the terms and what to ask.' },
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const copy = COPY[locale]
  return generatePageMetadata({ locale, route: 'glosario', title: copy.title, description: copy.description })
}

export default async function GlossaryPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale: Locale = raw
  const copy = COPY[locale]
  const pageUrl = routeUrl('glosario', locale)
  const setId = `${pageUrl}#terms`

  return (
    <NavyPage
      locale={locale}
      route="glosario"
      name={copy.name}
      description={copy.description}
      title={copy.title}
      lead={copy.lead}
      nodes={[
        {
          '@type': 'DefinedTermSet',
          '@id': setId,
          name: copy.title,
          url: pageUrl,
          inLanguage: locale === 'en' ? 'en' : 'es-MX',
          hasDefinedTerm: GLOSSARY.map((item) => ({
            '@type': 'DefinedTerm',
            '@id': `${pageUrl}#${item.id}`,
            name: item.term,
            description: item.definition[locale],
            url: `${pageUrl}#${item.id}`,
            inDefinedTermSet: { '@id': setId },
          })),
        },
        generateFAQSchema(
          GLOSSARY.map((item) => ({ question: item.question[locale], answer: item.definition[locale] })),
          { locale, pageUrl }
        ),
      ]}
      aside={
        <nav aria-label={copy.index}>
          <ul className="nv-index">
            {GLOSSARY.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.term}</a>
              </li>
            ))}
          </ul>
        </nav>
      }
      close={copy.close}
    >
      <section className="nv-section" aria-label={copy.index}>
        <div className="nv-wrap">
          {GLOSSARY.map((item) => (
            <article key={item.id} id={item.id} className="nv-term">
              <h2 className="nv-h2">{item.question[locale]}</h2>
              <div className="nv-prose">
                <p>{item.definition[locale]}</p>
                <p>
                  <strong>{copy.example}</strong> {item.example[locale]}
                </p>
                <p>
                  <Link prefetch={false} href={item.link.href}>
                    {item.link.label[locale]}
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </NavyPage>
  )
}
