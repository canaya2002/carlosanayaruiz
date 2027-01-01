import { ReadProgress, ScrollSpy } from '@/components/pages/reading'
import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound, permanentRedirect } from 'next/navigation'
import Image from 'next/image'
import NextLink from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { BLOG_POSTS } from '@/data/blog'
import {
  getPostBySlug,
  isPublished,
  loadArticle,
  getRelated,
  getNeighbours,
  routeForPost,
  pathForPost,
  postUrl,
  formatPostDate,
  BLOG_OG_FALLBACK,
} from '@/lib/blog'
import { getServices } from '@/data/services'
import { generateBlogPostGraph } from '@/lib/blog-schema'
import { SITE_CONFIG } from '@/lib/constants'
import { AgendaCta } from '@/components/agenda-cta'
import { BOOK, bookSlug } from '@/data/books'

/**
 * ════════════════════════════════════════════════════════════════
 * EL ARTÍCULO
 *
 * ── CÓMO FUNCIONA LA PUBLICACIÓN PROGRAMADA ──
 * Las cien páginas se generan en el build. Cada una comprueba su fecha al
 * renderizarse y responde 404 si todavía no le toca. `revalidate` hace que
 * esa respuesta se regenere periódicamente, así que el 404 se convierte en el
 * artículo el día que le corresponde SIN un despliegue.
 *
 * 900 s = 15 min. El calendario publica a las 14:00 UTC, así que en el peor
 * caso el artículo está en línea a las 14:15. Bajarlo más no compra nada: el
 * cron que manda el correo corre a la misma hora y su primer paso es pedir la
 * revalidación de esta ruta, así que en la práctica sale al minuto.
 *
 * ── EL CUERPO ESTÁ EN ESPAÑOL, Y /en/blog LO SIRVE IGUAL ──
 * Traducir el corpus no es una decisión de código. /en/blog existe para que
 * el enlace del nav en inglés no apunte a una redirección, y la página dice
 * que los artículos están escritos en español.
 * ════════════════════════════════════════════════════════════════
 */

export const revalidate = 900

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

/**
 * Las cien, publicadas o no.
 *
 * Devolver solo las publicadas dejaría a las futuras fuera del build, y
 * entonces la primera petición de cada artículo nuevo tendría que renderizarlo
 * en frío. Generándolas todas, el trabajo ya está hecho y lo único que cambia
 * el día de publicación es el resultado de una comparación de fechas.
 */
