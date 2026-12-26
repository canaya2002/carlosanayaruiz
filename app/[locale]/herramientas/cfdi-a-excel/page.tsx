import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import NextLink from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { CfdiTool } from '@/components/cfdi/cfdi-tool'
import { AgendaCta } from '@/components/agenda-cta'
import { CFDI_FAQS } from '@/lib/cfdi/copy'
import { generatePageMetadata } from '@/lib/seo'
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
} from '@/lib/schema'
import { SITE_CONFIG, routeUrl } from '@/lib/constants'
import type { Locale } from '@/data/types'
import './cfdi.css'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'cfdiExcel',
    title: en ? 'CFDI XML to Excel, in the browser' : 'CFDI XML a Excel, en el navegador',
    description: en
      ? 'Read CFDI 4.0 and 3.3 XML locally, check batch consistency, and export CSV or Excel. Files never leave your browser. No SAT lookup.'
      : 'Lee XML de CFDI 4.0 y 3.3 en local, revisa consistencia del lote y exporta CSV o Excel. Los archivos no salen del navegador. Sin consulta al SAT.',
  })
}

export default async function CfdiExcelPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale = raw as Locale
  const en = locale === 'en'
  const pageUrl = routeUrl('cfdiExcel', locale)
  const faqs = CFDI_FAQS[en ? 'en' : 'es']

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({
        locale,
        route: 'cfdiExcel',
        name: en ? 'CFDI XML to Excel' : 'CFDI XML a Excel',
        description: en
          ? 'Browser-only CFDI 4.0 and 3.3 reader, consistency checker and Excel exporter.'
          : 'Lector de CFDI 4.0 y 3.3, revisor de consistencia y exportador a Excel, solo en el navegador.',
        hasBreadcrumb: true,
        mainEntityId: `${pageUrl}#app`,
      }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name: en ? 'CFDI to Excel' : 'CFDI a Excel', route: 'cfdiExcel' },
        ],
        locale,
        pageUrl
      ),
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#app`,
        name: en ? 'CFDI XML to Excel' : 'CFDI XML a Excel',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript and a modern browser with DOMParser',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'MXN',
        },
        url: pageUrl,
        inLanguage: en ? 'en-US' : 'es-MX',
        author: { '@id': `${SITE_CONFIG.url}/#person` },
        publisher: { '@id': `${SITE_CONFIG.url}/#business` },
        creator: { '@id': `${SITE_CONFIG.url}/#person` },
        featureList: en
          ? [
              'CFDI 4.0 and 3.3 XML parsing in the browser',
              'Batch duplicate UUID and arithmetic checks',
              'CSV and Excel export',
            ]
          : [
              'Lectura de XML CFDI 4.0 y 3.3 en el navegador',
              'Revisión de UUID duplicados y aritmética del lote',
              'Exportación a CSV y Excel',
            ],
      },
      generateFAQSchema(faqs, { locale, pageUrl }),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />

      <div
        className="grid"
        style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}
      >
        <Rail />
        <div className="min-w-0">
          <section className="hero-in relative px-(--gutter) pt-16 pb-16 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">{en ? 'Free tool' : 'Herramienta libre'}</p>
                <h1 className="mt-6 max-w-[16ch] text-hero text-ink">
                  {en ? 'CFDI XML to Excel' : 'CFDI XML a Excel'}
                </h1>
                <p className="mt-10 max-w-[46ch] font-human text-lead text-ink-muted">
                  {en
                    ? 'Open a batch of CFDI 4.0 or 3.3 files, read the fields, and take the sheet with you. The invoices never leave this browser.'
                    : 'Abre un lote de CFDI 4.0 o 3.3, lee los campos y llévate la hoja. Las facturas no salen de este navegador.'}
                </p>
                <CfdiTool en={en} />
              </div>

              <aside className="margin margin-sticky">
                <div className="margin-row">
                  <span className="margin-key">{en ? 'Where it runs' : 'Dónde corre'}</span>
                  <span className="margin-prose">
                    {en
                      ? 'In your browser. Zero uploads, zero signup, zero SAT calls.'
                      : 'En tu navegador. Cero subidas, cero registro, cero consultas al SAT.'}
                  </span>
                </div>
                <div className="margin-row">
                  <span className="margin-key">{en ? 'Reads' : 'Lee'}</span>
                  <span className="margin-prose">CFDI 4.0 · CFDI 3.3</span>
                </div>
                <div className="margin-row">
                  <span className="margin-key">{en ? 'Checks' : 'Revisa'}</span>
                  <span className="margin-prose">
                    {en
                      ? 'Duplicate UUIDs, arithmetic within 0.02, missing stamp, mixed currencies, malformed XML.'
                      : 'UUID duplicados, aritmética con tolerancia 0.02, sin timbrar, monedas mezcladas, XML mal formado.'}
                  </span>
                </div>
                <div className="margin-row">
                  <span className="margin-key">{en ? 'Does not' : 'No hace'}</span>
                  <span className="margin-prose">
                    {en
                      ? 'It does not validate live SAT status, cancellations, or the 69-B list.'
                      : 'No valida el estado vivo ante el SAT, ni cancelaciones, ni la lista 69-B.'}
                  </span>
                </div>
              </aside>
            </div>
          </section>

          <section className="border-t border-hairline px-(--gutter) py-16 sm:px-10">
            <p className="stamp">{en ? 'Questions' : 'Preguntas'}</p>
            <h2 className="mt-5 max-w-[18ch] text-d1 text-ink">
              {en ? 'What this reader does' : 'Qué hace este lector'}
            </h2>
            <div className="cfdi-faq mt-10">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-28 pt-16 sm:px-10">
            <p className="stamp">{en ? 'If the batch is the job' : 'Si el lote es el trabajo'}</p>
            <h2 className="mt-5 max-w-[22ch] text-d1 text-ink">
              {en
                ? 'When Excel is no longer the system'
                : 'Cuando Excel ya no es el sistema'}
            </h2>
            <p className="mt-6 max-w-[58ch] text-lead text-ink-muted">
              {en
                ? 'If you need CFDI intake into an ERP, CONTPAQi or Odoo, or a custom reader for the firm, book a diagnostic with one of our Project Managers. We build the first version on your real process at no cost, in 5 business days.'
                : 'Si necesitas meter CFDI a un ERP, CONTPAQi u Odoo, o un lector a la medida del despacho, agenda un diagnóstico con uno de nuestros Project Managers. Sobre tu proceso real armamos la primera versión sin costo en 5 días hábiles.'}
            </p>
            <p className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <AgendaCta className="btn-primary" location="cfdi-tool">
                {en ? 'Book the diagnostic' : 'Agenda el diagnóstico'}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </AgendaCta>
              <Link className="link-stylus" href="/precios">
                {en ? 'Published pricing →' : 'Precios publicados →'}
              </Link>
            </p>
            <p className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
              <Link className="link-stylus" href="/soluciones/automatizacion-despachos-contables">
                {en ? 'Accounting firm automation' : 'Automatización para despachos contables'}
              </Link>
              {en ? (
                <NextLink className="link-stylus" href="/es/blog/integrar-contpaqi-tienda-en-linea-crm">
                  Integrate CONTPAQi with your store or CRM
                </NextLink>
              ) : (
                <Link
                  className="link-stylus"
                  href={{
                    pathname: '/blog/[slug]',
                    params: { slug: 'integrar-contpaqi-tienda-en-linea-crm' },
                  }}
                >
                  Integrar CONTPAQi con tu tienda o CRM
                </Link>
              )}
              <NextLink className="link-stylus" href="/es/desarrollo-de-software-cdmx">
                {en ? 'Custom software in Mexico City' : 'Desarrollo de software en CDMX'}
              </NextLink>
              {en ? (
                <NextLink className="link-stylus" href="/es/blog/automatizar-facturacion-cfdi-4-0">
                  Automate CFDI 4.0 invoicing
                </NextLink>
              ) : (
                <Link
                  className="link-stylus"
                  href={{
                    pathname: '/blog/[slug]',
                    params: { slug: 'automatizar-facturacion-cfdi-4-0' },
                  }}
                >
                  Automatizar la facturación CFDI 4.0
                </Link>
              )}
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
