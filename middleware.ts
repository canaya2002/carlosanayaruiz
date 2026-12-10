import { NextResponse, type NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { SOCIAL_LINKS } from './lib/constants'

const handleI18n = createMiddleware(routing)

/**
 * `/agenda`, `/es/agenda` y `/en/agenda` salen a Cal.com con 307.
 * Solo se reenvían los parámetros `utm_*`. No entra al sitemap.
 */
function agendaRedirect(request: NextRequest): NextResponse | null {
  const path = request.nextUrl.pathname.replace(/\/+$/, '') || '/'
  if (path !== '/agenda' && path !== '/es/agenda' && path !== '/en/agenda') {
    return null
  }
  const dest = new URL(SOCIAL_LINKS.calendar)
  request.nextUrl.searchParams.forEach((value, key) => {
    if (key.startsWith('utm_') && value) dest.searchParams.set(key, value)
  })
  return NextResponse.redirect(dest, 307)
}

export default function middleware(request: NextRequest) {
  return agendaRedirect(request) ?? handleI18n(request)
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
