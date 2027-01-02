import { Link } from '@/i18n/navigation'
import { Book3D } from './book-3d'
import { BOOK, bookAvailability, bookSlug } from '@/data/books'
import type { Locale } from '@/data/types'

/** El bloque editorial de la portada y de los artículos: libro y cursos. */
export function EditorialShelf({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section className="bk-shelf" data-book-stage aria-labelledby="bk-shelf-title">
      <div className="bk-wrap bk-shelf-grid">
        <Book3D
          src={BOOK.covers[locale].ebook}
          alt=""
          spine={BOOK.spine[locale]}
          sizes="(min-width: 900px) 16rem, 55vw"
        />
        <div>
          <p className="bk-kicker">{en ? 'Book and courses' : 'Libro y cursos'}</p>
          <h2 id="bk-shelf-title" className="bk-h2">{BOOK.title[locale]}</h2>
          <p className="bk-lead">
            {en
              ? `${bookAvailability(true)}. The English edition is in preparation.`
              : `${bookAvailability(false)}.`}
          </p>
          <p className="bk-links">
            <Link prefetch={false} className="bk-btn" href={{ pathname: '/libros/[slug]', params: { slug: bookSlug(locale) } }}>
              {en ? 'See the book' : 'Ver el libro'}
            </Link>
            <Link prefetch={false} className="bk-link" href="/cursos">
              {en ? 'Courses, coming soon' : 'Cursos, próximamente'}
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
