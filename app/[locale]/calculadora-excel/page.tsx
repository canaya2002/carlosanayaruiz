import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { ExcelCalculator } from '@/components/sections/excel-calculator'
import { NavyPage } from '@/components/sections/navy-page'
import { WORK_WEEKS } from '@/lib/excel-cost'
import { routeUrl } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

const COPY = {
  es: {
    name: 'Calculadora de Excel manual',
    seoTitle: 'Calculadora: costo de Excel manual',
    title: '¿Cuánto te cuesta operar en Excel manual?',
    description:
      'Calculadora gratuita: estima las horas y el dinero que tu empresa dedica a consolidar archivos y armar reportes a mano, al mes y al año.',
    lead: 'Mueve los tres datos y ve cuántas horas y cuánto dinero se van en consolidar archivos y armar reportes a mano. Gratis y sin registro.',
    howTitle: 'Cómo se calcula',
    how: [
      ['Horas al año', `Personas por horas semanales por ${WORK_WEEKS} semanas laborables.`],
      ['Costo al año', 'Horas al año por el costo promedio por hora. Usa el costo con prestaciones para acercarte más a la realidad.'],
      ['Costo al mes', 'El costo anual dividido entre doce.'],
      ['Tus datos', 'La operación ocurre en tu navegador. Las cifras que escribes no se guardan ni se envían.'],
      ['Límite de la estimación', 'El resultado es el costo actual del trabajo manual. El ahorro posible depende de qué parte se pueda automatizar, y eso se mide con tu proceso.'],
    ],
    close: { title: 'Lleva la cifra a una conversación concreta', body: 'Uno de nuestros Project Managers revisa contigo qué parte de ese trabajo se puede automatizar y por dónde conviene empezar.' },
  },
  en: {
    name: 'Manual Excel cost calculator',
    seoTitle: 'Manual Excel cost calculator',
    title: 'What does manual Excel work cost you?',
    description:
      'Free calculator: estimate the hours and money your company spends consolidating files and building reports by hand, per month and per year.',
    lead: 'Adjust three figures to see how many hours and how much money go into consolidating files and building reports by hand. Free, with no sign-up.',
    howTitle: 'How it is calculated',
    how: [
      ['Hours per year', `People times weekly hours times ${WORK_WEEKS} working weeks.`],
      ['Cost per year', 'Hours per year times the average cost per hour. Use the cost including benefits for a closer figure.'],
      ['Cost per month', 'The yearly cost divided by twelve.'],
      ['Your data', 'The math runs in your browser. The figures you enter are neither stored nor sent.'],
      ['Limits of the estimate', 'The result is the current cost of the manual work. Possible savings depend on how much can be automated, which is measured on your own process.'],
    ],
    close: { title: 'Turn the figure into a concrete conversation', body: 'One of our Project Managers will review with you which part of that work can be automated and where to start.' },
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const copy = COPY[locale]
  return generatePageMetadata({ locale, route: 'calculadoraExcel', title: copy.seoTitle, description: copy.description })
}

export default async function ExcelCalculatorPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale: Locale = raw
  const en = locale === 'en'
  const copy = COPY[locale]
  const pageUrl = routeUrl('calculadoraExcel', locale)

  return (
    <NavyPage
      locale={locale}
      route="calculadoraExcel"
      name={copy.name}
      description={copy.description}
      title={copy.title}
      lead={copy.lead}
      asideClass="nv-hero-tool"
      nodes={[
        {
          '@type': 'WebApplication',
          '@id': `${pageUrl}#app`,
          name: copy.name,
          description: copy.description,
          url: pageUrl,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          inLanguage: en ? 'en' : 'es-MX',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: en ? 'USD' : 'MXN' },
        },
      ]}
      aside={<ExcelCalculator en={en} />}
      close={copy.close}
    >
      <section className="nv-section" aria-labelledby="how-title">
        <div className="nv-wrap nv-split">
          <h2 id="how-title" className="nv-h2">{copy.howTitle}</h2>
          <dl className="nv-options nv-how">
            {copy.how.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </NavyPage>
  )
}
