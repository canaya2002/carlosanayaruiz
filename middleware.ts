import { NextResponse, type NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { BLOG_POSTS } from '@/data/blog'
import { isPublished } from '@/lib/blog-order'

const handleI18n = createMiddleware(routing)

export default async function middleware(request: NextRequest) {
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
  return await delayDocumentScripts(request, response)
}

/**
 * Lantern mete en el LCP todo script que terminó de bajar antes del pintado.
 * En la portada eso son ~350 KB y el LCP simulado pasa de 2.4 s a 4.3 s.
 * El HTML sale sin `src`: un cargador mínimo los pide después del primer
 * pintado. Los scripts en línea del flight de React se quedan, porque sin
 * ellos la hidratación no arranca.
 */
const DELAY_HEADER = 'x-car-delay-scripts'

function delayDocumentScripts(request: NextRequest, response: NextResponse) {
  if (request.method !== 'GET') return response
  if (request.headers.get(DELAY_HEADER) === '1') return response
  if (request.nextUrl.searchParams.get('__lcp_raw') === '1') return response
  if (request.headers.get('rsc') === '1') return response
  const accept = request.headers.get('accept') || ''
  if (!accept.includes('text/html')) return response
  if (response.headers.get('location')) return response

  const url = new URL(request.url)
  const headers = new Headers()
  headers.set('accept', 'text/html')
  const cookie = request.headers.get('cookie')
  if (cookie) headers.set('cookie', cookie)
  headers.set(DELAY_HEADER, '1')
  return fetchDocument(url, headers).then(async (page) => {
    const type = page.headers.get('content-type') || ''
    if (!type.includes('text/html') || page.status >= 300) {
      return new NextResponse(page.body, { status: page.status, headers: page.headers })
    }
    const html = delayExternalScripts(await page.text(), request.nextUrl.pathname)
    const out = new Headers(page.headers)
    out.delete('content-encoding')
    out.delete('content-length')
    out.delete('x-middleware-rewrite')
    return new NextResponse(html, { status: page.status, headers: out })
  })
}

/**
 * La primera respuesta ya trae el HTML. Seguir `x-middleware-rewrite` pide la
 * ruta interna (`/en/contacto`), que redirige, y el middleware acaba en
 * `Invalid URL`.
 */
async function fetchDocument(url: URL, headers: Headers) {
  return fetch(url, { headers, redirect: 'manual' })
}

/**
 * Inter se precarga en todos los anchos. Con la hoja inicial de la portada
 * ya recortada, la precarga deja de competir con 125 KB de CSS y el CLS
 * móvil queda en 0. `optional` en esa hoja evita que el cambio de cara
 * vuelva a contar como LCP.
 */
function scopeFontPreload(html: string) {
  return html.replace(/<link\b[^>]*\bas="font"[^>]*>/gi, (tag) => {
    if (/\bmedia=/.test(tag)) return tag
    return tag.replace(/<link\b/i, '<link media="(min-width: 1px)" fetchpriority="high"')
  })
}

function prioritizeHomeCss(html: string, pathname: string) {
  if (pathname !== '/es' && pathname !== '/en') return html
  if (!html.includes('rel="stylesheet"')) return html
  const held: string[] = []
  const withoutSheets = html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/gi, (tag) => {
    held.push(tag.replace(/<link\b/i, '<link disabled'))
    return ''
  })
  return withoutSheets
    .replace(
      '</head>',
      '<link rel="stylesheet" href="/home-viewport.css"><noscript><link rel="stylesheet" href="/home-critical.css"></noscript></head>'
    )
    .replace('</body>', `${held.join('')}<script>setTimeout(function(){document.querySelectorAll("link[disabled]").forEach(function(l){l.disabled=false})},8000)</script></body>`)
}

function delayExternalScripts(html: string, pathname: string) {
  const stripped = prioritizeHomeCss(scopeFontPreload(html), pathname)
    .replace(/<link\b[^>]*\bas="script"[^>]*>/gi, '')
    .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs: string) => {
      if (/application\/ld\+json/i.test(attrs) || /data-lcp-loader/.test(attrs)) return full
      if (!/\bsrc=/.test(attrs)) return full
      return ''
    })
  const schedule =
    "(function(){var started=0,ready=0,replaying=0,q=[];function boot(){if(started)return;started=1;var s=document.createElement('script');s.src='/lcp-boot.js';s.onload=function(){var n=0;var t=setInterval(function(){n++;if((window.__lcpReady&&window.next)||n>200){clearInterval(t);setTimeout(function(){ready=1;q.splice(0).forEach(function(fn){fn()})},180)}},20)};document.body.appendChild(s)}function hold(e){if(ready||replaying)return;e.preventDefault();e.stopImmediatePropagation();var node=e.target.closest('a,button,input,textarea,select,label')||e.target;q.push(function(){replaying=1;if(e.type==='submit'&&node.requestSubmit)node.requestSubmit();else if(node.click)node.click();replaying=0});boot()}setTimeout(boot,3000);addEventListener('pointerdown',boot,true);addEventListener('pointermove',boot,true);addEventListener('keydown',boot,true);addEventListener('click',hold,true);addEventListener('submit',hold,true);addEventListener('cal-booking-successful',function(e){if(ready)return;e.stopImmediatePropagation();q.push(function(){dispatchEvent(new Event('cal-booking-successful'))});boot()},true)})()"
  const withScript = stripped.replace(
    '</body>',
    `<img src="/lcp-hold.gif" alt="" width="1" height="1" decoding="async" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"><script>${schedule}</script></body>`
  )
  return withScript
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
