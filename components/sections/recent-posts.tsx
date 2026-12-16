import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { getPublishedPosts, formatPostDate } from '@/lib/blog'

/**
 * ════════════════════════════════════════════════════════════════
 * LO MÁS RECIENTE — los últimos artículos publicados, por fecha
 *
 * El índice del blog agrupa por clúster (arquitectura de topic clusters), así
 * que los artículos nuevos quedan repartidos dentro de su tema y no se ven
 * arriba. Este bloque los enseña en orden de publishedAt, del más nuevo al
 * más viejo.
 *
 * ── RESPETA EL CALENDARIO ──
 * getPublishedPosts() solo devuelve lo que ya salió (compara publishedAt con
 * el reloj, en UTC) y ya viene ordenado del más reciente al más antiguo. Un
 * artículo programado no aparece antes de su hora.
 *
 * ── LAS MISMAS TARJETAS DEL ÍNDICE ──
 * Usa el marcado .entry del índice del blog. El contenedor lleva la clase
 * blog-cards, que comparte las reglas de #blog-list en r5-pages.css y r8.css,
 * así que se ve igual que las tarjetas de los clústeres.
 * ════════════════════════════════════════════════════════════════
 */

interface RecentPostsProps {
  locale: string
  limit: number
  /** blog: sección del índice. home: sección de la portada, con el estilo de sus secciones. */
  variant: 'blog' | 'home'
}

export function RecentPosts({ locale, limit, variant }: RecentPostsProps) {
  const en = locale === 'en'
  const posts = getPublishedPosts().slice(0, limit)
  if (posts.length === 0) return null

  const cards = (
    <div className="reveal-stagger mt-10">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }}
          locale="es"
          hrefLang="es"
          className="entry group"
          data-tilt=""
        >
          {post.cover ? (
            <span className="cover cover-thumb">
              <Image
                src={post.cover}
                alt={post.coverAlt ?? post.title}
                width={1600}
                height={900}
                sizes="(min-width: 75rem) 24rem, (min-width: 45rem) 46vw, calc(100vw - 3.25rem)"
              />
            </span>
          ) : (
            <span className="hidden sm:block" aria-hidden="true" />
          )}

          <span className="min-w-0">
            <span className="stamp block">
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
              {post.tipo === 'pillar'
                ? en
                  ? ' · main guide'
                  : ' · guía principal'
                : ''}
            </span>

            <h3 className="entry-title mt-2.5 block">{post.title}</h3>

            <span className="mt-2.5 block max-w-[62ch] text-sm leading-relaxed text-ink-muted">
              {post.description}
            </span>

            <span className="stamp mt-3 block">
              {post.readingMinutes}{' '}
              {en ? 'min read · Spanish' : 'min de lectura'}
            </span>
          </span>
        </Link>
      ))}
    </div>
  )

  if (variant === 'home') {
    return (
      <section
        className="saas-section recent-home blog-cards"
        aria-labelledby="recientes-title"
      >
        <div className="section-head">
          <h2 id="recientes-title">{en ? 'Latest articles' : 'Lo más reciente'}</h2>
          <p>
            {en
              ? 'The newest articles from the blog, written in Spanish.'
              : 'Los últimos artículos publicados en el blog.'}
          </p>
        </div>
        {cards}
        <p className="section-more">
          <Link href="/blog" locale="es" hrefLang="es">
            {en ? 'See all articles' : 'Ver todos los artículos'}
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </section>
    )
  }

  return (
    <section
      className="blog-cards border-t border-hairline px-(--gutter) pb-16 pt-12 sm:px-10"
      aria-labelledby="recientes-title"
    >
      <p className="stamp">
        {posts.length}{' '}
        {en
          ? posts.length === 1
            ? 'latest article in Spanish'
            : 'latest articles in Spanish'
          : posts.length === 1
            ? 'artículo más reciente'
            : 'artículos más recientes'}
      </p>
      <h2 id="recientes-title" className="mt-4 max-w-[22ch] text-d2 text-ink">
        {en ? 'Latest' : 'Lo más reciente'}
      </h2>
      {cards}
    </section>
  )
}
