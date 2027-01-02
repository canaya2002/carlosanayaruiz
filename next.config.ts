import createNextIntlPlugin from 'next-intl/plugin'
import type { NextConfig } from 'next'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const isDev = process.env.NODE_ENV === 'development'
/** Vercel preview deployments inject the comment toolbar; production does not. */
const isPreview = process.env.VERCEL_ENV === 'preview'

/**
 * ════════════════════════════════════════════════════════════════
 * CONTENT SECURITY POLICY
 *
 * Built from a list rather than a string literal so each directive can carry
 * the reason it is shaped the way it is. A CSP nobody can reason about gets
 * loosened at the first incident and then never tightened again.
 *
 * What this policy has to survive:
 *   - Next.js' own inline bootstrap (`self.__next_f.push(...)`)
 *   - inline JSON-LD para el grafo de entidad
 *   - next/font, que auto-hospeda Sora + Plus Jakarta Sans en build, así que
 *     las fuentes son same-origin
 *   - Vercel Analytics + Speed Insights
 * ════════════════════════════════════════════════════════════════
 */

/** Vercel Analytics / Speed Insights loader. Same-origin on Vercel via
 *  /_vercel/*, this host in dev and on non-Vercel hosting. */
const VERCEL_SCRIPTS = 'https://va.vercel-scripts.com'
/** Legacy Web Vitals collection endpoint still used by some SDK versions. */
const VERCEL_VITALS = 'https://vitals.vercel-insights.com'
/** GTM loader, gtag.js, and the GA4 collect endpoint. */
const GOOGLE_TAG = 'https://www.googletagmanager.com'
const GOOGLE_ANALYTICS = 'https://www.google-analytics.com'
const GOOGLE_ANALYTICS_REGION = 'https://region1.google-analytics.com'
/** TikTok Pixel — events.js loader and beacon endpoints. */
const TIKTOK_PIXEL = 'https://analytics.tiktok.com'
/** Meta Pixel CAR_Web_Pixel — fbevents.js loader and event endpoint. */
const META_PIXEL_SCRIPT = 'https://connect.facebook.net'
const META_PIXEL_ENDPOINT = 'https://www.facebook.com'
const TIKTOK_CONNECT = [
  'https://*.tiktok.com',
  'https://*.tiktokw.us',
] as const

/**
 * GA4 también manda el hit a DoubleClick, y los regionales no son solo
 * region1. Sin estos orígenes el collect se bloquea y Lighthouse marca
 * Best Practices. Los tres de Google Ads entran el 15 de diciembre.
 */
const GOOGLE_ADS = [
  'https://www.googleadservices.com',
  'https://googleads.g.doubleclick.net',
  'https://www.google.com',
] as const
const GOOGLE_COLLECT = [
  'https://stats.g.doubleclick.net',
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
  'https://analytics.google.com',
] as const

/**
 * Ya no hay endpoints de Firebase.
 *
 * El sitio tenía Firestore para el formulario de contacto y el newsletter, y
 * el CSP abría `*.googleapis.com`, `*.firebaseio.com`, `*.firebaseapp.com` y
 * sus variantes `wss://`. Al quitar la base de datos, `connect-src` se cierra
 * a lo propio más la telemetría de Vercel — bastante más estrecho, y ya no hay
 * comodines de subdominio de terceros por los que se pueda exfiltrar nada.
 *
 * Si algún día vuelve un backend de formularios, el endpoint concreto se añade
 * aquí. Nunca un comodín.
 */

