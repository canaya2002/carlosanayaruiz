import { Tilt } from '@/components/interactive/tilt'
import { Spotlight } from '@/components/acme/spotlight'
import type { Metadata, Viewport } from 'next'
import { FONT_VARS } from '@/lib/fonts'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CookieNotice } from '@/components/layout/cookie-notice'
import {
  SITE_CONFIG,
  getSiteConfig,
  SEARCH_VERIFICATION,
  PALETTE_HEX,
} from '@/lib/constants'
import { generateLayoutGraph } from '@/lib/schema'
import { routing } from '@/i18n/routing'
import { Locale } from '@/data/types'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'
import { StickyAgenda } from '@/components/agenda-cta'
import { ScrollToTop } from '@/components/layout/scroll-to-top'
import { MotionRoot } from '@/components/motion/root'
import { FxRoot } from '@/components/motion/fx-root'
import { OffscreenPause } from '@/components/motion/offscreen-pause'
import { FaqAutoOpen } from '@/components/motion/faq-auto'
import { RouteFinish } from '@/components/visuals/route-finish'
import { PageBento } from '@/components/visuals/bento'
import { PageJourney } from '@/components/visuals/page-journey'
import { VibeStage } from '@/components/vibe/stage'
import { GoogleTags } from '@/components/analytics/google-tags'
import { GA_ID, GTM_ID, META_PIXEL_ID } from '@/lib/measure-ids'
import { RouteViews } from '@/components/analytics/route-views'
import { ConversionClicks } from '@/components/analytics/conversion-clicks'
import { Attribution } from '@/components/analytics/attribution'
import { TikTokPixel } from '@/components/analytics/tiktok-pixel'
import { TikTokEvents } from '@/components/analytics/tiktok-events'
import { MetaPixel } from '@/components/analytics/meta-pixel'
import { MetaEvents } from '@/components/analytics/meta-events'

/**
 * ════════════════════════════════════════════════════════════════
 * TRES CARAS, TRES ROLES — el sistema «Papel Ahumado»
 *
 * Las tres son GRATUITAS y son la elección definitiva, no un sustituto: se
 * descartó comprar GT Pressura y Arlt.
 *
 * Y no es una renuncia. Archivo la dibujó Omnibus-Type expresamente para
 * REPRODUCCIÓN IMPRESA —viene de las góticas americanas de periódico, hechas
 * para sobrevivir a una impresión mala—, que es exactamente la tesis de este
 * sitio. GT Pressura persigue ese mismo carácter industrial; Archivo lo tiene
 * de origen.
 *
 * Chivo Mono es de la MISMA CASA, así que las dos están dibujadas para
 * convivir: mismos ejes, mismo esqueleto, misma altura de x. Eso es algo que
 * dos familias de foundries distintas casi nunca dan, y aquí importa porque
 * la oposición máquina/humano es el concepto.
 *
 * Acreditar a una foundry de Buenos Aires en un sitio hecho desde Ciudad de
 * México es una posición, no un ahorro.
 *
 * El sitio NO nombra ninguna de estas variables directamente: todo apunta a
 * `--face-display`, `--face-mono` y `--face-human` en globals.css.
 *
 * Las tres se declaran en `lib/fonts.ts` y NO aquí: `app/not-found.tsx` también
 * renderiza un documento completo, y declararlas dos veces hacía que el build
 * emitiera dos hojas de fuentes idénticas, las dos precargadas en todas las
 * rutas. Ahí está también medido por qué el subset es `latin` a secas.
 * ════════════════════════════════════════════════════════════════
 */


export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

/**
 * EL CLIENTE SOLO RECIBE CADENAS PLANAS — y si no, el build falla.
 *
 * En el navegador, `use-intl/format-message` está sustituido por `format-only`
 * (ver `turbopack.resolveAlias` en next.config.ts): así el parser de ICU no
 * viaja a las quince páginas. `format-only` devuelve una cadena tal cual, igual
 * que el formateador completo con una cadena sin sintaxis; pero NO interpola.
 * Una cadena de cliente con `{nombre}` saldría con las llaves literales, en
 * silencio y solo en el navegador.
 *
 * La expresión es la misma con la que use-intl decide si una cadena necesita
 * compilarse (`getPlainMessage`). Si alguna de un namespace de cliente la
 * cumple, se lanza durante el prerender: el error sale en `next build`, no en
 * producción. El arreglo es pasar ese texto ya resuelto como prop desde un
 * componente de servidor, como hace el boletín.
 */
