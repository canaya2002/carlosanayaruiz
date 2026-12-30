import type { MetadataRoute } from 'next'
import { ROUTES, SITE_CONFIG, type RouteKey } from '@/lib/constants'
import { getPublishedPosts } from '@/lib/blog'
import { getCompanies } from '@/data/companies'
import { CASE_GROUPS, sectorPath } from '@/data/case-register'
import type { Locale } from '@/data/types'
import { bookSlug } from '@/data/books'
import { LANDING_SLUGS, LANDING_PATH, LANDINGS } from '@/components/sections/seo-landing'

/**
 * ════════════════════════════════════════════════════════════════
 * /sitemap.xml
 *
 * ── On lastmod ──────────────────────────────────────────────────
 * The previous version stamped `new Date()` on every entry, so every URL
 * claimed to have changed at the moment of every deploy. Google treats
 * lastmod as a hint it can verify against the content it already has; a
 * sitemap that says "everything changed" on a deploy that changed nothing
 * teaches the crawler to ignore the field entirely, which is strictly
 * worse than omitting it.
 *
 * Deriving the real value would mean reading git commit times for the file
 * that owns each route. That cannot be done cleanly here: this module is
 * evaluated inside the Next build, `child_process` is not available in every
 * build target, and Vercel's default shallow clone does not carry the full
 * history the timestamps would come from. Rather than fake precision, one
 * honest constant is declared below.
 *
 *   ⚠ BUMP `CONTENT_UPDATED` WHEN PAGE COPY ACTUALLY CHANGES.
 *     Not on refactors, not on dependency bumps, not on style tweaks.
 *     Content only. A stale-but-true date costs nothing; a fresh-but-false
 *     one costs the credibility of the signal.
 *
 * ── On priority / changeFrequency ───────────────────────────────
 * Google has stated it ignores both. They are kept because Bing and several
 * AI retrieval crawlers still read them, and because they document the
 * owner's own view of the hierarchy. They are relative ordering, not
 * measurements — do not read precision into the second decimal place.
 *
 * ── On the URL list ─────────────────────────────────────────────
 * Built from the ROUTES table in lib/constants.ts. `Record<RouteKey, …>`
 * below is load-bearing: adding a route to ROUTES without giving it sitemap
 * metadata is a TypeScript error, so a new page cannot silently ship
 * unlisted.
 * ════════════════════════════════════════════════════════════════
 */

/**
 * Fecha de contenido de las páginas que no traen una fecha propia.
 * No es la fecha del build. Se mueve cuando la copia cambia de verdad.
 */
const CONTENT_UPDATED = '2026-12-25'

/** YYYY-MM-DD a partir de una fecha de ficha (año, año-mes o completa). */
function contentDate(value: string | null | undefined): string | undefined {
  if (!value) return undefined
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  if (/^\d{4}-\d{2}$/.test(value)) return `${value}-01`
  if (/^\d{4}$/.test(value)) return `${value}-01-01`
  return undefined
}

/**
 * ── POR QUÉ ESTE SITEMAP SE REVALIDA ──
 * El blog publica un artículo cada martes y cada viernes, y una URL que no
 * está en el sitemap el día que se publica pierde justo la ventana en la que
 * el descubrimiento es más rápido. `revalidate` vive en
 * `app/sitemap.xml/route.ts` (1800 s): esta función solo arma las entradas,
 * y recibe `now` para que un artículo futuro no pueda colarse en una prueba.
 */

type ChangeFrequency = NonNullable<
  MetadataRoute.Sitemap[number]['changeFrequency']
>

interface SitemapMeta {
  changeFrequency: ChangeFrequency
  priority: number
  /** Solo si la ruta cambió después de CONTENT_UPDATED o nació después. */
  lastModified?: string
}

/**
 * Exhaustive by construction — every key of ROUTES must appear.
 *
 * Hierarchy: home, then the four service pages that carry commercial
 * intent, then the hub that routes to them, then trust pages, then legal.
 */
