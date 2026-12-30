import { Locale } from '@/data/types'

export const SITE_CONFIG = {
  name: 'Carlos Anaya Ruiz',
  /** Legal/trading name used for the practice, distinct from the person. */
  businessName: 'Carlos Anaya Ruiz — consultora de software',
  /**
   * ⚠ HOST CANÓNICO. Tiene que ser el host que REALMENTE sirve 200.
   *
   * Vercel tiene el apex (carlosanayaruiz.com) redirigiendo a www con un 307,
   * así que www es el que sirve. Cuando esta constante apuntaba al apex, cada
   * canonical, cada hreflang, los 22 <loc> del sitemap y los @id del grafo
   * JSON-LD apuntaban a URLs que redirigen — un sitemap lleno de 3xx y
   * canonicals que obligan a Google a seguir un salto para decidir por su
   * cuenta cuál es la URL buena.
   *
   * Si algún día se prefiere el apex como canónico (más corto y coincide con
   * la marca), hay que hacer DOS cosas juntas: invertir la redirección en la
   * configuración de dominios de Vercel (www -> apex, permanente 308) y
   * cambiar esta constante. Cambiar solo una reintroduce el mismo defecto al
   * revés.
   */
  url: 'https://www.carlosanayaruiz.com',
  /** Host sin protocolo ni www, para mostrar en tarjetas y pies. */
  displayHost: 'carlosanayaruiz.com',
  locales: ['es', 'en'] as const,
  defaultLocale: 'es' as const,
  /** First publication of the site. Used as datePublished; never "today". */
  foundingDate: '2025-02-01',
  /**
   * Inicio de la consultoría. Distinto de `foundingDate`, que es la primera
   * publicación del sitio y alimenta `datePublished`. No mover el de arriba
   * para corregir este.
   */
  practiceFounded: '2024-05',
} as const

/**
 * ════════════════════════════════════════════════════════════════
 * NAP — Name, Address, Phone.
 *
 * Single source of truth. Every rendered surface (header, footer,
 * contact page, JSON-LD) reads from here, so the values that Google
 * and the AI crawlers extract can never drift apart between pages.
 *
 * Any change here must also be made on the Google Business Profile,
 * LinkedIn, and every directory listing — inconsistent NAP is the
 * single most common local-SEO defect.
 * ════════════════════════════════════════════════════════════════
 */
export const NAP = {
  name: 'Carlos Anaya Ruiz',
  email: 'carlos@carlosanayaweb.com',
  /** E.164, for tel: hrefs and schema. */
  phone: '+525569201203',
  /** Human-readable, for display. */
  phoneDisplay: '+52 55 6920 1203',
  postalCode: '',
  country: 'MX',
  countryName: 'México',
  countryNameEn: 'Mexico',
  /** Timezone for opening hours and response-time claims. */
  timeZone: 'America/Mexico_City',
} as const

/**
 * El WhatsApp de los CTA-botón de /sobre-mi y /cv. Es el ÚNICO número de
 * contacto vigente (55 6920 1203, solo WhatsApp) y va escrito tal cual: NAP
 * ya lleva este mismo número (2026-10-30); este enlace queda fijo y
 * apunta al mismo WhatsApp.
 */
export const WHATSAPP_URL = 'https://wa.me/525569201203'

