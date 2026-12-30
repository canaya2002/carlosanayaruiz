import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import { NavyPage } from '@/components/sections/navy-page'
import { BOOK } from '@/data/books'
import { NAP } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

const COPY = {
  es: {
    title: 'Prensa y conferencias',
    description:
      'Media Kit de Carlos Anaya Ruiz para prensa, podcasts, universidades y eventos: semblanza, temas de conferencia, fotografías y contacto.',
    lead: 'Material de Carlos Anaya Ruiz para medios, podcasts, universidades y organizadores de eventos. Puedes copiar la semblanza y descargar las fotografías.',
  },
  en: {
    title: 'Press and speaking',
    description:
      'Media kit for Carlos Anaya Ruiz for press, podcasts, universities, and events: bio, speaking topics, downloadable photos, and press contact.',
    lead: 'Material on Carlos Anaya Ruiz for media, podcasts, universities, and event organizers. Copy the bio and download the photos.',
  },
} as const

const TOPICS = [
  {
    es: ['Automatización empresarial con Python', 'Cómo elegir el primer proceso, medirlo antes de tocarlo y dejarlo funcionando con personas a cargo de las excepciones.'],
    en: ['Business automation with Python', 'How to choose the first process, measure it before changing it, and keep people in charge of the exceptions.'],
  },
  {
    es: ['Integraciones de ERP y tableros', 'Qué hace falta para que ventas, almacén y finanzas lean la misma cifra sin cambiar de sistema.'],
    en: ['ERP integrations and dashboards', 'What it takes for sales, warehouse, and finance to read the same figure without replacing their system.'],
  },
  {
    es: ['Portales B2B', 'Pedidos, facturas y estatus en línea: decisiones de permisos, precios por cliente y adopción.'],
    en: ['B2B portals', 'Orders, invoices, and status online: decisions on permissions, customer pricing, and adoption.'],
  },
  {
    es: ['IA privada sobre documentos internos', 'Cómo consultar contratos, manuales y políticas con fuentes citadas y control de acceso.'],
    en: ['Private AI over internal documents', 'How to query contracts, manuals, and policies with cited sources and access control.'],
  },
] as const

/* Solo fotos HQ. Las de estudio con fondo violeta quedan fuera a propósito. */
const PHOTOS = [
  { src: '/carlos-anaya-ruiz-retrato-fondo-negro-1024.webp', w: 1024, h: 1536, es: 'Retrato, fondo negro', en: 'Portrait, black background' },
  { src: '/carlos-anaya-ruiz-retrato-sin-fondo-1111.webp', w: 1111, h: 1415, es: 'Retrato, fondo transparente', en: 'Portrait, transparent background' },
  { src: '/carlos-anaya-ruiz-abrigo-sin-fondo-1120.webp', w: 1120, h: 1400, es: 'Con abrigo, fondo transparente', en: 'Overcoat, transparent background' },
  { src: '/carlos-anaya-ruiz-retrato.webp', w: 1000, h: 1663, es: 'Medio cuerpo, fondo transparente', en: 'Half length, transparent background' },
] as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const copy = COPY[locale]
  return generatePageMetadata({ locale, route: 'prensa', title: copy.title, description: copy.description })
}

