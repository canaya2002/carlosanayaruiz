'use client'

import type { ComponentProps } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { Link, usePathname } from '@/i18n/navigation'
import { Locale } from '@/data/types'
import { CASE_GROUPS } from '@/data/case-register'
import { bookSlug } from '@/data/books'

/**
 * Cambio de idioma del header.
 *
 * Se renderiza como un <a href> de verdad (vía `Link` + `locale`), no como un
 * botón que llame a router.replace. Tres razones que importan en un sitio cuyo
 * tema es el SEO técnico:
 *
 *  1. La URL del otro idioma queda rastreable dentro de la página, lo que
 *     refuerza el par recíproco de hreflang en lugar de depender solo del
 *     <head>.
 *  2. Clic central, ⌘-clic y "abrir en pestaña nueva" funcionan, algo que en un
 *     botón es imposible.
 *  3. Sigue navegando sin recarga completa, porque `Link` es el envoltorio de
 *     next/link que entiende de locales.
 *
 * `usePathname` devuelve el pathname INTERNO (el español), así que devolvérselo
 * a `Link` con el locale opuesto resuelve al segmento localizado de ese locale:
 * /es/servicios ⇄ /en/services.
 */

const PROJECT_ROUTE = '/proyectos/[slug]'
const CASE_ROUTE = '/casos/[giro]'

/**
 * El artículo no tiene versión en inglés. El interruptor, desde un artículo
 * o desde el índice, lleva al índice del otro idioma: /en/blog es una página
 * en inglés que enlaza los artículos en español, y /es/blog es el índice real.
 */
const POST_ROUTE = '/blog/[slug]'

type LinkHref = ComponentProps<typeof Link>['href']

/**
 * Landings SEO que existen SOLO en español (canonical y hreflang es-MX +
 * x-default, sin en-US). Su variante /en/<slug> responde 308 de vuelta a
 * /es/<slug>, así que desde ellas el interruptor lleva a la portada en inglés
 * (/en) en lugar de a una URL que rebota al español. El hreflang de la página
 * no cambia: lo emite `landingMetadata` en components/sections/seo-landing.tsx.
 */
const SPANISH_ONLY_ROUTES: readonly string[] = [
  '/desarrollador-python',
  '/portal-de-clientes',
  '/integraciones-api-erp',
  '/desarrollo-de-software-cdmx',
  '/desarrollo-de-software-monterrey',
  '/desarrollo-de-software-guadalajara',
  '/desarrollo-de-software-queretaro',
  '/consultora-de-software-mexico',
  '/desarrollador-freelance-mexico',
]

function caseSlug(pathname: string, param: string | undefined) {
  if (!pathname.startsWith('/casos/')) return param
  const segment = pathname.slice('/casos/'.length)
  return segment && segment !== '[giro]' ? segment : param
}

function caseHref(giro: string | undefined, target: Locale): LinkHref {
  const group = CASE_GROUPS.find(
    (item) => item.slug.es === giro || item.slug.en === giro
  )
  if (!group) return '/casos'
  return { pathname: CASE_ROUTE, params: { giro: group.slug[target] } }
}

export function LanguageSwitcher() {
  const locale = useLocale() as Locale
  const t = useTranslations('language')
  const pathname = usePathname()
  const params = useParams<{ slug?: string; giro?: string }>()

  const targetLocale = locale === 'es' ? 'en' : 'es'

  /**
   * ⚠ En una ruta dinámica `usePathname` devuelve la PLANTILLA, no la ruta
   * resuelta: en /en/projects/aurascope regresa '/proyectos/[slug]'. Pasar eso
   * como string suelto produciría un href con los corchetes literales — un
   * enlace roto en cada ficha de proyecto. El slug se vuelve a inyectar desde
   * `useParams`, que es donde sí está.
   */
  const href: LinkHref =
    targetLocale === 'en' && SPANISH_ONLY_ROUTES.includes(pathname)
      ? '/'
      : pathname === POST_ROUTE || pathname === '/blog'
      ? '/blog'
      : pathname === '/libros/[slug]' || pathname.startsWith('/libros/')
        ? // El slug del libro está traducido: no se puede copiar el actual.
          { pathname: '/libros/[slug]', params: { slug: bookSlug(targetLocale) } }
        : pathname === PROJECT_ROUTE && params.slug
        ? { pathname: PROJECT_ROUTE, params: { slug: params.slug } }
        : pathname === PROJECT_ROUTE
          ? '/proyectos'
          : pathname === CASE_ROUTE || pathname.startsWith('/casos/')
            ? caseHref(caseSlug(pathname, params.giro), targetLocale)
            : pathname

  return (
    // El padding y el gap se aprietan solo por debajo de sm, donde la etiqueta
    // es "EN"/"ES" y no el nombre del idioma: ahí el control medía 71 px de los
    // 320 útiles de la barra a 360. Desde sm vuelve al espaciado normal.
    //
    // ── ERA UN BOTÓN DE SHADCN ──
    // `<Button variant="ghost" size="sm">` traía `rounded-lg` y un
    // `hover:bg-ground-tint`: un lavado de fondo dentro de una CAJA redondeada,
    // el patrón que la regla cero de este proyecto prohíbe, y el único de los
    // siete controles de la barra que lo tenía. Ahora es un enlace de nav como
    // los demás —44 px de alto, misma tinta, mismo cambio de color al
    // apuntar— así que la fila se lee de una pieza.
    <Link
      href={href}
      locale={targetLocale}
      // La etiqueta visible es un nombre de idioma, que por sí solo no dice qué
      // va a pasar; el nombre accesible enuncia la acción.
      //
      // Y EMPIEZA por lo que se ve. En móvil la etiqueta es «EN», y un nombre
      // «Idioma: English» no la contenía: quien maneja la voz dice lo que lee
      // («EN») y el control no responde. Es `label-content-name-mismatch`
      // (WCAG 2.5.3). Con el código delante, el nombre contiene las dos
      // etiquetas visibles —«EN» en móvil, «English» desde sm.
      aria-label={`${targetLocale.toUpperCase()} – ${t('label')}: ${t('switchTo')}`}
      // Decirle al crawler qué hay del otro lado de este enlace.
      hrefLang={targetLocale}
      className="press inline-flex h-11 items-center gap-1.5 whitespace-nowrap px-2 text-sm text-ink-muted transition-colors hover:text-ink sm:gap-2 sm:px-3"
    >
      {/* Iba un globo de lucide delante del nombre del idioma, y con él venía
          `lucide-react` a un componente de CLIENTE montado en las quince
          páginas. No se sustituyó por nada, y es la decisión: las dos líneas de
          abajo ya resuelven los dos anchos —el nombre completo en escritorio,
          el código de dos letras en móvil— así que el icono solo repetía lo que
          la etiqueta de al lado ya decía. */}
      <span className="hidden sm:inline">{t('switchTo')}</span>
      <span className="sm:hidden">{targetLocale.toUpperCase()}</span>
    </Link>
  )
}