/**
 * Identity links. `rel="me"` on these plus `sameAs` in the Person schema is
 * what lets Google reconcile the profiles into one entity.
 *
 * Only profiles that genuinely belong to Carlos belong here — a padded
 * `sameAs` list weakens entity resolution instead of helping it.
 */
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/carlos-anaya-ruiz-732abb249/',
  /** Página de empresa de la consultora en LinkedIn. */
  linkedinCompany: 'https://www.linkedin.com/company/carlos-anaya-ruiz',
  instagram: 'https://www.instagram.com/carlosanayadev/',
  facebook: 'https://www.facebook.com/carlosanayasr',
  x: 'https://x.com/CarlosAnayaRuiz',
  tiktok: 'https://www.tiktok.com/@carlosanayadev',
  medium: 'https://medium.com/@carlosanayaruiz',
  /** Ficha de Google Business Profile. El cid es público. */
  googleBusiness: 'https://www.google.com/maps?cid=6998104330342863896',
  crunchbase: 'https://www.crunchbase.com/organization/carlos-anaya-ruiz-eeb2',
  github: 'https://github.com/canaya2002',
  /** Perfiles técnicos verificados (dic 2026). Entran al sameAs de Person. */
  devto: 'https://dev.to/carlosanayaruiz',
  producthunt: 'https://www.producthunt.com/@carlosanayaruiz',
  pypi: 'https://pypi.org/user/carlosanayaruiz/',
  npm: 'https://www.npmjs.com/~carlosanayaruiz',
  /** Perfil personal en Crunchbase. Distinto de la ficha de organización. */
  crunchbasePerson: 'https://www.crunchbase.com/person/carlos-anaya-ruiz',
  /** Perfiles verificados (dic 2026). Hashnode entra al sameAs de Person. */
  hashnode: 'https://hashnode.com/@carlosanayaruiz',
  hashnodeBlog: 'https://carlosanayaruiz.hashnode.dev',
  /** Ficha de la consultora en Clutch. Entra al sameAs de Organization. */
  clutch: 'https://clutch.co/profile/carlos-anaya-ruiz',
  youtube: 'https://www.youtube.com/@carlosanayaruiz',
  email: NAP.email,
  phone: NAP.phone,
  certsDrive:
    'https://drive.google.com/drive/folders/1wanG6pMmIIlwEir_5bZv4bbMYOQlxuHz?usp=sharing',
  /**
   * La otra propiedad: donde va quien YA es cliente.
   *
   * Es el segundo enlace del sitio que manda a alguien fuera del dominio a
   * propósito —el otro es el CTA del pie— y por eso está bien que lo haga: el
   * clic de mayor intención, quien todavía no ha contratado, se queda aquí. Y
   * descongestiona la página de contacto de gente que no viene a contratar
   * sino a resolver algo de un trabajo en curso. Sin él esas dos intenciones
   * compiten por el mismo formulario, y la que pierde es la que paga.
   */
  clientPortal: 'https://carlosanayaweb.com',
  /**
   * La llamada. URL pública, no es un secreto. `NEXT_PUBLIC_CAL_LINK` puede
   * sustituir el tramo después de cal.com/; si falta, esta es la cita.
   */
  calendar: 'https://cal.com/carlos-r-kmbjhd/diagnostico-proyecto',
} as const

/**
 * ════════════════════════════════════════════════════════════════
 * PALETA — espejo de los tokens de color de app/globals.css.
 *
 * Three consumers cannot read a CSS custom property and therefore need
 * literal colours:
 *
 *   app/manifest.ts              — PWA background/theme colour
 *   app/[locale]/layout.tsx      — the `themeColor` viewport export
 *   lib/og.tsx                   — Satori has no CSS variable support
 *
 * Los tres llevaban su propio hex copiado a mano y los tres ya habían derivado:
 * las tarjetas OG y el chrome de la app instalada se pintaban con un azul que no
 * era el de marca. Justo en las superficies que la gente captura y comparte.
 *
 * ⚠ Estos valores están DUPLICADOS a propósito. Si cambias un token en
 *   globals.css, corre `npm run palette:check`: compara esta tabla contra el CSS
 *   y además valida cada piso de contraste WCAG. Falla si algo no cuadra.
 * ════════════════════════════════════════════════════════════════
 */
export const PALETTE_HEX = {
  /**
   * ⚠ La llave se sigue llamando `light` por compatibilidad: la nombran las
   * 13 rutas `opengraph-image.tsx`, el manifiesto y el `theme-color`.
   * El nombre es vestigial — el sistema «Papel Ahumado» es oscuro. Se
   * renombra cuando se migre la última de esas rutas.
   */
  light: {
    /** papel claro · fondo dominante */
    ground: '#fafafa',
    /** blanco · el escalón de superficie */
    surface: '#ffffff',
    /** tinta. Contraste sobre el papel claro */
    ink: '#16140f',
    inkMuted: '#334155',
    hairline: '#e2e8f0',
    brand: '#16140f',
    brandStrong: '#1b318c',
    brandWash: '#ffffff',
    /**
     * Legado. `sky` y `cyan` ya no son azules. Apuntan a la tierra y a la
     * tinta secundaria para que ninguna ruta vieja vuelva a pintar azul.
     */
    sky: '#334155',
    skyInk: '#334155',
    cyan: '#334155',
    cyanInk: '#334155',
    /**
     * SEMÁNTICOS. Mismo rojo y mismo verde que los umbrales de Google,
     * oscurecidos para pasar 4.5 sobre papel claro. Solo sobre una medición.
     */
    minium: '#b42318',
    threshold: '#0a6b3c',
  },
  /**
   * No hay entrada `dark`. El sitio tiene un solo tema; dejar aquí una
   * segunda paleta sin usar sería una invitación a reintroducir el modo
   * oscuro a medias.
   */
} as const

