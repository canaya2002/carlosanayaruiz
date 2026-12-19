import { NextResponse, type NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { BLOG_POSTS } from '@/data/blog'
import { isPublished } from '@/lib/blog-order'

const handleI18n = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  /**
   * /cv, /dashboards y /contacto no negocian idioma: el sitio es México
   * primero y esas tres rutas canónicas son las de /es. 308, no el 307 con
   * el que next-intl manda el resto de las rutas sin prefijo. `/` se deja
   * al middleware de idioma.
   */
  const permanent: Record<string, string> = {
    '/cv': '/es/cv',
    '/dashboards': '/es/dashboards',
    '/contacto': '/es/contacto',
  }
  const target = permanent[pathname]
  if (target) {
    const url = request.nextUrl.clone()
    url.pathname = target
    return NextResponse.redirect(url, 308)
  }

  /**
   * La tarjeta de /en/cases vive en la carpeta `casos`. Sin este rewrite el
   * HTML apuntaba a /en/casos/.../opengraph-image, una ruta que no es la
   * pública. El meta declara /en/cases; aquí esa URL llega al archivo.
   */
  const caseCard = pathname.match(/^\/en\/cases((?:\/[^/]+)?)\/opengraph-image(.*)$/)
  if (caseCard) {
    const url = request.nextUrl.clone()
    url.pathname = `/en/casos${caseCard[1]}/opengraph-image${caseCard[2]}`
    return NextResponse.rewrite(url)
  }

  const match = request.nextUrl.pathname.match(/^\/(es|en)\/blog\/([^/]+)$/)
  if (match) {
    const locale = match[1]
    const slug = match[2]
    const post = BLOG_POSTS.find((row) => row.slug === slug)
    const live = post ? isPublished(post, Date.now()) : false
    if (!live) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/__missing`
      return NextResponse.rewrite(url)
    }
    if (locale === 'en') {
      const url = request.nextUrl.clone()
      url.pathname = `/es/blog/${slug}`
      return NextResponse.redirect(url, 308)
    }
  }
  const response = handleI18n(request)
  if (response.status === 307) {
    const location = response.headers.get('location')
    if (location) {
      const redirectUrl = new URL(location, request.url)
      return NextResponse.redirect(redirectUrl, 308)
    }
  }
  return response
}

/**
 * ════════════════════════════════════════════════════════════════
 * Locale middleware.
 *
 * Signature verified against the installed next-intl (v4.8.x):
 *   createMiddleware(routing: RoutingConfig) => (req: NextRequest) => NextResponse
 * `defineRouting()` in i18n/routing.ts already carries locales,
 * defaultLocale, localePrefix: 'always' and the localised pathnames, so no
 * second options object is needed — and passing one would silently diverge
 * from the routing config the navigation helpers use.
 * ════════════════════════════════════════════════════════════════
 */

export const config = {
  /**
   * The previous matcher was ['/', '/(es|en)/:path*'] — it only ever saw
   * URLs that ALREADY had a locale prefix. An unprefixed request such as
   * /sobre-mi therefore never reached next-intl and 404'd instead of
   * redirecting to /es/sobre-mi. Every inbound link that dropped the prefix
   * (typed URLs, old backlinks, a stray link in a PDF) was a hard 404 and a
   * lost crawl.
   *
   * This matcher inverts the logic: run on everything, then carve out the
   * paths that must never be rewritten.
   *
   * Excluded:
   *   _next      — build output: chunks, CSS, self-hosted fonts, images.
   *                Rewriting these breaks rendering outright.
   *   _vercel    — platform endpoints (Analytics + Speed Insights beacons).
   *   api        — route handlers; a JSON endpoint has no locale.
   *   favicon.ico, icon.svg, robots.txt, sitemap.xml, manifest.webmanifest
   *              — metadata files that must resolve at the ROOT. A locale
   *                redirect here means Google requests /robots.txt, gets a
   *                307 to /es/robots.txt, and treats the site as having no
   *                robots.txt at all. Named literally so the intent is
   *                greppable, even though the dot guard below also covers
   *                them.
   *   .*\..*     — any path containing a dot: every static asset in
   *                /public (*.png, *.jpg, *.svg, *.txt including llms.txt,
   *                *.webmanifest, *.woff2). No real route has a dot.
   *   idea       — prospect mockups under /idea/<slug>. An extensionless
   *                path would otherwise 307 to /es/idea/<slug>. The segment
   *                is excluded exactly (`idea(?:/|$)`), so /ideas still
   *                localises. The file itself is public/idea/<slug>/index.html
   *                and next.config.ts rewrites the clean URL onto it.
   *                X-Robots-Tag is noindex. These URLs stay out of the sitemap.
   *
   * The empty match is allowed, so "/" still hits the middleware and
   * redirects to /es.
   */
  matcher: [
    '/((?!_next|_vercel|api|idea(?:/|$)|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|llms\\.txt|.*\\..*).*)',
  ],
}
