import { getLocale, getTranslations } from 'next-intl/server'
import NextLink from 'next/link'
import { Link } from '@/i18n/navigation'
import { Facebook, Github, Instagram, Linkedin } from 'lucide-react'

/** Logo de X (lucide no lo trae; el pájaro de Twitter ya no es la marca). */
function XLogo(props: { className?: string; 'aria-hidden'?: boolean | 'true' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function TikTokLogo(props: { className?: string; 'aria-hidden'?: boolean | 'true' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-1-.07z" />
    </svg>
  )
}

/** Logo de Medium (lucide no lo trae). */
function MediumLogo(props: { className?: string; 'aria-hidden'?: boolean | 'true' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <ellipse cx="6.75" cy="12" rx="6.75" ry="6.9" />
      <ellipse cx="17.6" cy="12" rx="3.4" ry="6.5" />
      <ellipse cx="22.8" cy="12" rx="1.2" ry="5.8" />
    </svg>
  )
}

/** Perfiles públicos confirmados (dic 2026). Mismo orden que el sameAs. */
const SOCIAL_ITEMS: {
  href: string
  label: string | { es: string; en: string }
  Icon: (p: { className?: string; 'aria-hidden'?: boolean | 'true' }) => React.ReactNode
}[] = [
  { href: SOCIAL_LINKS.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: SOCIAL_LINKS.linkedinCompany, label: { es: 'LinkedIn · consultora', en: 'LinkedIn · consultancy' }, Icon: Linkedin },
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: Instagram },
  { href: SOCIAL_LINKS.facebook, label: 'Facebook', Icon: Facebook },
  { href: SOCIAL_LINKS.x, label: 'X', Icon: XLogo },
  { href: SOCIAL_LINKS.tiktok, label: 'TikTok', Icon: TikTokLogo },
  { href: SOCIAL_LINKS.medium, label: 'Medium', Icon: MediumLogo },
  { href: SOCIAL_LINKS.github, label: 'GitHub', Icon: Github },
]
import { NAP, SOCIAL_LINKS } from '@/lib/constants'
import type { StaticPathname } from '@/i18n/routing'
import { Newsletter } from '@/components/sections/newsletter'
import { CookiePreferencesButton } from '@/components/layout/cookie-notice'
import { ShortPrivacy } from '@/components/layout/short-privacy'

/**
 * ════════════════════════════════════════════════════════════════
 * EL COLOFÓN
 *
 * Pie de página. Es la única superficie que comparten todas las URLs, así
 * que es donde vive el bloque NAP completo: el mismo nombre, la misma
 * localidad, el mismo correo y el mismo teléfono en cada página, todos
 * leídos de NAP en lib/constants.ts. Esa consistencia entre páginas —y
 * contra el JSON-LD del layout— es lo que permite a Google reconciliar la
 * entidad en lugar de adivinar entre tres variantes casi iguales.
 *
 * ── QUÉ CAMBIÓ Y POR QUÉ ──
 * Este era el último rincón del sitio que seguía en el sistema anterior
 * («aurora, cristal y profundidad»), y se notaba: un panel de cristal con
 * borde de cuatro lados y reflejo diagonal, un cuadro redondeado con las
 * iniciales, dos capas de textura de la aurora y cinco iconos coloreados
 * con un alias de azul. Nada de eso pertenece a «Papel Ahumado», donde no
 * hay tarjetas, no hay cantos redondeados y el único croma reservado es el
 * de una medición.
 *
 * Y era también el segundo hueco más grande de la página: la columna de
 * servicios acababa cien píxeles antes que la de navegación, así que
 * quedaba una franja muerta a lo ancho del pie. La lista de navegación
 * ahora se parte en dos columnas y las cuatro acaban a la misma altura.
 *
 * El pie va a sangre desde el canto del riel, igual que el nav y que el
 * contenido: `.sheet` es el único margen del documento.
 *
 * Server component: sin estado ni handlers, así que no manda JS al
 * navegador.
 * ════════════════════════════════════════════════════════════════
 */

interface FooterLink {
  /**
   * StaticPathname y no Pathname: '/proyectos/[slug]' necesita un objeto con
   * `params`, así que dejarlo entrar aquí haría que el error apareciera en el
   * href y no en la tabla, que es donde se entiende.
   */
  href: StaticPathname
  label: string
  /** Ruta solo en español: fuerza `locale="es"`. */
  soloEs?: boolean
}

export async function Footer() {
  const locale = await getLocale()
  const en = locale === 'en'

  const t = await getTranslations('footer')
  const tnl = await getTranslations('newsletter')
  const tn = await getTranslations('nav')
  const tc = await getTranslations('contact')
  const ta = await getTranslations('a11y')
  const tl = await getTranslations('legal')

  const year = new Date().getFullYear()

  const services: readonly FooterLink[] = [
    /* EL HUB VA PRIMERO. /es/servicios reparte a las cuatro páginas que
       facturan y era la ÚNICA de las 16 rutas en español con cero enlaces desde
       el pie: el pie listaba sus cuatro hijas y no a la madre. El pie es la
       única superficie que comparten las 31 URLs, así que es el enlace interno
       más barato que existe. */
    { href: '/servicios', label: tn('services') },
    { href: '/desarrollo-web', label: t('desarrolloWeb') },
    { href: '/dashboards', label: t('dashboardsLabel') },
    { href: '/automatizacion-ia', label: t('automatizacionIA') },
    { href: '/seo-tecnico', label: t('seoTecnico') },
  ]

  /**
   * Landings nacionales, solo en español y fuera de `pathnames`: un `<Link>`
   * localizado emitiría `/en/...`, que responde 308. El pie es la superficie
   * que comparte todo el sitio, así que desde aquí —y desde la home— reciben
   * el enlace interno. En inglés el ancla va en inglés y el href sigue en /es.
   */
  const nationalLandings = [
    {
      href: '/es/consultora-de-software-mexico',
      label: en
        ? 'Software consultancy in Mexico'
        : 'Consultora de software en México',
    },
    {
      href: '/es/desarrollador-freelance-mexico',
      /* El e2e prohíbe «freelance» en home, proyectos, sobre mí y CV.
         El href sigue siendo la landing; el ancla nombra el perfil. */
      label: en
        ? 'Senior full-stack developer in Mexico'
        : 'Desarrollador senior full stack en México',
    },
  ] as const

  /**
   * Las cuatro rutas de trayectoria van aquí, no en una quinta columna: el pie
   * es la única superficie que comparten todas las URLs, así que es el enlace
   * interno más barato que existe hacia páginas que todavía no tienen enlaces
   * entrantes.
   */
  const navigation: readonly FooterLink[] = [
    { href: '/', label: tn('home') },
    { href: '/sobre-mi', label: tn('about') },
    /* El blog SOLO existe en español, así que su enlace fuerza `locale="es"`
       en las dos lenguas. Sin esto, `<Link prefetch={false} href="/blog">` localizaba al
       locale activo y las 15 páginas EN emitían `/en/blog` — una URL que
       responde 308. Eran 45 enlaces internos a un redirect solo desde aquí
       y el pie. `app/sitemap.ts` ya resuelve lo mismo con `url('blog','es')`
       y el middleware con `alternateLinks: false`; el nav era el tercer
       canal, y el de más volumen. */
    { href: '/blog', label: tn('blog') },
    { href: '/casos', label: tn('cases') },
    { href: '/proyectos', label: tn('projects') },
    { href: '/premios', label: tn('awards') },
    { href: '/certificaciones', label: tn('certifications') },
    { href: '/cv', label: tn('cv') },
    { href: '/libros', label: tn('books') },
    { href: '/cursos', label: tn('courses') },
    { href: '/contacto', label: tn('contact') },
    { href: '/precios', label: tn('pricing') },
    { href: '/industrias', label: tn('industries') },
    { href: '/aliados', label: en ? 'Partners' : 'Aliados' },
    /* La página de enlaces estaba en el sitemap y en ninguna otra URL:
       Search Console la veía huérfana. El pie es la superficie que
       comparten todas las páginas, así que el enlace vive aquí con la
       misma fila que el resto de la navegación. */
    { href: '/enlaces', label: t('links') },
    { href: '/prensa-y-conferencias', label: en ? 'Press and speaking' : 'Prensa y conferencias' },
    { href: '/manifiesto', label: en ? 'Manifesto' : 'Manifiesto' },
    { href: '/glosario', label: en ? 'Glossary' : 'Glosario' },
    { href: '/calculadora-excel', label: en ? 'Excel cost calculator' : 'Calculadora de Excel' },
    { href: '/herramientas/cfdi-a-excel', label: en ? 'CFDI to Excel' : 'CFDI a Excel' },
  ]

  /* Sin coordenadas, a propósito: el servicio es en línea para clientes en
     cualquier país; CDMX es solo dónde está él. El único domicilio del sitio
     vive dentro del aviso de privacidad, que es donde la LFPDPPP lo pide. */
  const cityLine = en
    ? 'Based in Mexico City · clients anywhere'
    : 'Desde CDMX · clientes en cualquier país'

  /**
   * Un enlace del pie es una FILA, no una píldora: alto táctil de 40 px y la
   * tinta que sube a papel al pasar. `.press` está escrita fuera de toda
   * `@layer` en globals.css, así que su `transition` le gana a cualquier
   * utilidad — poner también `transition-colors` dejaría una clase muerta.
   */
  const linkClass =
    'press inline-flex min-h-10 items-center text-sm text-ink-muted hover:text-ink'
  const contactLinkClass = linkClass.replace('min-h-10', 'min-h-11')

  /* Sin `bg-ground`: es el mismo color que el body, así que lo único que hacía
     era tapar la hoja viva del fondo. La separación la da la regla. */
  return (
    <footer className="relative border-t border-hairline">
      <div className="sheet py-14 sm:py-16">
        {/* ══ LA CABECERA DEL COLOFÓN ══════════════════════════════
            El nombre a escala de titular y, a la derecha, lo único que
            de verdad está en curso: el tiempo de respuesta, con el
            punto que late. Es la misma pareja que abre la portada. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
          <Link prefetch={false} href="/" className="press firm-colophon text-ink">
            <span className="font-display text-d2">{NAP.name}</span>
            <span className="firm-colophon-descriptor">
              {en
                ? 'Software consultancy · Carlos personally leads every project'
                : 'Consultora de software · Carlos dirige personalmente cada proyecto'}
            </span>
          </Link>
          <p className="stamp flex items-center gap-2.5">
            <span className="live" aria-hidden="true" />
            {tc('responseTime')}
          </p>
        </div>

        <p className="mt-6 max-w-[62ch] text-sm leading-relaxed text-ink-muted">
          {t('description')}
        </p>

        {/* ══ ¿ERES CLIENTE? ═══════════════════════════════════════
            La pestaña de arrastre, en las quince páginas. Va aquí arriba y
            no entre los enlaces de navegación porque no es un destino más
            del sitio: es la OTRA intención. Quien ya trabaja conmigo no
            tiene por qué buscar su acceso entre veinte enlaces de un pie.

            Es el segundo —y último— enlace que manda fuera del dominio a
            propósito. El clic de mayor intención, el de quien todavía no ha
            contratado, se queda aquí. */}
        <p className="mt-8">
          <a className="pull-tab" href={SOCIAL_LINKS.clientPortal}>
            {t('clientArea')}
          </a>
        </p>

        {/* ══ EL BOLETÍN ═══════════════════════════════════════════
            Va ARRIBA de las columnas de enlaces y no debajo: es la única
            acción del pie que PIDE algo, y una lista de correo escondida
            bajo cuatro columnas de navegación es una lista que nadie
            rellena.

            Los textos entran ya traducidos como props. Es lo que evita
            arrastrar el diccionario de `next-intl` al cliente por trece
            cadenas — el componente es de cliente porque el resultado tiene
            que aparecer donde se escribió el correo, y un layout no recibe
            `searchParams`. Ver el encabezado del componente. */}
        <div className="mt-14 border-t border-hairline pt-10">
          <Newsletter
            locale={locale}
            privacyHref={`/${locale}${en ? '/privacy' : '/privacidad'}`}
            privacyLabel={tnl('privacy')}
            copy={{
              eyebrow: tnl('eyebrow'),
              title: tnl('title'),
              lead: tnl('lead'),
              label: tnl('label'),
              placeholder: tnl('placeholder'),
              submit: tnl('submit'),
              consent: tnl('consent'),
              ok: tnl('ok'),
              yaEstaba: tnl('yaEstaba'),
              invalido: tnl('invalido'),
              sinConfigurar: tnl('sinConfigurar'),
              error: tnl('error'),
            }}
          />
        </div>

        {/* ══ LAS CUATRO COLUMNAS ══════════════════════════════════
            Cada una abre con su regla superior, que es como se separa
            un bloque en este sistema. Sin cajas.

            La lista de navegación lleva ocho entradas contra cuatro de
            servicios, así que se parte en dos columnas con `columns-2`:
            las cuatro acaban a la misma altura y desaparece la franja
            muerta que quedaba debajo. */}
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.1fr)_minmax(0,1.1fr)]">
          <div className="border-t border-hairline pt-4">
            <FooterHeading>{t('services')}</FooterHeading>
            <ul className="mt-3">
              {services.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false} href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {nationalLandings.map((item) => (
                <li key={item.href}>
                  <NextLink href={item.href} className={linkClass}>
                    {item.label}
                  </NextLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline pt-4">
            <FooterHeading>{t('navigation')}</FooterHeading>
            <ul className="mt-3 sm:columns-2 sm:gap-x-8">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link prefetch={false}
                    href={item.href}
                    locale={item.soloEs ? 'es' : undefined}
                    className={linkClass}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ══ NAP ════════════════════════════════════════════════
              Era el único panel de cristal del sitio: un rectángulo con
              borde y un reflejo blanco al 55% encima del correo. Ahora
              son filas, y los datos se identifican solos —un correo,
              un teléfono y una ciudad no necesitan un icono que los
              nombre—, así que se fueron también cinco iconos y su
              alias de azul heredado. */}
          <div className="border-t border-hairline pt-4">
            <FooterHeading>{t('contactTitle')}</FooterHeading>
            {/* Correo y teléfono a 44 px (`min-h-11`) y no a los 40 del resto
                del pie: en móvil son los dos únicos enlaces de esta columna
                que se tocan para escribir, y van uno encima del otro. */}
            <address className="mt-3 space-y-1 not-italic">
              <p>
                <a
                  href={`mailto:${NAP.email}`}
                  className={contactLinkClass}
                >
                  {/* El correo no tiene espacios, así que su min-content es la
                      cadena completa y desbordaba la columna del pie por más
                      que la rejilla usara minmax(0,1fr). `min-w-0` deja que el
                      item flex encoja y `anywhere` permite el corte. */}
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    {NAP.email}
                  </span>
                </a>
              </p>
              <p className="flex min-h-10 items-center text-sm text-ink-muted">
                {cityLine}
              </p>
            </address>
          </div>

          <div className="border-t border-hairline pt-4">
            <FooterHeading>{ta('socialLinks')}</FooterHeading>
            <ul className="mt-3">
              {SOCIAL_ITEMS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={`${linkClass} gap-2.5`}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {typeof label === 'string' ? label : en ? label.en : label.es}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-muted">
              {t('builtWith')}
            </p>
          </div>
        </div>

        <p className="mt-14 max-w-4xl text-sm leading-relaxed text-ink-muted" data-cookie-legend="">
          {en
            ? 'This site uses cookies, pixels and web beacons. Google and Vercel analytics run with implied consent when you continue browsing after the cookie notice is displayed, or when you accept, and you can disable them. Advertising transfers to Meta and TikTok activate only with your express acceptance through «Accept». You can disable all tracking here or block and delete cookies in your browser settings. '
            : 'Este sitio usa cookies, píxeles y balizas web. La analítica de Google y Vercel funciona con consentimiento tácito cuando continúas navegando después de mostrarse el aviso de cookies, o cuando aceptas, y puedes desactivarla. Las transferencias publicitarias a Meta y TikTok solo se activan con tu aceptación expresa mediante «Aceptar». Puedes desactivar todo el rastreo aquí o bloquear y eliminar las cookies desde la configuración de tu navegador. '}
          <a className="underline underline-offset-2 hover:text-ink" href={en ? '/en/privacy#cookies' : '/es/privacidad#cookies'}>
            {en ? 'Privacy notice' : 'Aviso de privacidad'}
          </a>
          {' · '}
          <CookiePreferencesButton locale={locale} />
        </p>

        <div id="aviso-privacidad-whatsapp" className="mt-4 max-w-4xl">
          <ShortPrivacy locale={locale} kind="whatsapp" />
        </div>

        {/* ══ BARRA INFERIOR ═══════════════════════════════════════ */}
        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="stamp">
            &copy; <span data-numeric="">{year}</span> {NAP.name}.{' '}
            {t('allRightsReserved')}{' '}
            {en
              ? 'Persona física con actividad empresarial in Mexico. Carlos leads every project, backed by the directors.'
              : 'Persona física con actividad empresarial en México. Carlos dirige cada proyecto, con el respaldo de sus directores.'}
          </p>

          <ul className="flex flex-wrap items-center gap-x-8">
            <li>
              <Link prefetch={false} href="/privacidad" className={linkClass}>
                {tl('privacyTitle')}
              </Link>
            </li>
            <li>
              <Link prefetch={false} href="/terminos" className={linkClass}>
                {tl('termsTitle')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

/**
 * Rótulo de columna. Es una `.stamp` y nada más: el sistema no tiene puntos
 * de gradiente ni píldoras, y una etiqueta mono en versalitas ya dice todo
 * lo que un rótulo de navegación tiene que decir.
 */
function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="stamp">{children}</h2>
}
