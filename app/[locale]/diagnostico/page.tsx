import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { B2BDiagnostic } from '@/components/sections/b2b-diagnostic'
import { DevShowcase } from '@/components/sections/dev-showcase'
import { PreFooterCta } from '@/components/sections/pre-footer-cta'
import { routeUrl } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/schema'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'diagnostico',
    title: en ? 'B2B automation diagnostic' : 'Diagnóstico de automatización B2B',
    description: en
      ? 'Four questions about your business, your system, and your bottleneck. Get a suggested first version and talk it through on WhatsApp or in 15 minutes.'
      : 'Cuatro preguntas sobre tu giro, tu sistema y tu cuello de botella. Recibe una primera versión sugerida y revísala por WhatsApp o en 15 minutos.',
  })
}

const VERTICALS = [
  { href: '/distribuidores', es: 'Distribuidoras', en: 'Distributors' },
  { href: '/manufactura', es: 'Manufactura', en: 'Manufacturing' },
  { href: '/despachos-contables', es: 'Despachos contables y fiscales', en: 'Accounting and tax firms' },
] as const

export default async function DiagnosticPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  const name = en ? 'B2B automation diagnostic' : 'Diagnóstico de automatización B2B'
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({ locale, route: 'diagnostico', name, hasBreadcrumb: true }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'Diagnostic' : 'Diagnóstico', route: 'diagnostico' },
        ],
        locale,
        routeUrl('diagnostico', locale)
      ),
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <div className="grid" style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}>
        <Rail />
        <div className="min-w-0">
          <section className="hero-in px-(--gutter) pb-20 pt-16 sm:px-10">
            <div className="dx-hero">
              <div className="min-w-0">
                <h1 className="max-w-[14ch] text-hero text-ink">
                  {en ? 'What should you fix first?' : '¿Qué conviene arreglar primero?'}
                </h1>
                <p className="mt-8 max-w-[46ch] text-lead text-ink-muted">
                  {en
                    ? 'Answer four questions about how your company works. You get a suggested first version and a message ready to send.'
                    : 'Responde cuatro preguntas sobre cómo trabaja tu empresa. Recibes una primera versión sugerida y un mensaje listo para mandar.'}
                </p>
              </div>
              <B2BDiagnostic locale={locale} placement="diagnostico" as="h2" />
            </div>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-20 pt-14 sm:px-10">
            <h2 className="max-w-[20ch] text-d1 text-ink">
              {en ? 'By type of company' : 'Por tipo de empresa'}
            </h2>
            <ul className="mt-10 max-w-3xl">
              {VERTICALS.map((item) => (
                <li key={item.href} className="band">
                  <Link className="link-stylus" href={item.href}>
                    {en ? item.en : item.es} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <h2 className="max-w-[22ch] text-d1 text-ink">
              {en ? 'For your technical team' : 'Para tu equipo técnico'}
            </h2>
            <p className="mt-6 max-w-[54ch] text-lead text-ink-muted">
              {en
                ? 'Before the call, whoever reviews the technical side can look at public code and the course syllabus.'
                : 'Antes de la llamada, quien revise la parte técnica puede ver código público y el temario del curso.'}
            </p>
            <div className="mt-10">
              <DevShowcase en={en} from="diagnostico" hide="diagnostico" />
            </div>
          </section>
        </div>
      </div>
      <PreFooterCta />
    </>
  )
}