/**
 * Search-console verification tokens. Read from env so the repo carries no
 * account-specific strings, and so an unset value emits no meta tag at all
 * rather than an empty one.
 *
 *   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=...
 *   NEXT_PUBLIC_BING_SITE_VERIFICATION=...
 */
export const SEARCH_VERIFICATION = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? '',
} as const

/**
 * ════════════════════════════════════════════════════════════════
 * IMAGE MAP
 *
 * Open Graph images are NOT static files — they are generated at the
 * correct 1200×630 by the `opengraph-image.tsx` route handlers, per
 * locale and per page. That removes the class of bug where a declared
 * size and the real file disagree.
 *
 * Raster files here are only the headshot and the app icons, each at
 * exactly the size it is served at.
 * ════════════════════════════════════════════════════════════════
 */
/** Retrato con abrigo. Logo de la entidad en el grafo. 1200×1200. */
export const LOGO = {
  src: '/logo-abrigo-1200.png',
  width: 1200,
  height: 1200,
} as const

export const SEO_IMAGES = {
  /** Primary headshot. Square source, served responsively. */
  avatar: '/carlos-anaya-ruiz.jpg',
  avatarWidth: 800,
  avatarHeight: 800,
  /** Alt text per locale — describes the person and the role, no stuffing. */
  avatarAlt: {
    es: 'Carlos Anaya Ruiz, fundador de la consultora de software, en Ciudad de México',
    en: 'Carlos Anaya Ruiz, founder of the software consultancy, in Mexico City',
  } as Record<Locale, string>,
  /**
   * El retrato de medio cuerpo. Es un RECORTE con canal alfa —fondo
   * transparente, no negro— y de ahí sale todo lo que el sistema puede hacer
   * con él: se compone directo sobre el hollín, la retícula del tambor se ve
   * por detrás y no hace falta ni una caja ni un borde para encuadrarlo.
   *
   * WebP y no PNG: el mismo recorte a 1000 px pesa 95 KB en vez de 2.8 MB, y
   * next/image lo vuelve a codificar a AVIF por encima de eso.
   */
  portrait: '/carlos-anaya-ruiz-retrato.webp',
  portraitWidth: 1000,
  portraitHeight: 1663,
  /**
   * El retrato en blanco y negro. Es el que va en «el operador», en /sobre-mi y
   * en el CV, y sustituye a la foto de 800×800 con fondo de oficina que era
   * deuda declarada.
   *
   * Cuadrado y de estudio, así que no necesita el duotono de media tinta que
   * llevaba la anterior: esa trama de rayas existía para convertir una foto
   * pobre en un artefacto de imprenta deliberado. Con esta se retiró.
   *
   * 400×400 son 8 KB. Es pequeña para 2× a más de 200 px, así que NO se sirve
   * más grande que 15rem en ningún sitio.
   */
  portraitBw: '/carlos-anaya-ruiz-bn.webp',
  portraitBwSize: 400,
  /**
   * Alt PROPIO de la foto de estudio, distinto del de `avatarAlt`.
   *
   * Las tres páginas que la montan —la portada, /sobre-mi y /cv— reusaban
   * `avatarAlt`, así que la portada servía DOS imágenes distintas —el recorte
   * con alfa del masthead y esta, a 38 000 caracteres de distancia— con el
   * MISMO texto alternativo palabra por palabra. Para un lector de pantalla son
   * dos veces la misma frase sobre dos fotos distintas, y para un buscador dos
   * imágenes indistinguibles.
   *
   * Describe la foto, no repite el rol: el rol ya está en el `avatarAlt` del
   * retrato y en la propia página.
   */
  portraitBwAlt: {
    es: 'Retrato de estudio en blanco y negro de Carlos Anaya Ruiz, de frente y sobre fondo oscuro',
    en: 'Black and white studio portrait of Carlos Anaya Ruiz, facing the camera against a dark background',
  } as Record<Locale, string>,
  /**
   * Retrato de estudio a color: abrigo gris, cuello de tortuga, fondo
   * azul a violeta. La fuente JPG vive en assets/portraits; esto es el
   * WebP que sirve next/image (y que vuelve a codificar a AVIF).
   */
  studio: '/carlos-anaya-ruiz-estudio-hd.webp',
  studioWidth: 851,
  studioHeight: 1417,
  /** Recorte de rostro y hombros para el móvil y los encuadres chicos. */
  studioFace: '/carlos-anaya-ruiz-estudio-hombros-hd.webp',
  studioFaceWidth: 851,
  studioFaceHeight: 710,
  /** AVIF del mismo recorte (8.6 y 15.5 KB contra 45 KB del WebP): es el LCP móvil. */
  studioFaceAvif: '/carlos-anaya-ruiz-estudio-hombros-640.avif 640w, /carlos-anaya-ruiz-estudio-hombros-851.avif 851w',
  /** AVIF del retrato completo (30 KB contra 90 KB). */
  studioAvif: '/carlos-anaya-ruiz-estudio-hd.avif',
  /** Recorte 4:5 para la ficha «Sobre mí». Fuente máx. 851 px de ancho: pintar a ≤ 26rem para 2×. */
  studioProfile: '/carlos-anaya-ruiz-estudio-perfil.webp',
  studioProfileWidth: 851,
  studioProfileHeight: 1064,
  /* Ronda 7: retratos HD de Carlos (1024x1536 fondo negro, 1111x1415 sin fondo), en AVIF/WebP por ancho. */
  hdBlackAvif: '/carlos-anaya-ruiz-retrato-fondo-negro-400.avif 400w, /carlos-anaya-ruiz-retrato-fondo-negro-640.avif 640w, /carlos-anaya-ruiz-retrato-fondo-negro-851.avif 851w, /carlos-anaya-ruiz-retrato-fondo-negro-1024.avif 1024w',
  hdBlackWebp: '/carlos-anaya-ruiz-retrato-fondo-negro-400.webp 400w, /carlos-anaya-ruiz-retrato-fondo-negro-640.webp 640w, /carlos-anaya-ruiz-retrato-fondo-negro-851.webp 851w, /carlos-anaya-ruiz-retrato-fondo-negro-1024.webp 1024w',
  hdBlack: '/carlos-anaya-ruiz-retrato-fondo-negro-1024.webp',
  hdBlackWidth: 1024,
  hdBlackHeight: 1536,
  hdCutAvif: '/carlos-anaya-ruiz-retrato-sin-fondo-400.avif 400w, /carlos-anaya-ruiz-retrato-sin-fondo-640.avif 640w, /carlos-anaya-ruiz-retrato-sin-fondo-851.avif 851w, /carlos-anaya-ruiz-retrato-sin-fondo-1111.avif 1111w',
  hdCutWebp: '/carlos-anaya-ruiz-retrato-sin-fondo-400.webp 400w, /carlos-anaya-ruiz-retrato-sin-fondo-640.webp 640w, /carlos-anaya-ruiz-retrato-sin-fondo-851.webp 851w, /carlos-anaya-ruiz-retrato-sin-fondo-1111.webp 1111w',
  hdCut: '/carlos-anaya-ruiz-retrato-sin-fondo-851.webp',
  hdCutWidth: 1111,
  hdCutHeight: 1415,
  hdAvatar: '/carlos-anaya-ruiz-avatar-384.webp',
  hdAlt: {
    es: 'Carlos Anaya Ruiz, consultor de software',
    en: 'Carlos Anaya Ruiz, software consultant',
  } as Record<Locale, string>,
  studioAlt: {
    es: 'Carlos Anaya Ruiz, fundador de la consultora de software, en un retrato de estudio con abrigo gris y cuello de tortuga negro',
    en: 'Carlos Anaya Ruiz, founder of the software consultancy, in a studio portrait wearing a grey overcoat and a black turtleneck',
  } as Record<Locale, string>,
  appleTouchIcon: '/apple-touch-icon.png',
  icon192: '/icon-192.png',
  icon512: '/icon-512.png',
  iconMaskable: '/icon-maskable-512.png',
  favicon: '/favicon.ico',
  iconSvg: '/icon.svg',
} as const

