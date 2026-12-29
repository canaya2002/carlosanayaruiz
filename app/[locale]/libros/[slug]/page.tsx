import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound, permanentRedirect } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { BookShowcase } from '@/components/editorial/book-showcase'
import { Syllabus } from '@/components/editorial/syllabus'
import {
  BOOK,
  bookSlug,
  getBookFaq,
  getFormats,
  getParts,
  isBookSlug,
  storeLinks,
} from '@/data/books'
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
    ? 'Book by Carlos Anaya Ruiz on automating business processes with Python and applied AI. Spanish edition out January 1, 2027. Contents, formats and prices.'
    : 'Libro de Carlos Anaya Ruiz para automatizar procesos con Python e IA aplicada. Sale el 1 de enero de 2027. Temario, formatos y precios.'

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

  const specs: [string, string][] = en
    ? [
        ['Author', 'Carlos Anaya Ruiz'],
        ['Release (Spanish edition)', 'January 1, 2027'],
        ['Length', `${BOOK.pages} pages`],
        ['Paperback ISBN', BOOK.isbnPaperback],
        ['Contents', '14 chapters and 3 appendices'],
      ]
    : [
        ['Autor', 'Carlos Anaya Ruiz'],
        ['Publicación', '1 de enero de 2027'],
        ['Extensión', `${BOOK.pages} páginas`],
        ['ISBN tapa blanda', BOOK.isbnPaperback],
        ['Contenido', '14 capítulos y 3 apéndices'],
      ]

  return (
    <div className="bk-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBookDetailGraph(locale, faq)),
        }}
      />

      <div className="bk-night">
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
            coverNote={en ? 'English edition covers. That edition is in preparation.' : undefined}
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
          >
            <p className="bk-kicker">
              <Link href="/libros">{en ? 'Books' : 'Libros'}</Link>
            </p>
            <h1 className="bk-h1">
              {lead} <em>{voice}</em>
            </h1>
            <p className="bk-lead">{BOOK.subtitle[locale]}</p>
          </BookShowcase>
        </div>
      </div>

      <section className="bk-section bk-paper" aria-labelledby="ficha">
        <div className="bk-wrap">
          <h2 id="ficha" className="sr-only">{en ? 'Book details' : 'Ficha técnica'}</h2>
          <dl className="bk-specs">
            {specs.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bk-section" aria-labelledby="temario">
        <div className="bk-wrap">
          <p className="bk-kicker">{en ? 'Contents' : 'Temario'}</p>
          <h2 id="temario" className="bk-h2">
            {en ? 'From judgment to production' : 'Del criterio a la producción'}
          </h2>
          {en ? <p className="bk-lead">Chapter titles translated from the Spanish edition.</p> : null}
          <Syllabus parts={getParts(locale)} label={en ? 'Parts of the book' : 'Partes del libro'} />
        </div>
      </section>

      <section className="bk-section" aria-labelledby="preguntas">
        <div className="bk-wrap">
          <h2 id="preguntas" className="bk-h2">{en ? 'Questions' : 'Preguntas frecuentes'}</h2>
          <div className="bk-faq">
            {faq.map((item) => (
              <details key={item.question} suppressHydrationWarning>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bk-section bk-paper" aria-labelledby="seguir">
        <div className="bk-wrap">
          <h2 id="seguir" className="bk-h2">{en ? 'Beyond the book' : 'Además del libro'}</h2>
          <ul className="bk-rows">
            <li>
              <Link href="/cursos">
                <span>
                  <strong>{en ? 'Courses' : 'Cursos'}</strong>
                  <span>{en ? 'Practical training, coming soon.' : 'Formación práctica, próximamente.'}</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link href="/automatizacion-ia">
                <span>
                  <strong>{en ? 'AI automation service' : 'Servicio de automatización con IA'}</strong>
                  <span>{en ? 'If you would rather have it built.' : 'Si prefieres que lo construyamos.'}</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link href="/agenda">
                <span>
                  <strong>{en ? 'Book 15 minutes' : 'Agenda 15 minutos'}</strong>
                  <span>{en ? 'Talk about one process of yours.' : 'Para hablar de un proceso tuyo.'}</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