const scriptSrc = [
  "'self'",
  /**
   * ⚠ 'unsafe-inline' ES INTENCIONAL, Y ES EL PUNTO DÉBIL DE ESTA POLÍTICA.
   *
   * Next.js emite su propio payload de hidratación en un <script> inline, y
   * el grafo JSON-LD también va inline. (El script de arranque de tema que
   * antes justificaba esto ya no existe: el modo oscuro se eliminó.) Las
   * alternativas son:
   *
   *   (a) a per-request nonce, generated in middleware.ts, forwarded on a
   *       request header, read back with `headers()` in the layout and
   *       applied to every inline script. `headers()` opts the route out of
   *       static rendering, so this would turn a fully static, CDN-cached
   *       bilingual site into a dynamically rendered one on every request —
   *       paying real TTFB and Core Web Vitals cost for a hardening step
   *       whose realistic threat here is small: el sitio no tiene cuentas,
   *       ni sesión, ni superficie autenticada, ni base de datos.
   *
   *   (b) 'strict-dynamic' with hashes — Next does not publish stable
   *       hashes for its bootstrap, so this breaks on any Next upgrade.
   *
   * Note that a browser ignores 'unsafe-inline' entirely once a nonce or
   * hash is present, so (a) cannot be introduced halfway: the day nonce
   * plumbing lands, this token must be removed in the same change or the
   * policy silently reverts to permissive.
   *
   * What this CSP still buys with 'unsafe-inline' present: script-src is
   * host-restricted, so an injected `<script src="//evil.tld">` is blocked;
   * object-src/base-uri/form-action close off the classic non-script
   * injection vectors; and connect-src stops exfiltration to an arbitrary
   * origin even if a payload does execute.
   */
  "'unsafe-inline'",
  // Meshopt and the Basis KTX2 transcoder compile WebAssembly. This token
  // allows that compile and does not allow eval of JavaScript strings.
  "'wasm-unsafe-eval'",
  VERCEL_SCRIPTS,
  GOOGLE_TAG,
  ...GOOGLE_ADS,
  'https://app.cal.com',
  TIKTOK_PIXEL,
  META_PIXEL_SCRIPT,
  // webpack/Turbopack dev use eval-based source maps and HMR. Never shipped.
  ...(isDev ? ["'unsafe-eval'"] : []),
  ...(isPreview ? ['https://vercel.live'] : []),
]

const CSP_DIRECTIVES: Record<string, string[]> = {
  // Everything not named below is same-origin only.
  'default-src': ["'self'"],
  'script-src': scriptSrc,
  // Tailwind's runtime-injected styles and Next's inline <style> for
  // critical CSS both require this. There is no nonce path for style-src
  // that Next supports, and style injection is not a code-execution vector.
  'style-src': ["'self'", "'unsafe-inline'"],
  // next/font self-hosts, so fonts are same-origin. data: covers any inlined
  // face in third-party CSS.
  'font-src': ["'self'", 'data:'],
  // 'self' covers /public and the generated opengraph-image routes; blob:
  // and data: cover canvas/inline SVG. https: is kept so an inline social
  // badge or a future CDN asset cannot blank the page — images are not an
  // execution vector.
  'img-src': ["'self'", 'data:', 'blob:', ...GOOGLE_ADS, 'https:'],
  'connect-src': [
    "'self'",
    VERCEL_SCRIPTS,
    VERCEL_VITALS,
    GOOGLE_TAG,
    GOOGLE_ANALYTICS,
    GOOGLE_ANALYTICS_REGION,
    ...GOOGLE_COLLECT,
    ...GOOGLE_ADS,
    TIKTOK_PIXEL,
    ...TIKTOK_CONNECT,
    META_PIXEL_SCRIPT,
    META_PIXEL_ENDPOINT,
    // HMR websocket. `'self'` should already cover ws:// on a matching
    // host/port, but browser behaviour there has been inconsistent enough
    // that it is not worth debugging a broken dev server over. Dev only.
    ...(isDev ? ['ws://localhost:*', 'ws://127.0.0.1:*'] : []),
    ...(isPreview ? ['https://vercel.live', 'wss://*.pusher.com'] : []),
  ],
  'media-src': ["'self'"],
  'manifest-src': ["'self'"],
  // Next can instantiate workers from a blob URL.
  'worker-src': ["'self'", 'blob:'],
  // Nothing on this site embeds a third party. The preview toolbar does.
  'frame-src': isPreview
    ? ["'self'", 'https://vercel.live', 'https://cal.com', 'https://app.cal.com', GOOGLE_TAG, ...GOOGLE_ADS]
    : ["'self'", 'https://cal.com', 'https://app.cal.com', GOOGLE_TAG, ...GOOGLE_ADS],
  // No Flash/Java/applets, ever.
  'object-src': ["'none'"],
  // Stops an injected <base> from re-pointing every relative URL.
  'base-uri': ["'self'"],
  // Ya no hay envío de formularios a ningún servidor. 'self' impide que una
  // inyección apunte un <form> a un host externo.
  'form-action': ["'self'"],
  // The CSP-native equivalent of X-Frame-Options: DENY, which is kept below
  // for older browsers that do not honour frame-ancestors.
  'frame-ancestors': ["'none'"],
}

const CSP = [
  ...Object.entries(CSP_DIRECTIVES).map(
    ([directive, values]) => `${directive} ${values.join(' ')}`,
  ),
  // Valueless directive: rewrites any stray http:// subresource to https://
  // rather than letting it fail as mixed content.
  'upgrade-insecure-requests',
].join('; ')