export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ locale: 'es', slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const post = getPostBySlug(slug)
  if (!post || !isPublished(post)) {
    return {
      title: locale === 'en' ? 'Not found' : 'No encontrado',
      robots: { index: false, follow: false },
    }
  }
  if (locale === 'en') permanentRedirect(`/es/blog/${slug}`)

  const url = postUrl(post)

  return {
    /**
     * ── TÍTULO ABSOLUTO: SIN EL SUFIJO DE LA PLANTILLA ──
     *
     * El layout aplica `'%s | Carlos Anaya Ruiz'`, que son 20 caracteres más.
     * Medido sobre los 100: **84 títulos pasaban de 60 al servirse** y el peor
     * llegaba a 92. Con el título absoluto solo quedan 10 por encima, y el
     * peor es 72.
     *
     * Beneficio adicional: `openGraph.title` y `twitter.title` ya usaban
     * `post.title` en crudo, así que hasta ahora discrepaban 20 caracteres del
     * `<title>`. Ahora los tres coinciden entre sí y con el `<h1>`.
     *
     * En un artículo el nombre de la marca no compra nada en el título: quien
     * busca «qué es RAG» no busca por marca, y esos 20 caracteres se comen la
     * cola de la frase, que es donde están las palabras que sí importan.
     */
    /* `seoTitle` cuando existe. Diez de los 100 títulos pasan de ~60
       caracteres decodificados y Google los recorta con puntos suspensivos —el
       001, que es la pillar del clúster de IA y el primero publicado, mide 72.
       El `<h1>` VISIBLE sigue siendo `post.title`: ahí no hay límite de píxeles
       y recortar el titular para complacer a una SERP sería cambiar el
       contenido por el envoltorio. */
    title: { absolute: post.seoTitle ?? post.title },
    description: post.description,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    /* Deduplicado. `keyword` también está en `tags` en 12 de los 100
       artículos, así que la palabra clave principal salía repetida en el
       `<meta name="keywords">` y en `BlogPosting.keywords`. Se arregla en el
       ORIGEN y no en `data/blog.ts` porque ese archivo se regenera con
       `npm run blog:data`: un arreglo escrito ahí se perdería en la siguiente
       corrida. */
    keywords: [...new Set([post.keyword, ...post.tags])],
    alternates: {
      canonical: url,
      /**
       * Solo es-MX y x-default. NO se declara en-US: no existe versión en
       * inglés, y anunciar una que redirige es un par no recíproco.
       */
      languages: {
        es: `${SITE_CONFIG.url}/es/blog/${post.slug}`,
        'x-default': `${SITE_CONFIG.url}/es/blog/${post.slug}`,
      },
      /* Autodescubrimiento del feed. Lo llevaba el ÍNDICE del blog y no los
         artículos, que es al revés de donde sirve: un lector llega a un
         artículo desde una búsqueda, no al índice. */
      types: { 'application/rss+xml': `${SITE_CONFIG.url}/feed.xml` },
    },
    openGraph: {
      type: 'article',
      url,
      title: post.seoTitle ?? post.title,
      description: post.description,
      siteName: SITE_CONFIG.name,
      locale: 'es_MX',
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      authors: [SITE_CONFIG.url],
      section: post.cluster,
      tags: [...post.tags],
      images: post.cover
        ? [
            {
              url: `${SITE_CONFIG.url}${post.cover}`,
              width: 1600,
              height: 900,
              alt: post.coverAlt ?? post.title,
            },
          ]
        : [BLOG_OG_FALLBACK],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle ?? post.title,
      description: post.description,
      /* Con portada no se declara `images`: Next hereda el objeto completo
         de `openGraph.images` (url, width, height y alt). Sin portada sí se
         declara, con la tarjeta del índice, para que twitter:image no
         dependa de esa herencia. */
      ...(post.cover ? {} : { images: [BLOG_OG_FALLBACK] }),
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const post = getPostBySlug(slug)
  // Un artículo que aún no sale devuelve 404, no una página «próximamente»:
  // una URL con 200 y un marcador se indexa como contenido pobre y luego hay
  // que pelear para que Google la reemplace por la versión real.
  if (!post || !isPublished(post)) notFound()
  // El cuerpo está en español. /en/blog/{slug} no es una traducción: va al
  // artículo en /es, con canónico propio. El índice /en/blog se queda.
  if (locale === 'en') permanentRedirect(`/es/blog/${slug}`)

  const { html, headings, faq } = await loadArticle(post)
  const related = getRelated(post)
  const vecinos = getNeighbours(post)

  /* ── EL ENLACE AL SERVICIO ──
     Lo que convierte cien URLs de contenido en autoridad para las páginas que
     facturan. Sale del clúster y de las etiquetas del artículo, así que no hay
     una tabla que mantener a mano; y devuelve `undefined` para los clústeres
     sin destino comercial —ciberseguridad, privacidad, tendencias— porque
     mandarlos a una página de venta que no les corresponde sería relleno. */
  const rutaServicio = routeForPost(post)
  const caminoServicio = pathForPost(post)
  const servicio = rutaServicio
    ? getServices('es').find((sv) => sv.route === rutaServicio)
    : undefined
  const schema = generateBlogPostGraph(post, faq)
  /* El libro se menciona solo en artículos de su mismo terreno. */
  const delTemaDelLibro =
    /python|automatiz|inteligencia artificial|\bia\b|\bapis?\b|\berp\b|excel/i.test(
      [post.title, post.cluster, post.category, ...post.tags].join(' ')
    )
  const secciones = headings.filter((h) => h.level === 2)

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
          {/* ═══ CABECERA ════════════════════════════════════════
              El h1 queda FUERA de cualquier entrada escalonada: es el
              candidato a LCP de esta página y retrasar su pintado es la
              regresión que este sitio vende arreglar. */}
          <ReadProgress target=".article" label="Progreso de lectura" />
          {secciones.length > 1 ? <ScrollSpy nav="#indice-articulo" /> : null}
          <article className="hero-in px-(--gutter) pt-16 pb-20 sm:px-10">
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">
                  {post.cluster}
                  {post.tipo === 'pillar' ? ' · guía principal' : ''}
                </p>

                {/* Escala d1 y no la de héroe: el masthead es de la
                    portada. Medido a 1440, con la escala de héroe este
                    título ocupaba seis líneas y 700 px —la primera pantalla
                    entera— y empujaba fuera de vista el primer párrafo, que
                    es justo el que se lleva el fragmento destacado. */}
                <h1 className="mt-6 max-w-[32ch] text-d1 leading-[1.08] text-ink [text-wrap:balance]">
                  {post.title}
                </h1>

                <p className="mt-8 max-w-[52ch] font-human text-lead text-ink-muted">
                  {post.description}
                </p>

                {/* La portada. `priority` porque a este tamaño es la
                    candidata a LCP por delante del titular, y una imagen LCP
                    sin precargar es exactamente el defecto que este sitio
                    audita en otros. */}
                {post.cover ? (
                  <figure className="cover mt-12">
                    <Image
                      src={post.cover}
                      alt={post.coverAlt ?? post.title}
                      width={1600}
                      height={900}
                      /* El ancho REAL de la figura en cada tramo: sangra
                         hasta el riel por debajo de 64rem (100vw menos
                         `--tape-w`, que vale 1.25rem en teléfono y 3.5rem
                         arriba) y vuelve a la columna después. Con `100vw`
                         a secas pedía la variante del ancho de la pantalla
                         entera. `sizes` no lee variables de CSS: si cambia
                         el token, esta cifra cambia con él. Medido con
                         getBoundingClientRect de 320 a 1920: 100vw − 40 px
                         por debajo de 40rem y 100vw − 104 hasta 80rem. Si
                         `sizes` se queda por DEBAJO del ancho real, el
                         navegador elige una variante menor y la portada se
                         ve suave en retina. */
                      sizes="(min-width: 80rem) 54rem, (min-width: 40rem) calc(100vw - 6.5rem), calc(100vw - 2.5rem)"
                      priority
                      fetchPriority="high"
                    />
                  </figure>
                ) : null}

                {/* EL CUERPO. Va como HTML porque lo produjo el renderizador
                    del repo a partir de markdown propio —no hay entrada de
                    usuario en ninguna parte de esta cadena— y todo el texto
                    pasa por escapado antes de recibir marcado. */}
                <div
                  className="article mt-12"
                  dangerouslySetInnerHTML={{ __html: html }}
                />

                {/* Cierre comercial. El servicio sale de routeForPost; precios
                    y la agenda van en todos, también cuando el clúster no
                    tiene página de servicio. El artículo de CONTPAQi ya
                    ranquea: su cierre nombra al Project Manager, los 5 días
                    y las páginas hermanas. */}
                <div className="mt-16 border-t border-hairline pt-6">
                  <p className="stamp">para tu empresa</p>
                  <p className="mt-2 max-w-[44ch] text-d3 text-ink">
                    {post.slug === 'integrar-contpaqi-tienda-en-linea-crm'
                      ? 'Agenda un diagnóstico con uno de nuestros Project Managers. La primera versión, sin costo, sobre tu proceso real, en 5 días hábiles.'
                      : 'Portales, tableros y automatizaciones. La primera versión, sin costo.'}
                  </p>
                  <p className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                    {servicio && caminoServicio ? (
                      <Link className="link-stylus" href={caminoServicio}>
                        {servicio.title} →
                      </Link>
                    ) : null}
                    <Link className="link-stylus" href="/precios">
                      Precios publicados →
                    </Link>
                    {post.slug === 'integrar-contpaqi-tienda-en-linea-crm' ? (
                      <>
                        <Link className="link-stylus" href="/herramientas/cfdi-a-excel">
                          CFDI a Excel →
                        </Link>
                        <NextLink className="link-stylus" href="/es/desarrollo-de-software-cdmx">
                          Software en CDMX →
                        </NextLink>
                      </>
                    ) : null}
                    <AgendaCta className="btn-primary" location="blog-article">
                      {post.slug === 'integrar-contpaqi-tienda-en-linea-crm'
                        ? 'Agenda el diagnóstico'
                        : 'Agenda 15 minutos'}
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </AgendaCta>
                  </p>
                </div>

                {delTemaDelLibro ? (
                  <aside className="bk-inline mt-16 border-t border-hairline pt-6">
                    <Image
                      src={BOOK.covers.es.ebook}
                      alt=""
                      width={1600}
                      height={2560}
                      sizes="4.5rem"
                    />
                    <div>
                      <p className="stamp">del mismo autor</p>
                      <p className="mt-2 max-w-[44ch] text-d3 text-ink">
                        {BOOK.title.es}
                      </p>
                      <p className="mt-2 max-w-[52ch] text-sm text-ink-muted">
                        El libro estará disponible el 15 de enero de 2027. También preparo un curso.
                      </p>
                      <p className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
                        <Link
                          className="link-stylus"
                          href={{ pathname: '/libros/[slug]', params: { slug: bookSlug('es') } }}
                        >
                          Ver el libro →
                        </Link>
                        <Link className="link-stylus" href="/cursos">
                          Cursos →
                        </Link>
                      </p>
                    </div>
                  </aside>
                ) : null}

                {/* ── LA REVISIÓN DE LA FICHA ──
                    En la plantilla y no en cada markdown, así que la llevan
                    los cien artículos, también los programados. Es la única
                    oferta que sirve a cualquier lector sin importar el
                    clúster: por eso no depende de `routeForPost`, que deja
                    sin destino a ciberseguridad, privacidad y tendencias.
                    `.pull-tab`: es un control que te lleva a otra parte. */}
                <div className="mt-16 border-t border-hairline pt-6">
                  <p className="stamp">revisión gratis</p>
                  <p className="mt-2 max-w-[44ch] text-d3 text-ink">
                    ¿Tu negocio aparece bien en Google?
                  </p>
                  <Link
                    className="pull-tab mt-5"
                    href="/revision-ficha-google"
                  >
                    Pide una revisión gratis de tu ficha
                  </Link>
                </div>

                {/* ── LA FIRMA ──
                    Es el nodo Person del grafo, escrito en la página. Un
                    artículo atribuido en el schema pero no a la vista es
                    justo lo que Google trata como marcado que no describe
                    el contenido. */}
                <div className="mt-16 border-t border-hairline pt-6">
                  <p className="stamp">escrito por</p>
                  <p className="mt-2 text-d3 text-ink">{SITE_CONFIG.name}</p>
                  {/* ⚠ CADA FRASE DE AQUÍ SALE DE UN ARCHIVO, y no es
                      pedantería: esta bio se sirve en 100 URLs y es el nodo
                      `Person` del grafo escrito en la página, así que es la
                      afirmación con más superficie del sitio. La anterior
                      decía «productos SaaS propios» y «empresas de servicios»:
                      los únicos `kind: 'propio'` de data/companies.ts son
                      AuraScope y LogiRoute AI —dos hackathons de un mes— y en
                      `data/` no hay una sola empresa de servicios como
                      cliente.

                      El grado sale de data/education.ts (con la forma que está
                      en el dato, «Tecnológico de Monterrey», no «Tec de
                      Monterrey»); el rol, del `title` de data/personal.ts; los
                      tres empleos, de data/companies.ts; y la última frase es
                      literalmente el `summary` de data/personal.ts. Con eso
                      queda alineada con la descripción del nodo `Person` de
                      lib/schema.ts, que es lo que este bloque dice hacer
                      visible. */}
                  <p className="mt-2 max-w-[58ch] text-sm text-ink-muted">
                    Egresado de Ingeniería del Tecnológico de Monterrey
                    (especialidad en Ciberseguridad). Fundador de Carlos Anaya
                    Ruiz, consultora de software en Ciudad de México con
                    clientes de cualquier país; dirige
                    personalmente cada proyecto. Ex Software Development
                    Engineer II en una empresa tecnológica multinacional y ex
                    Gerente Nacional de TI en una naviera internacional.
                    Software a la medida, portales y automatización para pymes;
                    la primera versión, sin costo, en 5 días hábiles.
                  </p>
                  <p className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                    <Link className="link-stylus" href="/contacto">
                      Trabajemos juntos →
                    </Link>
                    <Link className="link-stylus" href="/sobre-mi">
                      El fundador →
                    </Link>
                  </p>
                </div>
              </div>

              {/* ── EL MARGEN DE ANOTACIÓN ──
                  La ficha de la lectura y su índice. Igual que en el resto
                  del sitio: la lectura del operador va a la derecha. */}
              <aside className="margin margin-sticky">
                <div className="margin-row">
                  <span className="margin-key">publicado</span>
                  <span className="margin-val !text-ink">
                    <time dateTime={post.publishedAt}>
                      {formatPostDate(post.publishedAt)}
                    </time>
                  </span>
                </div>

                <div className="margin-row">
                  <span className="margin-key">lectura</span>
                  <span className="margin-read">
                    {post.readingMinutes}
                    <span className="ml-1.5 text-[length:var(--text-grad)] tracking-[0.12em] text-ink-subtle">
                      min
                    </span>
                  </span>
                  <span className="margin-val">
                    {post.words.toLocaleString('es-MX')} palabras
                  </span>
                </div>

                {secciones.length > 1 ? (
                  <nav id="indice-articulo" className="margin-row" aria-label="Contenido">
                    <span className="margin-key">contenido</span>
                    <div className="toc mt-3">
                      {secciones.map((h) => (
                        <a key={h.id} href={`#${h.id}`}>
                          {h.text}
                        </a>
                      ))}
                    </div>
                  </nav>
                ) : null}

                <div className="margin-row">
                  <span className="margin-key">tema</span>
                  <span className="margin-val !text-ink">{post.category}</span>
                  <span className="margin-val">{post.cluster}</span>
                </div>
              </aside>
            </div>
          </article>

          {/* ═══ SEGUIR LEYENDO ══════════════════════════════════
              El enlazado interno del clúster: la guía principal, dos
              hermanos y uno de otro clúster. Se construye del dato y filtrado
              por publicados, así que la red crece con el calendario y NUNCA
              apunta a un 404 — que es lo que pasaría si los enlaces fueran
              texto escrito a mano dentro del artículo. */}
          {related.all.length ? (
            <section className="plate px-(--gutter) py-20 sm:px-10">
              <p className="stamp">seguir leyendo</p>
              <h2 className="mt-5 max-w-[18ch] text-d1">
                Del mismo registro
              </h2>

              {/* ── LA FILA DEL SERVICIO, PRIMERO ──
                  Va antes que los artículos hermanos y rotulada como
                  SERVICIO, no como lectura: es una oferta, y confundirla con
                  un artículo más sería vender a escondidas. */}
              {servicio && caminoServicio ? (
                <ul className="mt-12">
                  <li>
                    <Link href={caminoServicio} className="channel group">
                      <span className="channel-id">servicio</span>
                      <span>
                        <span className="text-d3">{servicio.title}</span>
                        <span className="channel-note mt-1 block max-w-[52ch] text-sm">
                          {servicio.description}
                        </span>
                        <span className="stamp mt-2.5 block">
                          esto es lo que hago con lo que acabas de leer
                        </span>
                        <span
                          className="channel-pen mt-3"
                          aria-hidden="true"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                </ul>
              ) : null}

              <ul className={servicio && caminoServicio ? 'mt-2' : 'mt-12'}>
                {related.all.map((other, i) => (
                  <li key={other.slug}>
                    <Link
                      href={{
                        pathname: '/blog/[slug]',
                        params: { slug: other.slug },
                      }}
                      className="channel group"
                    >
                      <span className="channel-id">
                        {String.fromCharCode(97 + i)}
                      </span>
                      <span>
                        <span className="text-d3">{other.title}</span>
                        <span className="channel-note mt-1 block max-w-[52ch] text-sm">
                          {other.description}
                        </span>
                        <span className="stamp mt-2.5 block">
                          {other.tipo === 'pillar'
                            ? 'guía principal'
                            : other.cluster}
                          {' · '}
                          {other.readingMinutes} min
                        </span>
                        <span className="channel-pen mt-3" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* ═══ ANTERIOR / SIGUIENTE ════════════════════════════
              Un camino secuencial por el archivo: se puede recorrer el corpus
              sin volver a un índice de cien entradas, y un crawler tiene por
              dónde seguir sin depender del índice. Solo entre publicados, así
              que nunca apunta a un 404. */}
          <section className="border-t border-hairline px-(--gutter) pb-20 pt-11 sm:px-10">
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="min-w-0">
                {vecinos.anterior ? (
                  <>
                    <p className="stamp">anterior</p>
                    <Link
                      className="link-stylus mt-2 block max-w-[34ch]"
                      href={{
                        pathname: '/blog/[slug]',
                        params: { slug: vecinos.anterior.slug },
                      }}
                    >
                      ← {vecinos.anterior.title}
                    </Link>
                  </>
                ) : null}
              </div>

              <div className="min-w-0 sm:text-right">
                {vecinos.siguiente ? (
                  <>
                    <p className="stamp">siguiente</p>
                    <Link
                      className="link-stylus mt-2 block max-w-[34ch] sm:ml-auto"
                      href={{
                        pathname: '/blog/[slug]',
                        params: { slug: vecinos.siguiente.slug },
                      }}
                    >
                      {vecinos.siguiente.title} →
                    </Link>
                  </>
                ) : null}
              </div>
            </div>

            <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              <Link className="link-stylus text-d3" href="/blog">
                ← Todos los artículos
              </Link>
              <Link className="link-stylus" href="/servicios">
                Servicios →
              </Link>
              <Link className="link-stylus" href="/contacto">
                Escríbeme →
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
