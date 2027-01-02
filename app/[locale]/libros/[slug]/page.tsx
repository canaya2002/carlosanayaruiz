import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound, permanentRedirect } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { BookShowcase } from '@/components/editorial/book-showcase'
import { AudioSample } from '@/components/editorial/audio-sample'
import { BookAuthor } from '@/components/editorial/book-author'
import { BookQuotes } from '@/components/editorial/book-quotes'
import { StudioAir } from '@/components/editorial/studio-air'
import { Syllabus } from '@/components/editorial/syllabus'
import {
  BOOK,
  BOOK_REPO,
  bookAvailability,
  bookSlug,
  getBookFaq,
  getFormats,
  getParts,
  getQuotes,
  isBookSlug,
  storeLinks,
} from '@/data/books'
import { AgendaCta } from '@/components/agenda-cta'
import { bookSerif } from '@/lib/fonts-book'
import { ROUTES, SITE_CONFIG } from '@/lib/constants'
import { mailtoUrl, whatsappUrl } from '@/lib/channels'
import { generateBookDetailGraph } from '@/lib/schema'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale, slug: bookSlug(locale) }))
}

const url = (locale: Locale) =>
  `${SITE_CONFIG.url}/${locale}${ROUTES.libros[locale]}/${bookSlug(locale)}`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params
  if (!hasLocale(routing.locales, raw) || !isBookSlug(slug)) notFound()
  const locale = raw as Locale
  const en = locale === 'en'
  const title = en
    ? 'Automate Your Business with Python and AI: the book'
    : 'Automatiza tu empresa con Python e IA: el libro'
  const description = en
    ? `Book by Carlos Anaya Ruiz on automating business processes with Python and applied AI. ${bookAvailability(true)}. Contents, formats and prices.`
    : `Libro de Carlos Anaya Ruiz para automatizar procesos con Python e IA aplicada. ${bookAvailability(false)}. Temario, formatos y precios.`

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url(locale),
      languages: { 'es-MX': url('es'), en: url('en'), 'x-default': url('es') },
    },
    openGraph: {
      type: 'book',
      url: url(locale),
      title,
      description,
      siteName: SITE_CONFIG.name,
      locale: en ? 'en_US' : 'es_MX',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function BookPage({ params }: Props) {
  const { locale: raw, slug } = await params
  if (!hasLocale(routing.locales, raw) || !isBookSlug(slug)) notFound()
  const locale = raw as Locale
  setRequestLocale(locale)
  // El slug del otro idioma manda al suyo, en vez de duplicar la página.
  if (slug !== bookSlug(locale)) {
    permanentRedirect(`/${locale}${ROUTES.libros[locale]}/${bookSlug(locale)}`)
  }

  const en = locale === 'en'
  const faq = getBookFaq(locale)
  const [lead, voice] = BOOK.titleParts[locale]
  const message = en
    ? `Hi Carlos, I want to be notified about the book "${BOOK.title.en}".`
    : `Hola Carlos, quiero que me avises del libro «${BOOK.title.es}».`

  const meta: [string, string][] = en
    ? [
        ['Spanish edition', bookAvailability(true)],
        ['Length', `${BOOK.pages} pages`],
        ['Contents', `${BOOK.chapters} chapters`],
        ['Paperback ISBN', BOOK.isbnPaperback],
      ]
    : [
        ['Publicación', bookAvailability(false)],
        ['Extensión', `${BOOK.pages} páginas`],
        ['Contenido', `${BOOK.chapters} capítulos`],
        ['ISBN tapa blanda', BOOK.isbnPaperback],
      ]
  const onSale =
    storeLinks('ebook').length > 0 ||
    storeLinks('paperback').length > 0 ||
    storeLinks('audiobook').length > 0

  return (
    <div className={`bk-page bk-mono ${bookSerif.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBookDetailGraph(locale, faq)),
        }}
      />

      <section className="bk-night bk-studio" data-book-stage aria-labelledby="libro">
        <StudioAir />
        <div className="bk-wrap">
          <BookShowcase
            en={en}
            covers={BOOK.covers[locale]}
            alts={{
              ebook: en
                ? `Cover of ${BOOK.title.en}: an interlocking stone form on black`
                : `Portada de ${BOOK.title.es}: una figura de piedra entrelazada sobre negro`,
              audiobook: en
                ? `Audiobook cover of ${BOOK.title.en}`
                : `Portada del audiolibro ${BOOK.title.es}`,
            }}
            spine={BOOK.spine[locale]}
            coverNote={en ? 'English edition cover. That edition is in preparation.' : undefined}
            formats={getFormats(locale)}
            links={{
              ebook: storeLinks('ebook'),
              paperback: storeLinks('paperback'),
              audiobook: storeLinks('audiobook'),
            }}
            notice={{
              origin: `/${locale}${ROUTES.libros[locale]}/${slug}`,
              whatsapp: whatsappUrl(message),
              mailto: mailtoUrl(en ? 'Book notice' : 'Aviso del libro', message),
              privacyHref: `/${locale}${ROUTES.privacidad[locale]}`,
            }}
            meta={
              <dl className="bk-meta">
                {meta.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <p className="bk-crumb">
              <Link href="/libros">{en ? 'Books' : 'Libros'}</Link>
              <span>Carlos Anaya Ruiz</span>
            </p>
            <h1 id="libro" className="bk-title">
              {lead} <em>{voice}</em>
            </h1>
            <p className="bk-lead">{BOOK.subtitle[locale]}</p>
          </BookShowcase>
        </div>
      </section>

      <section className="bk-night bk-listen" aria-labelledby="muestra">
        <div className="bk-wrap bk-listen-grid">
          <h2 id="muestra" className="bk-display">
            {en ? 'Listen to an excerpt' : 'Escucha un extracto'}
          </h2>
          <AudioSample en={en} />
        </div>
      </section>

      <section className="bk-paper bk-reading" aria-labelledby="pasajes">
        <div className="bk-wrap">
          <h2 id="pasajes" className="sr-only">{en ? 'From the book' : 'Pasajes del libro'}</h2>
          <BookQuotes quotes={getQuotes(locale)} en={en} />
          {en ? <p className="bk-aside">Passages translated from the Spanish edition.</p> : null}
        </div>
      </section>

      <section className="bk-paper bk-contents" aria-labelledby="temario">
        <div className="bk-wrap">
          <h2 id="temario" className="bk-display">
            {en ? 'From judgment to production' : 'Del criterio a la producción'}
          </h2>
          {en ? <p className="bk-lead">Chapter titles translated from the Spanish edition.</p> : null}
          <Syllabus parts={getParts(locale)} />
          <div className="bk-code">
            <h3>{en ? 'Code and resources' : 'Código y recursos del libro'}</h3>
            <p>
              {en
                ? 'Listings and templates, organized by chapter. The scripts run locally with sample data. MIT license, in Spanish.'
                : 'Listados y plantillas, ordenados por capítulo. Los scripts corren en tu equipo con datos de ejemplo. Licencia MIT.'}
            </p>
            <a className="bk-link" href={BOOK_REPO} target="_blank" rel="noopener noreferrer">
              {en ? 'Open on GitHub' : 'Abrir en GitHub'}
            </a>
          </div>
        </div>
      </section>

      <BookAuthor en={en} />

      <section className="bk-paper bk-questions" aria-labelledby="preguntas">
        <div className="bk-wrap bk-questions-grid">
          <h2 id="preguntas" className="bk-display">{en ? 'Questions' : 'Preguntas frecuentes'}</h2>
          <div className="bk-faq">
            {faq.map((item) => (
              // `data-manual`: aquí se abren al pulsar, no solas con el scroll.
              <details key={item.question} name="bk-faq" data-manual="" suppressHydrationWarning>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bk-night bk-close" aria-labelledby="cierre">
        <div className="bk-wrap">
          <h2 id="cierre" className="bk-title">
            {bookAvailability(en)}
          </h2>
          <p className="bk-links">
            <a className="bk-btn" href="#aviso">
              {onSale
                ? en ? 'See where to buy' : 'Ver dónde comprar'
                : en ? 'Notify me at launch' : 'Avisarme del lanzamiento'}
            </a>
            <AgendaCta className="bk-link" location="libro-cierre">
              {en ? 'Book a 15-minute diagnostic' : 'Agenda un diagnóstico de 15 minutos'}
            </AgendaCta>
          </p>
          <p className="bk-more">
            {en ? 'If you would rather have it built, see the ' : 'Si prefieres que lo construyamos, está el '}
            <Link href="/automatizacion-ia">
              {en ? 'AI automation service' : 'servicio de automatización con IA'}
            </Link>
            {en ? '. The practical training is in ' : '. La formación práctica está en '}
            <Link href="/cursos">{en ? 'courses' : 'cursos'}</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