/**
 * Long-lived caching for the handful of unhashed static files that are
 * requested on nearly every page view.
 *
 * ⚠ These filenames are NOT content-hashed. `immutable` tells the browser
 * never to revalidate for a year, so replacing one of these assets in place
 * will not reach a returning visitor. To change any of them, ship a NEW
 * FILENAME and update the reference (lib/constants.ts SEO_IMAGES for the
 * headshot, app/manifest.ts + app/[locale]/layout.tsx for the icons).
 */
const IMMUTABLE_ASSETS = [
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/carlos-anaya-ruiz.jpg',
  /**
   * ── LOS DOS RETRATOS, LAS 99 PORTADAS Y LOS 8 CERTIFICADOS ──
   *
   * Faltaban, y `minimumCacheTTL` NO lo arreglaba: para una imagen local,
   * `/_next/image` HEREDA el `cache-control` del archivo de origen. Como
   * `public/` se sirve con `max-age=0, must-revalidate`, la variante optimizada
   * salía igual — medido en producción: `x-vercel-cache: HIT` con `age: 16` (el
   * CDN sí la cacheaba) y `cache-control: public, max-age=0, must-revalidate`
   * hacia el navegador, que no podía reusarla ni un segundo.
   *
   * Es seguro por la misma convención que ya rige para los cinco de arriba y
   * que este archivo documenta: una imagen no se reemplaza en su sitio, se
   * cambia de NOMBRE. Las portadas del blog llevan el slug del artículo y los
   * certificados el del curso, así que el nombre ya es su contenido.
   */
  '/carlos-anaya-ruiz-bn.webp',
  '/carlos-anaya-ruiz-retrato.webp',
  '/carlos-anaya-ruiz-estudio-hd.webp',
  '/carlos-anaya-ruiz-estudio-perfil.webp',
  '/carlos-anaya-ruiz-estudio-hombros-hd.webp',
  '/carlos-anaya-ruiz-estudio-hombros-640.avif',
  '/carlos-anaya-ruiz-estudio-hombros-851.avif',
  '/carlos-anaya-ruiz-estudio-hd.avif',
  '/blog/:slug+',
  '/credenciales/:slug+',
]

