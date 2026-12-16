import type { Metadata } from 'next'
import { Fragment } from 'react'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { hreflangCluster } from '@/lib/locale-path'
import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { ReviewCta } from '@/components/sections/review-cta'
import { BLOG_POSTS, BLOG_CLUSTERS } from '@/data/blog'
import {
  getPublishedPosts,
  getNextPost,
  formatPostDate,
  blogUrl,
} from '@/lib/blog'
import { generateBlogIndexGraph } from '@/lib/blog-schema'
import { SITE_CONFIG } from '@/lib/constants'
import { BlogFinder } from '@/components/pages/blog-finder'
import { HeroStrip } from '@/components/visuals/hero-strip'
import { RecentPosts } from '@/components/sections/recent-posts'
import { Tilt } from '@/components/pages/tilt'

/**
 * ════════════════════════════════════════════════════════════════
 * EL ÍNDICE DEL BLOG
 *
 * Se revalida cada 15 minutos por lo mismo que los artículos: el calendario
 * publica cada martes y viernes a las 14:00 UTC y el índice tiene que
 * enterarse sin un despliegue.
 *
 * ── LO QUE ESTE ÍNDICE NO TIENE, Y ES DELIBERADO ──
 * No hay páginas de categoría. Las doce categorías reparten muy desigual
 * —una tiene un artículo, otra dieciocho— así que doce archivos serían nueve
 * páginas de contenido pobre compitiendo con las pillar, que son los hubs de
 * verdad de cada clúster. El agrupado vive AQUÍ, en el índice, y los hubs son
 * los artículos marcados como guía principal.
 *
 * No hay paginación todavía. Con cien artículos repartidos en cincuenta
 * semanas, el índice pasa de 20 entradas hacia el tercer mes; cuando eso
 * llegue, se pagina. Montar la paginación hoy sería construirla contra un
 * volumen que no existe.
 * ════════════════════════════════════════════════════════════════
 */

export const revalidate = 900

interface Props {
  params: Promise<{ locale: string }>
}

/**
 * 49 caracteres medían 70 con el sufijo de la plantilla (« | Carlos Anaya
 * Ruiz», 20). Google recorta alrededor de 60, así que el título de la página
 * tiene que caber en ~40. Este mide 30 y llega a 50 con el sufijo.
 */