const PAGE_META: Record<RouteKey, SitemapMeta> = {
  home: { changeFrequency: 'weekly', priority: 1.0 },

  // Service pages — the pages a qualified visitor is meant to land on.
  seoTecnico: { changeFrequency: 'monthly', priority: 0.9 },
  desarrolloWeb: { changeFrequency: 'monthly', priority: 0.9 },
  automatizacionIa: { changeFrequency: 'monthly', priority: 0.9 },
  dashboards: { changeFrequency: 'monthly', priority: 0.9 },

  // Hub: distributes authority to the four above.
  services: { changeFrequency: 'monthly', priority: 0.8 },

  // Entity / conversion.
  sobreMi: { changeFrequency: 'monthly', priority: 0.7 },
  contacto: { changeFrequency: 'yearly', priority: 0.7, lastModified: '2026-12-30' },
  agenda: { changeFrequency: 'monthly', priority: 0.7 },
  /* La página de enlaces nació después de CONTENT_UPDATED. */
  enlaces: { changeFrequency: 'monthly', priority: 0.5, lastModified: '2026-12-25' },
  libros: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-29' },
  cursos: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-30' },
  /* 0.8 y no 0.9. Salía empatada con las cuatro páginas de servicio y POR
     ENCIMA de `/es/servicios` (0.8), que es el hub que reparte hacia ellas. Y
     el comentario de esta tabla describe /proyectos como página de CONFIANZA,
     no de conversión — como sus vecinas /premios y /certificaciones, que están
     en 0.6. La tabla y el comentario decían cosas distintas; ahora dicen la
     misma. Sigue por encima de sus vecinas porque además es el hub de las 6
     fichas y de los 18 encargos. */
  casos: { changeFrequency: 'monthly', priority: 0.8 },
  proyectos: { changeFrequency: 'monthly', priority: 0.8 },
  premios: { changeFrequency: 'yearly', priority: 0.6 },
  certificaciones: { changeFrequency: 'yearly', priority: 0.6 },
  cv: { changeFrequency: 'monthly', priority: 0.7 },

  /**
   * El índice del blog cambia cada martes y cada viernes, así que `daily` no
   * es una exageración: es la frecuencia real redondeada hacia arriba. Y su
   * prioridad está por encima de las páginas de confianza porque es la puerta
   * a cien URLs.
   */
  blog: { changeFrequency: 'daily', priority: 0.8 },
  precios: { changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-29' },
  aliados: { changeFrequency: 'monthly', priority: 0.6 },
  industrias: { changeFrequency: 'monthly', priority: 0.7 },
  distribuidores: { changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-30' },
  construccion: { changeFrequency: 'monthly', priority: 0.8 },
  manufactura: { changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-30' },
  logistica: { changeFrequency: 'monthly', priority: 0.8 },
  serviciosProfesionales: { changeFrequency: 'monthly', priority: 0.8 },
  despachosContables: { changeFrequency: 'monthly', priority: 0.8, lastModified: '2026-12-30' },
  salud: { changeFrequency: 'monthly', priority: 0.8 },

  // Legal. Indexable (they are part of a trustworthy business footprint)
  // but they should never outrank anything.
  privacidad: {
    changeFrequency: 'yearly',
    priority: 0.3,
    lastModified: '2026-12-25',
  },
  terminos: {
    changeFrequency: 'yearly',
    priority: 0.3,
    lastModified: '2026-12-25',
  },

  /* La oferta trae su propia fecha: no existía el día de CONTENT_UPDATED, y
     declarar un lastmod anterior a la página es un dato falso. */
  revisionFicha: {
    changeFrequency: 'monthly',
    priority: 0.7,
    lastModified: '2026-10-27',
  },
  /* Tiene entrada porque la tabla es exhaustiva, pero NO se emite: ver
     FUERA_DEL_SITEMAP. */
  revisionFichaGracias: { changeFrequency: 'yearly', priority: 0.1 },
  solucionDespachos: { changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-19' },
  solucionDistribuidoras: { changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-19' },
  solucionManufactura: { changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-19' },
  primeraVersion: { changeFrequency: 'monthly', priority: 0.9, lastModified: '2026-12-19' },
  diagnostico: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-30' },
  prensa: { changeFrequency: 'monthly', priority: 0.6, lastModified: '2026-12-29' },
  manifiesto: { changeFrequency: 'yearly', priority: 0.6, lastModified: '2026-12-29' },
  glosario: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-29' },
  calculadoraExcel: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-29' },
  cfdiExcel: { changeFrequency: 'monthly', priority: 0.7, lastModified: '2026-12-25' },
}

/**
 * Rutas que existen y NO van al sitemap. Hoy una sola: el acuse de la
 * revisión de ficha, que lleva `noindex` — un sitemap que lista una URL con
 * `noindex` le manda a Google dos órdenes contrarias.
 */
const FUERA_DEL_SITEMAP: ReadonlySet<RouteKey> = new Set([
  'revisionFichaGracias',
])

/** Absolute URL for a route in a locale, e.g. https://…/en/technical-seo */
function url(key: RouteKey, locale: Locale): string {
  return `${SITE_CONFIG.url}/${locale}${ROUTES[key][locale]}`
}

/**
 * hreflang cluster for a route. Every URL in the cluster lists every
 * variant *including itself* — a reciprocal, self-referencing set is what
 * Google requires to treat the pages as alternates rather than duplicates.
 * x-default points at Spanish: it is the primary locale.
 */
function alternates(key: RouteKey) {
  return {
    languages: {
      es: url(key, 'es'),
      en: url(key, 'en'),
      'x-default': url(key, 'es'),
    },
  }
}

export function buildSitemapEntries(
  now: number = Date.now()
): MetadataRoute.Sitemap {
  // Iterating ROUTES (not PAGE_META) keeps the emitted order tied to the
  // declaration order in the single source of truth.
  const keys = Object.keys(ROUTES) as RouteKey[]

  /**
   * ── EL BLOG VA APARTE, Y SOLO EN ESPAÑOL ──
   *
   * Antes se emitían LAS DOS entradas del índice —`/es/blog` y `/en/blog`—
   * las dos con el clúster de tres hreflang. Y `/en/blog` redirige. O sea que
   * era el sitemap el que activamente le entregaba a Google una URL que
   * redirige, mientras los 100 artículos del mismo archivo ya estaban bien
   * (solo `/es`, sin alternates). El archivo se contradecía consigo mismo.
   *
   * Los metadatos siguen saliendo de `PAGE_META.blog`, no repetidos a mano:
   * el `Record<RouteKey, SitemapMeta>` sigue siendo exhaustivo y no se abre
   * una segunda fuente de verdad.
   */
  const paginas = keys
    .filter((key) => key !== 'blog' && !FUERA_DEL_SITEMAP.has(key))
    .flatMap((key) =>
      SITE_CONFIG.locales.map((locale) => ({
        url: url(key, locale),
        lastModified: PAGE_META[key].lastModified ?? CONTENT_UPDATED,
        changeFrequency: PAGE_META[key].changeFrequency,
        priority: PAGE_META[key].priority,
        alternates: alternates(key),
      })),
    )

  /* Los publicados se calculan UNA vez: los usan el índice y la lista de
     artículos, y llamar dos veces a `getPublishedPosts()` era pagar el filtro
     de cien entradas por duplicado. */
  const publicados = getPublishedPosts(now)

  const indiceBlog = SITE_CONFIG.locales.map((locale) => ({
    url: url('blog', locale),
    /* El `lastModified` del índice sale del artículo publicado MÁS RECIENTE, no
       de la constante global. El sitemap servido se contradecía en dos entradas
       contiguas: declaraba `/es/blog` con lastmod 2026-08-24 y, tres líneas
       abajo, un artículo de ese mismo índice con lastmod 2026-08-28. El índice
       cambia cada vez que sale un artículo — dos veces por semana durante
       cincuenta semanas— así que su fecha es un dato conocido y no hace falta
       aproximarla. */
    lastModified: publicados.length
      ? publicados
          .map((post) => post.publishedAt.slice(0, 10))
          .sort()
          .at(-1)!
      : CONTENT_UPDATED,
    changeFrequency: PAGE_META.blog.changeFrequency,
    priority: PAGE_META.blog.priority,
    alternates: alternates('blog'),
  }))

  /**
   * ── LAS FICHAS DE PROYECTO ──
   * Doce URLs que responden 200, llevan `index, follow`, canónico
   * autorreferente y el clúster hreflang de tres completo — y no estaban en el
   * sitemap. La ruta es dinámica (`app/[locale]/proyectos/[slug]`), así que el
   * bucle sobre `PAGE_META` no las veía: ese `Record<RouteKey, …>` solo conoce
   * las rutas estáticas.
   *
   * Salen de `getCompanies()`, la misma fuente que pinta /proyectos y que
   * genera `generateStaticParams`, así que una entrada nueva en
   * `data/companies.ts` aparece aquí sola y no puede haber una ficha sin
   * listar ni una URL listada sin ficha.
   *
   * `alternates` sí, y con las tres: al contrario que los artículos del blog,
   * estas páginas EXISTEN en los dos idiomas.
   */
  const fichas = [...getCompanies('es')].flatMap((company) =>
    SITE_CONFIG.locales.map((locale) => ({
      url: `${SITE_CONFIG.url}/${locale}${ROUTES.proyectos[locale]}/${company.slug}`,
      lastModified:
        contentDate(company.endDate) ??
        contentDate(company.startDate) ??
        CONTENT_UPDATED,
      changeFrequency: 'monthly' as ChangeFrequency,
      /* Por debajo del hub (0.9) y del catálogo, por encima de un satélite del
         blog: una ficha es una página de confianza, no una de conversión. */
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          SITE_CONFIG.locales.map((l) => [
            l === 'en' ? 'en' : 'es',
            `${SITE_CONFIG.url}/${l}${ROUTES.proyectos[l]}/${company.slug}`,
          ])
        ),
      },
    }))
  )

  /**
   * ── LOS ARTÍCULOS PUBLICADOS ──
   * Solo los que ya salieron. Listar una URL que devuelve 404 le enseña al
   * crawler a desconfiar del sitemap entero, que es peor que no listarla.
   *
   * El lastModified es la fecha de publicación real del artículo, no la
   * constante global: aquí sí se conoce el dato exacto por URL, así que la
   * precisión es verdadera y no inventada — que es la razón por la que el
   * resto del sitemap usa una constante.
   *
   * Cada artículo existe solo en español. /en/blog es el índice en inglés,
   * que enlaza a /es/blog/{slug}. Listar /en/blog/{slug} como en-US anunciaba
   * una traducción que no existe. hreflang del artículo: es-MX y x-default.
   *
   * La prioridad distingue pillar de satélite porque la arquitectura de
   * clústeres lo distingue: la pillar es la que debe rankear para el término
   * cabecera.
   */
  const articulos = publicados.map((post) => ({
    url: `${SITE_CONFIG.url}/es/blog/${post.slug}`,
    lastModified: (post.updatedAt ?? post.publishedAt).slice(0, 10),
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: post.tipo === 'pillar' ? 0.8 : 0.6,
    alternates: {
      languages: {
        es: `${SITE_CONFIG.url}/es/blog/${post.slug}`,
        'x-default': `${SITE_CONFIG.url}/es/blog/${post.slug}`,
      },
    },
  }))

  const giros = CASE_GROUPS.flatMap((group) =>
    SITE_CONFIG.locales.map((locale) => ({
      url: `${SITE_CONFIG.url}/${locale}${sectorPath(locale, group)}`,
      lastModified: `${Math.max(...group.projects.map((project) => project.year))}-01-01`,
      changeFrequency: 'monthly' as ChangeFrequency,
      priority: 0.7,
      alternates: {
        languages: {
          es: `${SITE_CONFIG.url}/es${sectorPath('es', group)}`,
          en: `${SITE_CONFIG.url}/en${sectorPath('en', group)}`,
          'x-default': `${SITE_CONFIG.url}/es${sectorPath('es', group)}`,
        },
      },
    }))
  )

  /* Las landings SEO existen solo en /es (ver components/sections/seo-landing.tsx). */
  const landings = LANDING_SLUGS.map((slug) => {
    const loc = SITE_CONFIG.url + '/es/' + LANDING_PATH[slug]
    return {
      url: loc,
      lastModified: LANDINGS[slug].updated,
      changeFrequency: 'monthly' as ChangeFrequency,
      priority: 0.9,
      alternates: { languages: { es: loc, 'x-default': loc } },
    }
  })

  /* La ficha del libro. El slug cambia por idioma. */
  const bookUrl = (l: Locale) =>
    `${SITE_CONFIG.url}/${l}${ROUTES.libros[l]}/${bookSlug(l)}`
  const libros = SITE_CONFIG.locales.map((locale) => ({
    url: bookUrl(locale),
    lastModified: '2026-12-29',
    changeFrequency: 'weekly' as ChangeFrequency,
    priority: 0.8,
    alternates: {
      languages: {
        'es-MX': bookUrl('es'),
        en: bookUrl('en'),
        'x-default': bookUrl('es'),
      },
    },
  }))

  return [...paginas, ...libros, ...landings, ...fichas, ...giros, ...indiceBlog, ...articulos]
}

/**
 * El mismo documento que emitía el metadata route de Next
 * (`resolveSitemap`): `loc`, luego los `xhtml:link`, luego `lastmod`,
 * `changefreq` y `priority`. Un `&` suelto invalidaría el XML; las URLs de
 * este sitio no lo traen, y escaparlo no cambia el texto cuando no está.
 */
function xml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function renderSitemapXml(entries: MetadataRoute.Sitemap): string {
  const hasAlternates = entries.some(
    (item) => Object.keys(item.alternates ?? {}).length > 0
  )
  let content = '<?xml version="1.0" encoding="UTF-8"?>\n'
  content += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
  content += hasAlternates
    ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    : '>\n'

  for (const item of entries) {
    content += '<url>\n'
    content += `<loc>${xml(item.url)}</loc>\n`
    const languages = item.alternates?.languages
    if (languages) {
      for (const [language, href] of Object.entries(languages)) {
        if (typeof href === 'string') {
          content += `<xhtml:link rel="alternate" hreflang="${xml(language)}" href="${xml(href)}" />\n`
        }
      }
    }
    if (item.lastModified) {
      const serialized =
        item.lastModified instanceof Date
          ? item.lastModified.toISOString()
          : String(item.lastModified)
      content += `<lastmod>${xml(serialized)}</lastmod>\n`
    }
    if (item.changeFrequency) {
      content += `<changefreq>${item.changeFrequency}</changefreq>\n`
    }
    if (typeof item.priority === 'number') {
      content += `<priority>${item.priority}</priority>\n`
    }
    content += '</url>\n'
  }
  content += '</urlset>\n'
  return content
}
