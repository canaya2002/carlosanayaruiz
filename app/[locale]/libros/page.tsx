import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing, type StaticPathname } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { BookCover } from '@/components/editorial/book-cover'
import { BOOK, bookSlug, getFormats, getUpcomingTitles } from '@/data/books'
import { generatePageMetadata } from '@/lib/seo'
import { generateBooksPageGraph } from '@/lib/schema'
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
    route: 'libros',
    title: en ? 'Books on Python, automation and AI' : 'Libros sobre Python, automatización e IA',
    description: en
      ? 'Books by Carlos Anaya Ruiz. Automate Your Business with Python and AI: Spanish edition and audiobook out January 1, 2027.'
      : 'Libros de Carlos Anaya Ruiz. Automatiza tu empresa con Python e IA: eBook, tapa blanda y audiolibro desde el 1 de enero de 2027.',
  })
}

export default async function BooksPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  const locale = raw as Locale
  setRequestLocale(locale)
  const en = locale === 'en'
  const detail = {
    pathname: '/libros/[slug]' as const,
    params: { slug: bookSlug(locale) },
  }
  const [lead, voice] = BOOK.titleParts[locale]

  const free: { href: StaticPathname; title: string; desc: string }[] = [
    { href: '/seo-tecnico', title: en ? 'Technical SEO consulting' : 'Consultoría SEO técnica', desc: en ? 'How an audit works.' : 'Cómo se trabaja una auditoría.' },
    { href: '/herramientas/cfdi-a-excel', title: en ? 'CFDI XML to Excel' : 'CFDI XML a Excel', desc: en ? 'Runs in the browser; files are not uploaded.' : 'Corre en el navegador; los archivos no se suben.' },
    { href: '/blog', title: 'Blog', desc: en ? 'Articles in Spanish on automation, AI and software.' : 'Artículos sobre automatización, IA y software.' },
  ]

  return (
    <div className="bk-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBooksPageGraph(locale)) }}
      />

      <section className="bk-night" aria-labelledby="hub-title">
        <div className="bk-wrap bk-hero">
          <div className="bk-hero-copy">
            <p className="bk-kicker">{en ? 'Books' : 'Libros'}</p>
            <h1 id="hub-title" className="bk-h1">
              {lead} <em>{voice}</em>
            </h1>
            <p className="bk-lead">{BOOK.subtitle[locale]}</p>
          </div>
          <div className="bk-hero-object">
            <BookCover
              src={BOOK.covers[locale].ebook}
              alt={en ? `Cover of ${BOOK.title.en}` : `Portada de ${BOOK.title.es}`}
              priority
            />
            {en ? <p className="bk-cover-note">English edition in preparation.</p> : null}
          </div>
          <div className="bk-buy">
            <p className="bk-launch">
              {en ? 'Spanish edition: January 1, 2027, 10:00 a.m. Mexico City' : 'Lanzamiento: 1 de enero de 2027, 10:00 CDMX'}
            </p>
            <ul className="bk-formats">
              {getFormats(locale).map((format) => (
                <li key={format.id} className="bk-line">
                  <span className="bk-format-name">{format.name}</span>
                  <span className="bk-format-price">
                    {format.price ? `$${format.price} MXN` : 'Spotify · Google Play Books'}
                  </span>
                </li>
              ))}
            </ul>
            <p className="bk-links">
              <Link className="bk-btn" href={detail}>
                {en ? 'Contents and launch notice' : 'Ver temario y pedir aviso'}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bk-section bk-paper" aria-labelledby="audio">
        <div className="bk-wrap bk-split">
          <div>
            <p className="bk-kicker">{en ? 'Audiobook' : 'Audiolibro'}</p>
            <h2 id="audio" className="bk-h2">
              {en ? 'The same book, to listen to' : 'El mismo libro, para escuchar'}
            </h2>
            <p className="bk-lead">
              {en
                ? 'In Spanish, from January 1 on Spotify and Google Play Books. Kobo later.'
                : 'Disponible desde el 1 de enero en Spotify y Google Play Books. En Kobo, después.'}
            </p>
            <p className="bk-links">
              <Link className="bk-link" href={detail}>
                {en ? 'Full book page' : 'Ficha completa del libro'}
              </Link>
            </p>
          </div>
          <BookCover
            src={BOOK.covers[locale].audiobook}
            alt={en ? `Audiobook cover of ${BOOK.title.en}` : `Portada del audiolibro ${BOOK.title.es}`}
            square
          />
        </div>
      </section>

      <section className="bk-section" aria-labelledby="proximos">
        <div className="bk-wrap">
          <h2 id="proximos" className="bk-h2">{en ? 'In preparation' : 'En preparación'}</h2>
          <ul className="bk-rows">
            {!en ? null : (
              <li>
                <div className="bk-row">
                  <span>
                    <strong>{BOOK.title.en}</strong>
                    <span>English edition. No date yet.</span>
                  </span>
                </div>
              </li>
            )}
            {getUpcomingTitles(locale).map((book) => (
              <li key={book.title}>
                <div className="bk-row">
                  <span>
                    <strong>{book.title}</strong>
                    <span>{book.topic}</span>
                  </span>
                  <span className="bk-kicker">{en ? 'No date yet' : 'Sin fecha'}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bk-section bk-paper" aria-labelledby="mas">
        <div className="bk-wrap">
          <h2 id="mas" className="bk-h2">
            {en ? 'To learn or to build it' : 'Para aprender o para construirlo'}
          </h2>
          <ul className="bk-rows">
            {[
              { href: '/cursos' as const, title: en ? 'Courses' : 'Cursos', desc: en ? 'Practical training in Python and automation, coming soon.' : 'Formación práctica en Python y automatización, próximamente.' },
              { href: '/contacto' as const, title: en ? 'Consulting' : 'Consultoría', desc: en ? 'Tell me which process you want to automate.' : 'Cuéntame qué proceso quieres automatizar.' },
              ...free,
            ].map((row) => (
              <li key={row.href}>
                <Link href={row.href}>
                  <span>
                    <strong>{row.title}</strong>
                    <span>{row.desc}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