const TITLE = 'Blog técnico: IA, código y SEO'
const DESCRIPTION =
  'Artículos técnicos de IA aplicada, ciberseguridad, desarrollo full-stack, SEO y cloud. Sin humo, con lo que sí funciona en producción. Nuevos cada semana.'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  const title = en ? 'Articles in Spanish' : TITLE
  const description = en
    ? 'These articles are written in Spanish. Each link opens the Spanish article: applied AI, security, development, and technical SEO.'
    : DESCRIPTION
  const url = en ? `${SITE_CONFIG.url}/en/blog` : blogUrl()
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: hreflangCluster('/es/blog'),
      types: { 'application/rss+xml': `${SITE_CONFIG.url}/feed.xml` },
    },
    /* Bloque `twitter` PROPIO. `/es/blog` era la única de las 31 rutas que no
       lo declaraba, así que heredaba el de la plantilla y su tarjeta de X
       anunciaba la PORTADA en vez del blog: el título, la descripción y la
       imagen eran los de la home. La única URL del sitio que existe para que
       la compartan, y era la que se compartía mal. */
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: SITE_CONFIG.name,
      locale: en ? 'en_US' : 'es_MX',
    },
  }
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const posts = getPublishedPosts()
  const siguiente = getNextPost()
  const schema = generateBlogIndexGraph(posts)

  /* Los clústeres que ya tienen algo publicado, en el orden del índice
     maestro. Un clúster vacío no se anuncia: el calendario tarda cincuenta
     semanas en llegar al último y rotular diez secciones para llenar dos
     sería el error del dial que rotulaba cinco plumas y dibujaba cuatro. */
  const conContenido = BLOG_CLUSTERS.filter((c) =>
    posts.some((p) => p.cluster === c)
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div
        className="grid"
        style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}
      >
        <Rail />

        <div className="min-w-0">
          {/* ═══ CABECERA ════════════════════════════════════════ */}
          <section className="hero-in relative px-(--gutter) pt-16 pb-16 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">
                  {locale === 'en'
                    ? 'the register · articles in Spanish'
                    : 'el registro · publicación continua'}
                </p>

                <h1 className="mt-6 max-w-[16ch] text-hero text-ink">
                  {locale === 'en' ? 'Articles in Spanish' : 'Blog técnico'}
                </h1>
                {locale === 'en' ? (
                  <p className="mt-4 max-w-[52ch] text-sm text-ink-muted">
                    These articles are written in Spanish.
                  </p>
                ) : null}

                <p className="mt-10 max-w-[52ch] font-human text-lead text-ink-muted">
                  {locale === 'en'
                    ? 'Each card below is a Spanish article. The link opens it at /es/blog.'
                    : DESCRIPTION}
                </p>

                <p className="mt-8 max-w-[62ch] text-ink-muted">
                  {locale === 'en'
                    ? `${BLOG_POSTS.length} articles are written and scheduled; ${posts.length} are published so far. The titles and summaries stay in Spanish, because that is the language they were written in.`
                    : `${BLOG_POSTS.length} artículos escritos y programados; ${posts.length} ya publicados. Cada uno compite por una sola búsqueda y ninguno repite la de otro; las guías principales son el hub de su clúster.`}
                </p>
              </div>

              {/* ── EL MARGEN DE ANOTACIÓN ──
                  La lectura de la serie. Todas las cifras se cuentan del
                  dato: si mañana entra un artículo, cambian solas. */}
              <aside className="margin margin-sticky">
                <div className="margin-row">
                  <span className="margin-key">
                    {locale === 'en' ? 'published' : 'publicados'}
                  </span>
                  <span className="margin-read">
                    {posts.length}
                    <span className="ml-1.5 text-[length:var(--text-grad)] tracking-[0.12em] text-ink-subtle">
                      / {BLOG_POSTS.length}
                    </span>
                  </span>
                  <span className="margin-val">
                    {locale === 'en'
                      ? `of ${BLOG_POSTS.length} written and scheduled.`
                      : `de ${BLOG_POSTS.length} escritos y programados.`}
                  </span>
                </div>

                <div className="margin-row">
                  <span className="margin-key">
                    {locale === 'en' ? 'cadence' : 'cadencia'}
                  </span>
                  <span className="margin-val !text-ink">
                    {locale === 'en' ? 'every week' : 'cada semana'}
                  </span>
                  <span className="margin-val">
                    {locale === 'en' ? '08:00, Mexico City' : '08:00, hora de México'}
                  </span>
                </div>

                {/* El siguiente en salir. Es un dato que ya existe, y decirlo
                    da una razón para volver. */}
                {siguiente ? (
                  <div className="margin-row">
                    <span className="margin-key">
                      {locale === 'en' ? 'next' : 'siguiente'}
                    </span>
                    <span className="margin-val !text-ink">
                      <time dateTime={siguiente.publishedAt}>
                        {formatPostDate(siguiente.publishedAt)}
                      </time>
                    </span>
                    <span className="margin-val">{siguiente.cluster}</span>
                  </div>
                ) : null}

                <div className="margin-row">
                  <span className="margin-key">rss</span>
                  {/* 14 px y 44 de alto: a 11 px el enlace medía 15 px de
                      caja, por debajo de los 24 que pide un objetivo táctil. */}
                  <a
                    className="link-stylus inline-flex min-h-11 items-center font-mono text-sm tracking-[0.04em]"
                    href="/feed.xml"
                  >
                    /feed.xml →
                  </a>
                </div>

                {/* /es/libros no recibía UN SOLO enlace contextual en las 16
                    rutas en español: sus tres apariciones por documento eran la
                    plantilla —dos en el nav y una en el pie, las tres bajo el
                    rótulo «Recursos», que no dice libro— y el sitemap la declara
                    priority 0.6.

                    El sitio natural es aquí y no en la portada: quien lee los
                    artículos es exactamente quien se apunta a un libro sobre lo
                    mismo. Va en el margen, que es donde este índice pone lo que
                    se mira antes de decidir si se lee. */}
                <div className="margin-row">
                  {/* Sin ternario de idioma: esta ruta es SOLO española —el
                      tipo de `locale` ya está estrechado a 'es' aquí— así que
                      comparar con 'en' no compila. */}
                  <span className="margin-key">
                    {locale === 'en' ? 'also writing' : 'también escribo'}
                  </span>
                  <Link className="btn-secondary mt-3" href="/libros">
                    {locale === 'en' ? 'the book ' : 'el libro '}
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </aside>
            </div>
          </section>

          <HeroStrip en={locale === 'en'} photos={['hero-laptop', 'show-tablero', 'perfil-escritorio']} caption={['Guías prácticas sobre portales, tableros, automatización e IA aplicada.', 'Practical guides on portals, dashboards, automation and applied AI.']} />

          {/* ═══ LA REVISIÓN GRATIS ══════════════════════════════
              Antes del primer clúster y, si hay más de dos, otra vez
              después del segundo: con el listado largo, quien llega a media
              página no vuelve arriba a buscarla. Solo con artículos: sin
              ninguno, la sección «todavía nada» va sola. */}
          {/* Lo más reciente: los últimos publicados por fecha, antes del
              buscador y de los clústeres, para que no queden enterrados en
              su tema. Solo publicados: respeta el calendario. */}
          {posts.length > 0 ? (
            <RecentPosts locale={locale} limit={6} variant="blog" />
          ) : null}

          {posts.length > 0 ? <ReviewCta id="revision-cta-1" /> : null}

          {posts.length > 0 ? (
            <section
              className="bf-section px-(--gutter) pb-6 pt-12 sm:px-10"
              aria-label={locale === 'en' ? 'Find an article' : 'Encontrar un artículo'}
            >
              <Tilt />
              <BlogFinder
                en={locale === 'en'}
                list="#blog-list"
                total={posts.length}
                clusters={conContenido.map((cluster) => ({
                  name: cluster,
                  id: cluster.replace(/\s+/g, '-'),
                  count: posts.filter((p) => p.cluster === cluster).length,
                }))}
              />
            </section>
          ) : null}

          {/* ═══ LAS ENTRADAS, POR CLÚSTER ═══════════════════════
              Agrupadas por clúster y no en una sola lista cronológica: el
              índice maestro es una arquitectura de topic clusters, y
              mostrarla es lo que le dice al lector —y al crawler— que esto
              es un cuerpo de trabajo y no un montón de posts. */}
          {posts.length === 0 ? (
            <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
              <p className="stamp">todavía nada</p>
              <h2 className="mt-5 max-w-[24ch] text-d1 text-ink">
                El primero sale el{' '}
                {siguiente ? formatPostDate(siguiente.publishedAt) : 'martes'}
              </h2>
              <p className="mt-6 max-w-[54ch] text-lead text-ink-muted">
                Esta página no lista ninguno todavía porque ninguno ha salido —
                y una fecha falsa para parecer activo es exactamente lo que este
                sitio no hace.
              </p>
            </section>
          ) : (
            <div id="blog-list">
            {conContenido.map((cluster, i) => {
              const delCluster = posts.filter((p) => p.cluster === cluster)
              return (
                <Fragment key={cluster}>
                  <section
                    className="border-t border-hairline px-(--gutter) pb-20 pt-11 sm:px-10"
                    aria-labelledby={`c-${cluster.replace(/\s+/g, '-')}`}
                    data-cluster-section=""
                  >
                    <p className="stamp">
                      {delCluster.length}{' '}
                      {locale === 'en'
                        ? delCluster.length === 1
                          ? 'article in Spanish'
                          : 'articles in Spanish'
                        : delCluster.length === 1
                          ? 'artículo'
                          : 'artículos'}
                    </p>
                    <h2
                      id={`c-${cluster.replace(/\s+/g, '-')}`}
                      className="mt-4 max-w-[22ch] text-d2 text-ink"
                    >
                      {cluster}
                    </h2>

                    <div className="reveal-stagger mt-10 max-w-[62rem]">
                      {delCluster.map((post) => (
                        <Link
                          key={post.slug}
                          href={{
                            pathname: '/blog/[slug]',
                            params: { slug: post.slug },
                          }}
                          locale="es"
                          hrefLang="es"
                          className="entry group"
                          data-post=""
                          data-tilt=""
                          data-cluster={cluster.replace(/\s+/g, '-')}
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
                            /* Sin portada no se dibuja una caja vacía: la
                             celda simplemente no existe y el texto ocupa el
                             ancho. Es la misma regla que los huecos de
                             medio del resto del sitio. */
                            <span
                              className="hidden sm:block"
                              aria-hidden="true"
                            />
                          )}

                          <span className="min-w-0">
                            <span className="stamp block">
                              <time dateTime={post.publishedAt}>
                                {formatPostDate(post.publishedAt)}
                              </time>
                              {post.tipo === 'pillar'
                                ? locale === 'en'
                                  ? ' · main guide'
                                  : ' · guía principal'
                                : ''}
                            </span>

                            {/* `h3` y no `span`. Los títulos de artículo no eran
                              encabezados en ninguna parte, así que el índice del
                              blog servía un árbol de dos nodos: el h1 «Blog
                              técnico» y UN h2 por clúster, con las veinte
                              entradas como texto suelto. La sección del clúster
                              ya es un `<section aria-labelledby>` con su h2, así
                              que h2 → h3 no salta nivel. */}
                            <h3 className="entry-title mt-2.5 block">
                              {post.title}
                            </h3>

                            <span className="mt-2.5 block max-w-[62ch] text-sm leading-relaxed text-ink-muted">
                              {post.description}
                            </span>

                            <span className="stamp mt-3 block">
                              {post.readingMinutes}{' '}
                              {locale === 'en' ? 'min read · Spanish' : 'min de lectura'}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                  {i === 1 && conContenido.length > 2 ? (
                    <div data-between="">
                      <ReviewCta id="revision-cta-2" />
                    </div>
                  ) : null}
                </Fragment>
              )
            })}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