const NEEDS_ICU = /'[{}<#|']|[<{]/

function assertPlainClientMessages(value: unknown, path: string): void {
  if (typeof value === 'string') {
    if (NEEDS_ICU.test(value)) {
      throw new Error(
        `La cadena de cliente «${path}» usa sintaxis ICU (${JSON.stringify(value)}). ` +
          'En el navegador no se interpola: ver assertPlainClientMessages en app/[locale]/layout.tsx.'
      )
    }
    return
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assertPlainClientMessages(child, `${path}.${key}`)
    }
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Nunca bloquear el zoom (WCAG 1.4.4).
  maximumScale: 5,
  /**
   * Un solo valor: el sitio tiene un solo tema. Antes había dos entradas con
   * `prefers-color-scheme` y eso era justamente el problema — quien tuviera
   * el sistema en oscuro recibía una versión casi negra.
   */
  themeColor: PALETTE_HEX.light.ground,
  colorScheme: 'dark',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const config = getSiteConfig(locale as Locale)

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: config.title,
      template: '%s | Carlos Anaya Ruiz',
    },
    description: config.description,
    applicationName: SITE_CONFIG.name,
    authors: [{ name: config.name, url: SITE_CONFIG.url }],
    creator: config.name,
    publisher: config.name,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '32x32' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/manifest.webmanifest',
    // Evita que iOS Safari convierta números en enlaces con su propio estilo;
    // los tel: los marcamos nosotros a propósito.
    formatDetection: { telephone: false, address: false, email: false },
    appleWebApp: {
      capable: true,
      title: SITE_CONFIG.name,
      statusBarStyle: 'default',
    },
    alternates: {
      canonical: `${SITE_CONFIG.url}/${locale}`,
      languages: {
        es: `${SITE_CONFIG.url}/es`,
        en: `${SITE_CONFIG.url}/en`,
        'x-default': `${SITE_CONFIG.url}/es`,
      },
    },
    openGraph: {
      type: 'website',
      locale: config.ogLocale,
      alternateLocale: locale === 'en' ? 'es_MX' : 'en_US',
      url: `${SITE_CONFIG.url}/${locale}`,
      title: config.title,
      description: config.description,
      siteName: config.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(SEARCH_VERIFICATION.google || SEARCH_VERIFICATION.bing
      ? {
          verification: {
            ...(SEARCH_VERIFICATION.google && {
              google: SEARCH_VERIFICATION.google,
            }),
            ...(SEARCH_VERIFICATION.bing && {
              other: { 'msvalidate.01': SEARCH_VERIFICATION.bing },
            }),
          },
        }
      : {}),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  /**
   * SOLO los namespaces que cruzan al cliente.
   *
   * `NextIntlClientProvider` es frontera de cliente, así que lo que se le pasa
   * se SERIALIZA en el payload RSC de todas las rutas. Aquí iba `messages`
   * completo: los 28 namespaces y 377 cadenas del diccionario, incluidos los
   * documentos legales, los 40 renglones de /premios y los 37 de
   * /certificaciones — en las 31 rutas y en los 100 artículos, tengan o no
   * nada que ver.
   *
   * Los únicos consumidores marcados `'use client'` son `header.tsx` (nav,
   * a11y, services, footer) y `language-switcher.tsx` (language). Verificado
   * con grep sobre todos los archivos con la directiva.
   *
   * ⚠ Si un componente de cliente nuevo pide otro namespace, hay que añadirlo
   * aquí o `useTranslations` lanzará en el navegador. Es el precio de no
   * mandar el diccionario entero, y es un fallo ruidoso y no silencioso.
   * Y sus cadenas tienen que ser planas: ver `assertPlainClientMessages`.
   */
  const CLIENT_NAMESPACES = [
    'nav',
    'a11y',
    'services',
    'footer',
    'language',
  ] as const
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.filter((ns) => ns in messages).map((ns) => [
      ns,
      messages[ns],
    ])
  )
  for (const [ns, value] of Object.entries(clientMessages)) {
    assertPlainClientMessages(value, `${locale}.${ns}`)
  }
  const t = await getTranslations({ locale, namespace: 'a11y' })

  return (
    /**
     * Ya no hay `suppressHydrationWarning` ni script de arranque de tema: no
     * hay nada que mutar antes del primer pintado, porque no hay tema que
     * resolver. Un archivo menos que ejecutar antes de pintar.
     */
    <html
      lang={locale}
      className={FONT_VARS}
    >
      <head>
        {/* SIN JS. La portada hidrata cada bloque bajo el pliegue en su propio
            Suspense (`HydrateNear`), y como sus hijos llegan del payload RSC,
            el HTML servido los manda en streaming: `<div hidden id="S:n">` al
            final del body, que un script `$RC` mueve a su sitio. Sin JS ese
            script no corre y el contenido se quedaba oculto. Aquí se muestra
            igual, en su orden: el body pasa a columna, el envoltorio se
            disuelve y el pie va después de los bloques. Con JS no aplica.
            La regla va en `@layer theme` porque el `[hidden]` del preflight de
            Tailwind es `!important` dentro de una capa, y un `!important` en
            capa le gana a uno sin capa: solo una capa ANTERIOR lo vence. */}
        <noscript>
          <style>{`body{display:flex;flex-direction:column}.vibe-root{display:contents}.vibe-root>footer{order:2}@layer theme{body>div[hidden][id^="S:"]{display:block!important;order:1}}`}</style>
        </noscript>
        {/* Person + ProfessionalService + WebSite. Los hechos de la entidad
            viven aquí para que cada URL los lleve. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLayoutGraph(locale as Locale)),
          }}
        />
      </head>
      <body className="min-h-screen bg-ground font-sans text-ink antialiased">
        <GoogleTags gtmId={GTM_ID} gaId={GA_ID} />
        <TikTokPixel />
        <MetaPixel />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* Meta Pixel CAR_Web_Pixel: respaldo solo sin JavaScript. */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <RouteViews />
        <ConversionClicks />
        <TikTokEvents />
        <MetaEvents />
        <Attribution />
        <VibeStage />
        <NextIntlClientProvider messages={clientMessages}>
          <a href="#main-content" className="skip-to-content">
            {t('skipToContent')}
          </a>
          {/* EL RIEL. Va aquí y no dentro de cada página, y eso es todo el
              arreglo: montado por página no podía existir ni en el nav ni en
              el pie, así que la misma línea se veía en tres tramos y se
              cortaba a media página. Un solo elemento fijo corre del canto
              superior del nav al canto inferior del pie y su marca no se
              puede desfasar. */}
          <div className="vibe-root flex min-h-screen flex-col pb-28 md:pb-0">
            <Header />
            <ScrollToTop />
            <main id="main-content" className="flex-1">
              {children}
              <PageJourney />
              <PageBento />
              <RouteFinish locale={locale as Locale} />
            </main>
            <MotionRoot />
            <FxRoot />
            <OffscreenPause />
            <FaqAutoOpen />
            <Tilt />
            <Spotlight />
            <Footer />
          </div>
          <CookieNotice locale={locale} />
          <StickyAgenda
            label={locale === 'en' ? 'Book 15 minutes' : 'Agenda 15 minutos'}
          />
        </NextIntlClientProvider>
        {/* Solo en Vercel: fuera de ahí `/_vercel/*` no existe y los dos
            scripts responden 404 en la consola. */}
        {process.env.VERCEL ? (
          <>
            <SpeedInsights />
            <Analytics />
          </>
        ) : null}
      </body>
    </html>
  )
}