/**
 * Canonical route table.
 *
 * Keyed by the internal (Spanish) pathname that `i18n/routing.ts` uses, with
 * the localised segment for each locale. Anything that needs to build a URL
 * for a page — sitemap, schema, breadcrumbs, hreflang — reads this, so a
 * renamed slug can never leave a stale reference behind.
 */
export const ROUTES = {
  home: { es: '', en: '' },
  services: { es: '/servicios', en: '/services' },
  seoTecnico: { es: '/seo-tecnico', en: '/technical-seo' },
  desarrolloWeb: { es: '/desarrollo-web', en: '/web-development' },
  automatizacionIa: { es: '/automatizacion-ia', en: '/ai-automation' },
  dashboards: { es: '/dashboards', en: '/dashboards' },
  sobreMi: { es: '/sobre-mi', en: '/about' },
  contacto: { es: '/contacto', en: '/contact' },
  agenda: { es: '/agenda', en: '/agenda' },
  /** Link in bio: reemplaza el linktree aparte. /en es /links. */
  enlaces: { es: '/enlaces', en: '/links' },
  libros: { es: '/libros', en: '/books' },
  /** Cursos que se IMPARTEN. En preparación. */
  cursos: { es: '/cursos', en: '/courses' },
  casos: { es: '/casos', en: '/cases' },
  proyectos: { es: '/proyectos', en: '/projects' },
  premios: { es: '/premios', en: '/awards' },
  certificaciones: { es: '/certificaciones', en: '/certifications' },
  cv: { es: '/cv', en: '/cv' },
  /**
   * El índice del blog. Los artículos NO están aquí: son cien URLs generadas
   * desde `data/blog.ts`, y meterlas en esta tabla la volvería un registro de
   * contenido en vez de un mapa de secciones. El sitemap las añade aparte,
   * filtrando por fecha de publicación.
   */
  blog: { es: '/blog', en: '/blog' },
  precios: { es: '/precios', en: '/pricing' },
  aliados: { es: '/aliados', en: '/partners' },
  industrias: { es: '/industrias', en: '/industries' },
  distribuidores: { es: '/distribuidores', en: '/distributors' },
  construccion: { es: '/construccion', en: '/construction' },
  manufactura: { es: '/manufactura', en: '/manufacturing' },
  logistica: { es: '/logistica', en: '/logistics' },
  serviciosProfesionales: {
    es: '/servicios-profesionales',
    en: '/professional-services',
  },
  /** Contables y fiscales. `serviciosProfesionales` cubre legal, consultoría y arquitectura. */
  despachosContables: { es: '/despachos-contables', en: '/accounting-firms' },
  salud: { es: '/salud', en: '/healthcare' },
  privacidad: { es: '/privacidad', en: '/privacy' },
  terminos: { es: '/terminos', en: '/terms' },
  /**
   * La revisión gratis de la ficha de Google, y su acuse. La de gracias va
   * con `noindex` y FUERA del sitemap y de llms.txt: solo existe después de
   * un envío, así que listarla sería ofrecer una conversión que no ocurrió.
   */
  revisionFicha: { es: '/revision-ficha-google', en: '/google-profile-review' },
  revisionFichaGracias: {
    es: '/revision-ficha-google/gracias',
    en: '/google-profile-review/thanks',
  },
  solucionDespachos: {
    es: '/soluciones/automatizacion-despachos-contables',
    en: '/solutions/accounting-firm-automation',
  },
  solucionDistribuidoras: {
    es: '/soluciones/portal-pedidos-cobranza-distribuidoras',
    en: '/solutions/b2b-orders-collections-distributors',
  },
  solucionManufactura: {
    es: '/soluciones/cotizador-produccion-manufactura',
    en: '/solutions/manufacturing-quoting-production',
  },
  primeraVersion: {
    es: '/primera-version-5-dias',
    en: '/first-version-5-days',
  },
  /** Diagnóstico B2B de cuatro preguntas. */
  diagnostico: { es: '/diagnostico', en: '/diagnostic' },
  prensa: { es: '/prensa-y-conferencias', en: '/press-and-speaking' },
  manifiesto: { es: '/manifiesto', en: '/manifesto' },
  glosario: { es: '/glosario', en: '/glossary' },
  calculadoraExcel: { es: '/calculadora-excel', en: '/excel-cost-calculator' },
  cfdiExcel: {
    es: '/herramientas/cfdi-a-excel',
    en: '/tools/cfdi-to-excel',
  },
} as const

export type RouteKey = keyof typeof ROUTES

/** Absolute URL for a route in a given locale. */
export function routeUrl(key: RouteKey, locale: Locale): string {
  return `${SITE_CONFIG.url}/${locale}${ROUTES[key][locale]}`
}

/** Locale-relative path for a route, e.g. `/seo-tecnico`. */
export function routePath(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale]
}

export function getSiteConfig(locale: Locale) {
  const configs: Record<
    Locale,
    { title: string; description: string; ogLocale: string }
  > = {
    es: {
      title: 'Carlos Anaya Ruiz — consultora de software',
      description:
        'Carlos Anaya Ruiz, fundador de la consultora de software e IA en Ciudad de México. Más de 25,000 seguidores. Primera versión sin costo.',
      ogLocale: 'es_MX',
    },
    en: {
      title: 'Carlos Anaya Ruiz — software consultancy',
      description:
        'Carlos Anaya Ruiz, founder of the software and AI consultancy in Mexico City. Over 25,000 followers. Free first version in 5 business days.',
      ogLocale: 'en_US',
    },
  }
  return { ...SITE_CONFIG, ...configs[locale], name: SITE_CONFIG.name }
}