const nextConfig: NextConfig = {
  // Removes `X-Powered-By: Next.js` — free version disclosure, no benefit.
  poweredByHeader: false,

  /**
   * Maquetas en /idea/<slug>. Next, con `trailingSlash: false`, responde
   * 308 de `/:path+/` a `/:path+` ANTES del middleware y de los rewrites.
   * Sin apagarlo, `/idea/<slug>/` nunca puede ser un 200.
   *
   * Apagado el redirect interno, los dos de abajo lo reponen para todo
   * path que no empiece por `/idea/`, con el mismo 308 permanente. `/es/`,
   * `/sobre-mi/` y el resto siguen normalizando igual.
   *
   * En el cliente, los `<Link>` dejan de recortar la barra. Ninguno de
   * este sitio la lleva (el único href con barra es `/`), así que la
   * navegación no cambia.
   */
  skipTrailingSlashRedirect: true,

  /**
   * `next dev` y `next build` comparten `.next` y se pisan: con el server de
   * desarrollo levantado, un build lo tumba o se corrompe.
   *
   * Esto permite darle al build su propio directorio sin apagar nada:
   *
   *   NEXT_DIST_DIR=.next-build npx next build
   *
   * Sin la variable el comportamiento es exactamente el de siempre.
   */
  distDir: process.env.NEXT_DIST_DIR ?? '.next',

  /**
   * DOS MÓDULOS QUE EL NAVEGADOR DESCARGABA Y NO USABA. Los dos alias valen
   * SOLO para el bundle del navegador (`browser`); el servidor no cambia.
   *
   * Medido con Lighthouse móvil en /es (2026-11): `legacy-javascript` marcaba
   * 14 KiB y `unused-javascript` 26 KiB, todo en el chunk de React DOM.
   */
  turbopack: {
    resolveAlias: {
      /**
       * ── LOS POLYFILLS QUE NINGÚN NAVEGADOR OBJETIVO NECESITA ──
       * `next/dist/client/app-globals.js` importa SIEMPRE
       * `../build/polyfills/polyfill-module` (trimStart/End,
       * Symbol#description, flat, flatMap, Promise#finally, fromEntries, at,
       * hasOwn, URL.canParse), sin mirar el `browserslist`. Por eso fijar un
       * browserslist moderno NO los quitaba: el objetivo por defecto de Next 16
       * ya es Chrome/Edge/Firefox 111 y Safari 16.4, y aun así viajaban.
       * `false` resuelve el import a un módulo vacío.
       *
       * Y por eso NO hay `browserslist` en package.json. Se midió con
       * `chrome/edge/firefox >= 111, safari/ios_saf >= 16.4`: la hoja de estilos
       * sale idéntica y los chunks de JS del mismo tamaño, con la única
       * diferencia de los ids de las Server Actions, que cambian en cada build.
       * Declararlo no hace nada aquí y daría a entender que gobierna los
       * polyfills, que es justo lo que no hace.
       *
       * Es seguro porque todos esos métodos existen en ese objetivo por
       * defecto de Next, salvo `URL.canParse` (Chrome 120, Safari 17), y ningún
       * código de cliente lo llama: el único uso dentro de Next es el
       * hot-reloader de desarrollo. Si algún día uno lo necesita, el arreglo es
       * `new URL` dentro de un try, no devolver todos los polyfills.
       *
       * La clave es la petición RELATIVA tal como la escribe Next. Si una
       * versión nueva la renombra, el alias deja de casar EN SILENCIO y los
       * polyfills vuelven (no se rompe nada: solo regresa el aviso). Se
       * comprueba después de un build con
       *   grep -l 'Array.prototype.flatMap' .next/static/chunks/*.js
       * que no debe devolver nada. Antes del alias devolvía el chunk de React
       * DOM.
       */
      '../build/polyfills/polyfill-module': { browser: false },

      /**
       * ── EL PARSER DE ICU NO VIAJA AL CLIENTE ──
       * `NextIntlClientProvider` y el `Link` de next-intl importan `use-intl`,
       * que importa `intl-messageformat` y sus dos parsers: ~31 kB sin
       * comprimir en las quince páginas. En el cliente no se usaba NUNCA:
       * `formatMessage` devuelve tal cual una cadena sin argumentos ni sintaxis
       * ICU, y las cinco del cliente (`nav`, `a11y`, `services`, `footer`,
       * `language`) lo son todas.
       *
       * `format-only` es la variante que el propio next-intl usa con
       * `messages.precompile`, y con una cadena hace exactamente lo mismo:
       * devolverla. La diferencia es que NO sabe interpolar `{valor}`.
       * `assertPlainClientMessages` en `app/[locale]/layout.tsx` hace que el
       * build falle si un namespace de cliente gana una cadena con sintaxis ICU,
       * en vez de pintar las llaves literales en producción.
       */
      'use-intl/format-message': {
        browser: 'use-intl/format-message/format-only',
      },
    },
  },

  /**
   * Transiciones de ruta con la View Transitions API nativa.
   *
   * Es la pieza que hace que navegar se sienta continuo en vez de un corte
   * seco entre pantallas, y cuesta 0 KB: el runtime ya viaja dentro de React
   * 19, que la app envía de todas formas. La referencia del brief
   * (dennissnellenberg.com) resuelve lo mismo cargando Barba.js, que es una
   * dependencia entera para algo que la plataforma ya trae.
   *
   * La coreografía vive en `app/globals.css`, bajo `::view-transition-*`, y
   * entera dentro de `prefers-reduced-motion: no-preference`.
   *
   * ⚠ Ya NO lleva `experimental.viewTransition`. Desde Next 16.4 las View
   * Transitions funcionan en el App Router sin configuración y la bandera
   * salió del tipo `ExperimentalConfig`: dejarla rompe `tsc`.
   */

  /**
   * lib/og.tsx reads its fonts from a path built at runtime
   * (`path.join(process.cwd(), 'assets', 'fonts')`). Next's file tracing works
   * by static analysis, so it cannot see that path and will not bundle the
   * files.
   *
   * ⚠ CORRECCIÓN MEDIDA: la versión anterior de esta nota afirmaba que «every
   * OG route is prerendered by generateStaticParams». Es FALSO — ninguna de las
   * 17 lo está. El manifiesto del build las lista en `dynamicRoutes` con
   * `fallback: null`, así que cada tarjeta se genera en su PRIMERA PETICIÓN,
   * en runtime, con el cwd del entorno serverless.
   *
   * O sea que esta declaración no es una red de seguridad para un futuro
   * hipotético: es lo único que hace que las tarjetas sociales funcionen hoy.
   * Quitarla las rompe todas de inmediato.
   */
  outputFileTracingIncludes: {
    '/[locale]/opengraph-image': ['./assets/fonts/**', './assets/portraits/**'],
    '/[locale]/**/opengraph-image': ['./assets/fonts/**', './assets/portraits/**'],

    /**
     * EL CUERPO DE LOS ARTÍCULOS.
     *
     * Las páginas del blog leen su markdown de `content/blog/*.md` en tiempo
     * de ejecución, y tienen que poder hacerlo: el calendario publica un
     * artículo cada martes y viernes, así que una página que se generó como
     * 404 en el build se regenera por ISR el día que le toca. Sin estos
     * archivos en el bundle de servidor, esa regeneración fallaría al leer el
     * archivo y el artículo no saldría nunca.
     *
     * Es exactamente la misma clase de trampa que las fuentes de arriba, y
     * aquí sí está activa desde el primer día, no en potencia.
     */
    '/[locale]/blog/[slug]': ['./content/blog/**'],
    '/[locale]/blog': ['./content/blog/**'],
    '/feed.xml': ['./content/blog/**'],
    '/api/cron/publicar': ['./content/blog/**'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 95],
    /**
     * Un año de caché en el navegador y en el CDN.
     *
     * Sin esto, toda respuesta de `/_next/image` salía con
     * `cache-control: public, max-age=0, must-revalidate` y sin `etag`: el
     * navegador no podía reusar una imagen ni un segundo, así que cada visita
     * repetida volvía a descargar el retrato del héroe, la foto en blanco y
     * negro, las 99 portadas del blog y los 8 certificados.
     *
     * Es seguro porque la URL de `/_next/image` lleva el id del despliegue: un
     * deploy nuevo cambia la URL e invalida la caché sola. Nada queda pegado.
     */
    minimumCacheTTL: 31536000,
    /**
     * `remotePatterns` is deliberately absent. It previously allowed
     * { protocol: 'https', hostname: '**' }, which turns /_next/image into
     * an open image proxy: anyone could pass any URL on the internet through
     * this domain's optimizer, consuming the account's transformation quota
     * and laundering third-party content through carlosanayaruiz.com. Every
     * image on this site lives in /public or is generated by an
     * opengraph-image route, so no remote host needs to be allowed at all.
     * If one ever does, add that exact hostname — never a wildcard.
     */
  },

  async redirects() {
    return [
      /**
       * URL legacy sin prefijo de idioma. El middleware de next-intl ya
       * mandaba /casos a /es/casos, pero con 308. El 301 consolida la
       * señal en la ruta canónica. /es/casos y /en/cases siguen en 200:
       * el source no lleva locale.
       */
      {
        source: '/casos',
        destination: '/es/casos',
        statusCode: 301,
      },
      {
        source: '/casos/:path*',
        destination: '/es/casos/:path*',
        statusCode: 301,
      },
      // Alias /es/nosotros y /nosotros -> /es/sobre-mi (página oficial de la firma y equipo)
      {
        source: '/es/nosotros',
        destination: '/es/sobre-mi',
        permanent: true,
      },
      {
        source: '/nosotros',
        destination: '/es/sobre-mi',
        permanent: true,
      },
      // Ronda 7: la landing de Python deja «freelance» en la URL. 301 permanente.
      {
        source: '/es/desarrollador-python-freelance',
        destination: '/es/desarrollador-python',
        statusCode: 301,
      },
      {
        source: '/en/desarrollador-python-freelance',
        destination: '/es/desarrollador-python',
        statusCode: 301,
      },
      {
        source: '/desarrollador-python-freelance',
        destination: '/es/desarrollador-python',
        statusCode: 301,
      },
      // La ficha indexada con el nombre del despacho. El slug vigente no lo
      // lleva. 308, y Next conserva la query (utm, gclid) en el Location.
      {
        source: '/en/projects/law-offices-manuel-solis',
        destination: '/en/projects/despacho-inmigracion-eeuu',
        permanent: true,
      },
      {
        source: '/en/proyectos/law-offices-manuel-solis',
        destination: '/en/projects/despacho-inmigracion-eeuu',
        permanent: true,
      },
      {
        source: '/es/proyectos/law-offices-manuel-solis',
        destination: '/es/proyectos/despacho-inmigracion-eeuu',
        permanent: true,
      },
      {
        source: '/es/projects/law-offices-manuel-solis',
        destination: '/es/proyectos/despacho-inmigracion-eeuu',
        permanent: true,
      },
      // Los empleadores ya no se nombran (ronda 5): cada ficha vieja consolida
      // en su slug genérico, en UN salto y ya con el segmento de cada idioma
      // (`/es/proyectos/…`, `/en/projects/…`), sin pasar por el middleware.
      // Los `source` llevan el nombre a propósito: no se sirven en HTML.
      // Blacknel ya no se presenta en el sitio (ronda 5): su ficha consolida
      // en el listado de proyectos.
      {
        source: '/es/:seg(proyectos|projects)/blacknel',
        destination: '/es/proyectos',
        permanent: true,
      },
      {
        source: '/en/:seg(proyectos|projects)/blacknel',
        destination: '/en/projects',
        permanent: true,
      },
      ...(
        [
          ['amazon', 'empresa-tecnologica-multinacional'],
          ['wan-hai-lines', 'naviera-internacional'],
          ['ibm', 'multinacional-tecnologia'],
        ] as const
      ).flatMap(([old, slug]) => [
        {
          source: `/es/:seg(proyectos|projects)/${old}`,
          destination: `/es/proyectos/${slug}`,
          permanent: true,
        },
        {
          source: `/en/:seg(proyectos|projects)/${old}`,
          destination: `/en/projects/${slug}`,
          permanent: true,
        },
      ]),
      {
        source: '/:locale(es|en)/proyectos/master-loyalty-group',
        destination: '/:locale/proyectos',
        permanent: true,
      },
      {
        source: '/:locale(es|en)/projects/master-loyalty-group',
        destination: '/:locale/projects',
        permanent: true,
      },
      // /links universal (bio links en todas las redes) → /es/enlaces
      {
        source: '/links',
        destination: '/es/enlaces',
        permanent: true,
      },
      // /en/enlaces viejo → /en/links (nuevo segmento EN)
      {
        source: '/en/enlaces',
        destination: '/en/links',
        permanent: true,
      },
      // Alias fundador → sobre-mi
      {
        source: '/es/fundador',
        destination: '/es/sobre-mi',
        permanent: true,
      },
      {
        source: '/en/founder',
        destination: '/en/about',
        permanent: true,
      },
      // Alias trayectoria → cv
      {
        source: '/es/trayectoria',
        destination: '/es/cv',
        permanent: true,
      },
      // «Recursos» volvió a llamarse «Libros»: las URLs viejas consolidan aquí.
      {
        source: '/es/recursos',
        destination: '/es/libros',
        permanent: true,
      },
      {
        source: '/en/resources',
        destination: '/en/books',
        permanent: true,
      },
      {
        source: '/:seg((?!idea/)[^/]+)/',
        destination: '/:seg',
        permanent: true,
      },
      {
        source: '/:first((?!idea/)[^/]+)/:rest+/',
        destination: '/:first/:rest+',
        permanent: true,
      },
    ]
  },

  /**
   * `public/` no sirve el índice de un directorio. `/idea/<slug>` (y con
   * barra) reescribe al `index.html` de esa carpeta. Una maqueta nueva es
   * solo `public/idea/<slug>/index.html`. Un array aquí es `afterFiles`:
   * un archivo real (el propio index.html, el README) gana y no se reescribe.
   */
  async rewrites() {
    return [
      {
        source: '/idea/:slug',
        destination: '/idea/:slug/index.html',
      },
    ]
  },

  async headers() {
    return [
      {
        // Cubre /idea, /idea/ y cualquier archivo debajo. No casa con /ideas.
        source: '/idea/:path+',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        // Imágenes de publicaciones en redes (alojadas aquí para Postiz). No indexar.
        source: '/redes/:path+',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/:path(demo-[^/]+)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/:locale(es|en)/:path(demo-[^/]+)',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: CSP },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          // Blocks Adobe/Flash cross-domain policy files from being honoured.
          // Legacy, but zero-cost and still flagged by security scanners.
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          /**
           * Severs the window.opener relationship, so a page this site opens
           * (or that opens it) cannot reach into this document. Safe here
           * because nothing uses an OAuth popup — Firebase is Firestore-only.
           * If Firebase Auth popup sign-in is ever added, this must become
           * `same-origin-allow-popups` or the popup callback will hang.
           */
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
      ...IMMUTABLE_ASSETS.map((source) => ({
        source,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      })),
    ]
  },
}

export default withNextIntl(nextConfig)