export default async function PressPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale: Locale = raw
  const en = locale === 'en'
  const copy = COPY[locale]
  const mail = `mailto:${NAP.email}?subject=${encodeURIComponent(en ? 'Press or event' : 'Prensa o evento')}`

  return (
    <NavyPage
      locale={locale}
      route="prensa"
      name={copy.title}
      description={copy.description}
      title={copy.title}
      lead={copy.lead}
      actions={
        <>
          <a className="btn-primary" href={mail}>
            {en ? 'Email the press contact' : 'Escribir a prensa'}
          </a>
          <a className="nv-link" href="#fotos">
            {en ? 'See the photos' : 'Ver fotografías'}
          </a>
        </>
      }
      aside={
        <figure className="nv-portrait">
          <Image
            src="/carlos-anaya-ruiz-retrato-sin-fondo-1111.webp"
            alt={en ? 'Carlos Anaya Ruiz, director of the software consultancy' : 'Carlos Anaya Ruiz, director de la consultora de software'}
            width={1111}
            height={1415}
            sizes="(min-width: 62rem) 27rem, 90vw"
            priority
          />
        </figure>
      }
      close={
        en
          ? { title: 'Planning a talk or an interview?', body: 'Book a call with one of our Project Managers to review the date, audience, and format.' }
          : { title: '¿Preparas una conferencia o entrevista?', body: 'Agenda una llamada con uno de nuestros Project Managers para revisar fecha, audiencia y formato.' }
      }
    >
      <section className="nv-section" aria-labelledby="bio-title">
        <div className="nv-wrap nv-split">
          <h2 id="bio-title" className="nv-h2">{en ? 'Bio' : 'Semblanza'}</h2>
          <div className="nv-prose">
            <h3 className="nv-h3">{en ? 'Short version' : 'Versión corta'}</h3>
            <p>
              {en
                ? `Carlos Anaya Ruiz is the director of a software consultancy in Mexico City and the author of “${BOOK.title.en}”. Certified PMP and Scrum Master.`
                : `Carlos Anaya Ruiz es director de una consultora de software en Ciudad de México y autor de «${BOOK.title.es}». Cuenta con las certificaciones PMP y Scrum Master.`}
            </p>
            <h3 className="nv-h3">{en ? 'Long version' : 'Versión larga'}</h3>
            <p>
              {en
                ? 'Carlos Anaya Ruiz founded a software, automation, and artificial intelligence consultancy in Mexico City in May 2024, and directs it today. The team builds client portals, dashboards, system integrations, and automations for companies in Mexico and abroad.'
                : 'Carlos Anaya Ruiz fundó en mayo de 2024 una consultora de software, automatización e inteligencia artificial en Ciudad de México, que dirige actualmente. El equipo construye portales de clientes, tableros, integraciones entre sistemas y automatizaciones para empresas de México y otros países.'}
            </p>
            <p>
              {en ? 'The book ' : 'Su libro '}
              <Link href={{ pathname: '/libros/[slug]', params: { slug: BOOK.slug[locale] } }}>
                {BOOK.title[locale]}
              </Link>
              {en
                ? ' covers how to connect processes and build automations with Python. Carlos holds the PMP and Scrum Master certifications and speaks Spanish and English.'
                : ' explica cómo conectar procesos y construir automatizaciones con Python. Tiene las certificaciones PMP y Scrum Master, y participa en español e inglés.'}
            </p>
          </div>
        </div>
      </section>

      <section className="nv-section nv-tint" aria-labelledby="topics-title">
        <div className="nv-wrap nv-split">
          <div>
            <h2 id="topics-title" className="nv-h2">{en ? 'Talks and interviews' : 'Conferencias y entrevistas'}</h2>
            <p className="nv-body">
              {en
                ? 'Each topic can be adapted to a talk, a panel, a class, or a recorded conversation.'
                : 'Cada tema se adapta a conferencia, panel, clase o conversación grabada.'}
            </p>
          </div>
          <ul className="nv-rows">
            {TOPICS.map((topic) => (
              <li key={topic.es[0]}>
                <h3 className="nv-h3">{topic[locale][0]}</h3>
                <p>{topic[locale][1]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="fotos" className="nv-section" aria-labelledby="photos-title">
        <div className="nv-wrap">
          <div className="nv-head">
            <h2 id="photos-title" className="nv-h2">{en ? 'Photos' : 'Fotografías'}</h2>
            <p className="nv-body">
              {en
                ? 'For editorial use and event promotion that mention Carlos Anaya Ruiz.'
                : 'Para uso editorial y difusión de eventos donde participe Carlos Anaya Ruiz.'}
            </p>
          </div>
          <div className="nv-photos">
            {PHOTOS.map((photo, i) => (
              <figure key={photo.src}>
                <span className="nv-photo">
                  <Image
                    src={photo.src}
                    alt={`Carlos Anaya Ruiz. ${photo[locale]}`}
                    width={photo.w}
                    height={photo.h}
                    sizes={i === 0 ? '(min-width: 62rem) 34rem, 50vw' : '(min-width: 62rem) 40rem, 50vw'}
                  />
                </span>
                <figcaption>
                  {photo[locale]}
                  <span>{photo.w} × {photo.h} px, WebP</span>
                  <a className="nv-link" href={photo.src} download aria-label={`${en ? 'Download' : 'Descargar'}: ${photo[locale]}`}>
                    {en ? 'Download' : 'Descargar'}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="nv-section nv-tint" aria-labelledby="press-contact-title">
        <div className="nv-wrap nv-split">
          <h2 id="press-contact-title" className="nv-h2">{en ? 'Press contact' : 'Contacto para prensa'}</h2>
          <dl className="nv-contact">
            <dt>{en ? 'Email' : 'Correo'}</dt>
            <dd><a className="nv-link" href={mail}>{NAP.email}</a></dd>
            <dt>{en ? 'Call' : 'Llamada'}</dt>
            <dd>
              <AgendaCta className="nv-link" location="prensa-contacto">
                {en ? 'Book 15 minutes with one of our Project Managers' : 'Agenda 15 minutos con uno de nuestros Project Managers'}
              </AgendaCta>
            </dd>
            <dt>{en ? 'Please include' : 'Qué incluir en tu mensaje'}</dt>
            <dd>{en ? 'Outlet or event, date, topic, language, and deadline.' : 'Medio o evento, fecha, tema, idioma y fecha límite.'}</dd>
          </dl>
        </div>
      </section>
    </NavyPage>
  )
}
