/**
 * ════════════════════════════════════════════════════════════════════════
 * JSON-LD ENTITY GRAPH
 *
 * One question this file has to answer without ambiguity, for Google and for
 * the AI crawlers: *who is this, what does he sell, where, and why trust him.*
 *
 * Shape of the graph:
 *
 *   #person    Person            — the primary entity. This is a personal brand,
 *                                  so the human is the hub, not the company.
 *   #business  ProfessionalService — what the person operates. Linked both ways
 *                                  (Person.worksFor ⇄ ProfessionalService.founder).
 *   #website   WebSite           — the site itself, published by #person.
 *   #service-* Service           — the four offerings, one stable @id each.
 *   …#webpage  WebPage subtype   — one per URL, locale-specific @id.
 *
 * Rules this file follows, deliberately:
 *
 *  1. Nothing is invented. No SearchAction for a search that does not exist, no
 *     `dateModified` of "today", no `priceRange`, no `aggregateRating`, no
 *     `review`, no `openingHours`. Self-serving review markup cannot legitimately
 *     produce stars and we have no review data; fabricated freshness is a
 *     spam signal, not an optimisation.
 *  2. Every URL comes from the ROUTES table in `lib/constants.ts`. A renamed
 *     slug can therefore never leave a stale reference behind.
 *  3. An `@id` is only referenced from a graph where that node exists — either
 *     in the same `@graph`, or in the layout graph, which is emitted on every
 *     page (that is what makes #person / #business / #website always safe).
 *     Everything else is referenced by `url`.
 *  4. Entities that are the same thing in both languages share one
 *     locale-independent `@id`; pages, which are genuinely different documents
 *     per locale, get locale-specific ones.
 * ════════════════════════════════════════════════════════════════════════
 */

import {
  SITE_CONFIG,
  NAP,
  SOCIAL_LINKS,
  SEO_IMAGES,
  LOGO,
  ROUTES,
  routeUrl,
  type RouteKey,
} from './constants'
import { DIRECTORS } from '@/data/team'
import { REAL_CASES } from '@/data/real-cases'
import type { Locale } from '@/data/types'
import { getServices } from '@/data/services'
import { getAwards } from '@/data/awards'
import { getEducation } from '@/data/education'
import {
  BOOK,
  RELEASE_DATE,
  BOOK_REPO,
  AUDIO_SAMPLE,
  bookSlug,
  storeLinks,
  storeUrls,
  type BookFormatId,
} from '@/data/books'
import { getCourseModules, getTeachingCourse } from '@/data/teaching-courses'

const BASE_URL = SITE_CONFIG.url

/* ══════════════════════════════════════════════════════════════════════
   TYPES
   ══════════════════════════════════════════════════════════════════════ */

/** A single JSON-LD node. Loose by necessity, but never `any`. */
export type JsonLdNode = { '@type': string | readonly string[] } & Record<
  string,
  unknown
>

/** What every page-level generator returns: one self-contained graph. */
export interface SchemaGraph {
  '@context': 'https://schema.org'
  '@graph': JsonLdNode[]
}

/** WebPage subtypes we actually use. Keeps typos out of `@type`. */
export type WebPageType =
  | 'WebPage'
  | 'AboutPage'
  | 'ProfilePage'
  | 'ContactPage'
  | 'CollectionPage'
  | 'ItemPage'

/**
 * Real publication / modification dates, supplied by the page.
 *
 * `dateModified` is intentionally optional and is **omitted** when absent.
 * A page whose real modification date is unknown says nothing about it rather
 * than claiming the date of the last build.
 */
export interface PageDates {
  /** ISO date. Defaults to `SITE_CONFIG.foundingDate`. */
  datePublished?: string
  /** ISO date of a *real* content change. Omitted entirely when not supplied. */
  dateModified?: string
}

export interface FaqEntry {
  question: string
  answer: string
}

/**
 * Breadcrumb trail item. Prefer `route` (resolved through ROUTES); `url` is a
 * locale-relative path kept for callers that build trails by hand.
 */
export interface BreadcrumbItem {
  name: string
  route?: RouteKey
  url?: string
}

/** The four service pages, by ROUTES key. */
export type ServiceRouteKey =
  | 'seoTecnico'
  | 'desarrolloWeb'
  | 'automatizacionIa'
  | 'dashboards'

/**
 * What a service page hands us to describe itself.
 *
 * Structurally compatible with the `Service` record in `data/services.ts`, so a
 * page can pass its own data record straight through instead of re-declaring a
 * local literal that can drift.
 */
export interface ServiceDescriptor {
  id: string
  title: string
  description: string
  /** Preferred: the ROUTES key of the service page. */
  route?: RouteKey
  /** Legacy locale-specific slug. Only a fallback when `id` is unrecognised. */
  slug?: string
}

export type LegalPageKind = 'privacy' | 'terms'

/* ══════════════════════════════════════════════════════════════════════
   STABLE IDENTIFIERS
   ══════════════════════════════════════════════════════════════════════ */

/** Locale-independent @ids: the same real-world thing in every language. */
const ID = {
  person: `${BASE_URL}/#person`,
  personImage: `${BASE_URL}/#personimage`,
  business: `${BASE_URL}/#business`,
  website: `${BASE_URL}/#website`,
} as const

// Solo idioma (es/en), sin región: la consultora atiende a empresas de cualquier país.
const langTag = (locale: Locale): string => (locale === 'en' ? 'en' : 'es')

const pageIdFor = (pageUrl: string): string => `${pageUrl}#webpage`
const breadcrumbIdFor = (pageUrl: string): string => `${pageUrl}#breadcrumb`
const faqIdFor = (pageUrl: string): string => `${pageUrl}#faq`

/** Canonical entity slug per service page, so the @id never depends on locale. */
const SERVICE_ENTITY_SLUG: Record<ServiceRouteKey, string> = {
  seoTecnico: 'seo-tecnico',
  desarrolloWeb: 'desarrollo-web',
  automatizacionIa: 'automatizacion-ia',
  dashboards: 'dashboards',
}

const serviceEntityId = (route: ServiceRouteKey): string =>
  `${BASE_URL}/#service-${SERVICE_ENTITY_SLUG[route]}`

/**
 * Every id / slug the codebase has ever used for a service, mapped onto its
 * ROUTES key. `data/services.ts` and the page files disagree on some ids
 * (`nextjs-firebase` vs `desarrollo-web`); this is where that is reconciled,
 * so both resolve to one entity and one URL.
 */
const SERVICE_ALIASES = {
  'seo-tecnico': 'seoTecnico',
  'technical-seo': 'seoTecnico',
  'nextjs-firebase': 'desarrolloWeb',
  'desarrollo-web': 'desarrolloWeb',
  'web-development': 'desarrolloWeb',
  'ai-automation': 'automatizacionIa',
  'automatizacion-ia': 'automatizacionIa',
  dashboards: 'dashboards',
} as const satisfies Record<string, ServiceRouteKey>

function isServiceRouteKey(key: RouteKey): key is ServiceRouteKey {
  return key in SERVICE_ENTITY_SLUG
}

/** Reverse lookup: a localised path segment back to its ROUTES key. */
function routeKeyFromPath(pathOrSlug: string): RouteKey | undefined {
  const path = pathOrSlug.startsWith('/') ? pathOrSlug : `/${pathOrSlug}`
  return (Object.keys(ROUTES) as RouteKey[]).find(
    (key) => ROUTES[key].es === path || ROUTES[key].en === path
  )
}

function serviceRouteKey(idOrSlug: string): ServiceRouteKey | undefined {
  const alias = (SERVICE_ALIASES as Record<string, ServiceRouteKey | undefined>)[
    idOrSlug
  ]
  if (alias) return alias
  const fromPath = routeKeyFromPath(idOrSlug)
  return fromPath && isServiceRouteKey(fromPath) ? fromPath : undefined
}

interface ResolvedService {
  entityId: string
  url: string
  route?: ServiceRouteKey
}

/** Resolves a descriptor to a canonical entity @id and a ROUTES-built URL. */
function resolveService(
  service: ServiceDescriptor,
  locale: Locale
): ResolvedService {
  // An explicit route key wins: it is the only value that cannot drift.
  if (service.route) {
    return {
      entityId: isServiceRouteKey(service.route)
        ? serviceEntityId(service.route)
        : `${BASE_URL}/#service-${service.route}`,
      url: routeUrl(service.route, locale),
      route: isServiceRouteKey(service.route) ? service.route : undefined,
    }
  }

  const route =
    serviceRouteKey(service.id) ??
    (service.slug ? serviceRouteKey(service.slug) : undefined)

  if (route) {
    return {
      entityId: serviceEntityId(route),
      url: routeUrl(route, locale),
      route,
    }
  }

  // Last resort for a service that is not in ROUTES yet: use what the caller
  // gave us rather than guessing a path.
  const slug = (service.slug ?? service.id).replace(/^\/+/, '')
  return {
    entityId: `${BASE_URL}/#service-${slug}`,
    url: `${BASE_URL}/${locale}/${slug}`,
  }
}

/** `''` → `''`, `'about'` → `'/about'`, `'/about'` → `'/about'`. */
function normalizePath(path: string): string {
  if (!path) return ''
  return path.startsWith('/') ? path : `/${path}`
}

const homeCrumb = (locale: Locale): BreadcrumbItem => ({
  name: locale === 'en' ? 'Home' : 'Inicio',
  route: 'home',
})

/* ══════════════════════════════════════════════════════════════════════
   SHARED VALUE OBJECTS
   ══════════════════════════════════════════════════════════════════════ */

/**
 * Identity links. `sameAs` here plus `rel="me"` on the rendered links is what
 * lets Google reconcile the profiles into one entity — so this list stays
 * exactly as long as the set of profiles that genuinely belong to Carlos.
 *
 * Person profiles only. The consultancy's LinkedIn, Crunchbase organization
 * and Google Business Profile live on `#business`. The personal Crunchbase
 * profile and npm belong here, with the other technical profiles. YouTube
 * stays off until the owner asks for it: a padded or premature `sameAs`
 * weakens entity resolution.
 */
const SAME_AS: string[] = [
  SOCIAL_LINKS.linkedin,
  SOCIAL_LINKS.github,
  SOCIAL_LINKS.x,
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.tiktok,
  SOCIAL_LINKS.medium,
  SOCIAL_LINKS.facebook,
  SOCIAL_LINKS.devto,
  SOCIAL_LINKS.producthunt,
  SOCIAL_LINKS.pypi,
  SOCIAL_LINKS.npm,
  SOCIAL_LINKS.crunchbasePerson,
  SOCIAL_LINKS.hashnode,
  SOCIAL_LINKS.hashnodeBlog,
]

/** La consultora: página de empresa, Crunchbase, ficha de Google y Clutch. */
const BUSINESS_SAME_AS: string[] = [
  SOCIAL_LINKS.linkedinCompany,
  SOCIAL_LINKS.crunchbase,
  SOCIAL_LINKS.googleBusiness,
  SOCIAL_LINKS.clutch,
]

const directorId = (slug: string): string => `${BASE_URL}/#${slug}`

function generateLogoSchema(): JsonLdNode {
  return {
    '@type': 'ImageObject',
    '@id': `${BASE_URL}/#logo`,
    url: `${BASE_URL}${LOGO.src}`,
    contentUrl: `${BASE_URL}${LOGO.src}`,
    width: LOGO.width,
    height: LOGO.height,
  }
}

function generateDirectorSchema(slug: string): JsonLdNode {
  const person = DIRECTORS.find((item) => item.slug === slug)
  if (!person) throw new Error(`Director desconocido: ${slug}`)
  return {
    '@type': 'Person',
    '@id': directorId(person.slug),
    name: person.name,
    jobTitle: person.jobTitle,
    worksFor: { '@id': ID.business },
    image: `${BASE_URL}${person.image}`,
    knowsAbout: [...person.specialties],
  }
}

/** Topical expertise. Shared by #person and #business so they never drift. */
const KNOWS_ABOUT: string[] = [
  'Desarrollo de software a la medida',
  'Custom software',
  'Automatización para pymes',
  'Portales de clientes',
  'Client portals',
  'Technical SEO',
  'SEO Técnico',
  'Core Web Vitals',
  'Schema.org',
  'JSON-LD',
  'Structured Data',
  'Information Architecture',
  'Site Migrations',
  'Web Performance',
  'Next.js',
  'React',
  'TypeScript',
  'Firebase',
  'Node.js',
  'Python',
  'Artificial Intelligence',
  'LLM Integration',
  'Dashboards',
  'Power BI',
  'Data Visualization',
  'Project Management',
  'Scrum',
  'PMBOK',
  'CI/CD',
  'AWS',
  'Full-Stack Development',
]

/* Ronda SEO v12 (14 dic 2026): México como país principal, las cuatro
   ciudades que tienen página propia (/es/desarrollo-de-software-{ciudad}) y,
   al final, «Todo el mundo». No es contradictorio: el orden dice dónde se
   concentra la demanda y el último nodo dice que se atiende a cualquier país.
   Sin dirección en esas ciudades: no hay oficina ahí y el grafo no la inventa.
   Una sola fuente para el ProfessionalService, los Service y las landings. */
export const SERVICE_CITIES = [
  { es: 'Ciudad de México', en: 'Mexico City' },
  { es: 'Monterrey', en: 'Monterrey' },
  { es: 'Guadalajara', en: 'Guadalajara' },
  { es: 'Querétaro', en: 'Querétaro' },
] as const

export function cityNode(name: string, locale: Locale): JsonLdNode {
  return {
    '@type': 'City',
    name,
    containedInPlace: { '@type': 'Country', name: locale === 'en' ? 'Mexico' : 'México' },
  }
}

export function areaServed(locale: Locale): JsonLdNode[] {
  return [
    { '@type': 'Country', name: locale === 'en' ? 'Mexico' : 'México' },
    ...SERVICE_CITIES.map((c) => cityNode(locale === 'en' ? c.en : c.es, locale)),
    { '@type': 'Place', name: locale === 'en' ? 'Worldwide' : 'Todo el mundo' },
  ]
}

/* SIN DIRECCIÓN, a propósito (2026-10-30). Ni `address`, ni `geo`, ni
   `workLocation`/`occupationLocation`, ni `homeLocation` de Carlos o del
   despacho: el servicio es en línea y el sitio ya no publica ciudad ni
   coordenadas. El único domicilio del sitio vive dentro del aviso de
   privacidad, que es donde la LFPDPPP lo pide. La ciudad de empresas,
   escuelas y proyectos (data/companies|education|engagements) sí se queda. */

/**
 * Los idiomas en que se PRESTA EL SERVICIO. Dos, y es correcto: el sitio y la
 * atención existen en español e inglés.
 */
const AVAILABLE_LANGUAGES: JsonLdNode[] = [
  { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
  { '@type': 'Language', name: 'English', alternateName: 'en' },
]

/**
 * Los idiomas que HABLA LA PERSONA. Tres.
 *
 * Son dos conceptos distintos y estaban compartiendo una constante:
 * `ProfessionalService.availableLanguage` y `Person.knowsLanguage` leían el
 * mismo array de dos, mientras /es/cv y /es/certificaciones publican TRES con
 * su nivel MCER —Español C2, Inglés C1 (TOEFL 92), Francés A2— y la placa
 * rotula «Idiomas 3». El grafo se contradecía con la página en la misma
 * respuesta.
 *
 * `/llms.txt` ya listaba los tres, así que la contradicción era interna al
 * repo, no una duda sobre el dato.
 *
 * ⚠ Si se añade o quita un idioma en `data/personal.ts`, se actualiza aquí.
 * Derivarlo del dato pediría importar `getPersonalInfo` en este archivo, que
 * hoy no depende de `data/personal.ts` y es el nodo que se emite en las 32
 * rutas — el `name` en inglés tampoco sale de ahí, porque el dato está en
 * español.
 */
const KNOWS_LANGUAGE: JsonLdNode[] = [
  { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
  { '@type': 'Language', name: 'English', alternateName: 'en' },
  { '@type': 'Language', name: 'French', alternateName: 'fr' },
]

/**
 * The offer catalogue, built from real service data and ROUTES.
 *
 * Referenced **by url**, not by `@id`: the Service nodes only exist in the home
 * and services-hub graphs, and #person is emitted on every page — pointing at
 * their @ids from here would dangle on every other URL.
 */
function offerCatalog(locale: Locale): JsonLdNode {
  const items = getServices(locale).flatMap((service): JsonLdNode[] => {
    if (!isServiceRouteKey(service.route)) return []
    const route = service.route
    const floor =
      route === 'automatizacionIa'
        ? 15000
        : route === 'dashboards'
          ? 25000
          : route === 'desarrolloWeb'
            ? 45000
            : undefined
    const offered = {
      '@type': 'Service',
      name: service.title,
      url: routeUrl(route, locale),
      provider: { '@id': ID.business },
    }
    /* Sin precio publicado no hay Offer: una oferta sin precio es una
       propiedad vacía para Google. El servicio va directo al catálogo. */
    if (!floor) return [offered]
    return [
      {
        '@type': 'Offer',
        itemOffered: offered,
        priceCurrency: 'MXN',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: String(floor),
          priceCurrency: 'MXN',
          valueAddedTaxIncluded: false,
        },
      } satisfies JsonLdNode,
    ]
  })

  return {
    '@type': 'OfferCatalog',
    name:
      locale === 'en'
        ? 'Consulting & Development Services'
        : 'Servicios de Consultoría y Desarrollo',
    itemListElement: items,
  }
}

/* ══════════════════════════════════════════════════════════════════════
   ENTITY NODES
   ══════════════════════════════════════════════════════════════════════ */

/**
 * The headshot, as its own graph member so #person, #business and every
 * WebPage can reference one image entity instead of repeating it.
 * Emitted by `generateLayoutGraph`, i.e. present on every page.
 */
function generatePersonImageSchema(locale: Locale): JsonLdNode {
  return {
    '@type': 'ImageObject',
    '@id': ID.personImage,
    url: `${BASE_URL}${SEO_IMAGES.hdBlack}`,
    contentUrl: `${BASE_URL}${SEO_IMAGES.hdBlack}`,
    width: SEO_IMAGES.hdBlackWidth,
    height: SEO_IMAGES.hdBlackHeight,
    caption: SEO_IMAGES.hdAlt[locale],
    inLanguage: langTag(locale),
  }
}

/** #person — the primary entity of the whole site. */
export function generatePersonSchema(locale: Locale): JsonLdNode {
  const jobTitle =
    locale === 'en'
      ? 'Founder & CEO, Carlos Anaya Ruiz software engineering firm'
      : 'Fundador y Director General (CEO), Carlos Anaya Ruiz firma de ingeniería de software'

  return {
    '@type': 'Person',
    '@id': ID.person,
    name: NAP.name,
    alternateName: ['Carlos Anaya Ruíz', 'Carlos Anaya'],
    givenName: 'Carlos',
    familyName: 'Anaya Ruiz',
    url: BASE_URL,
    image: { '@id': ID.personImage },
    jobTitle,
    description:
      locale === 'en'
        ? 'Carlos Anaya Ruiz is the founder of the software, automation, and AI consultancy in Mexico City, operating since May 2024. This is the person behind carlosanayaruiz.com, distinct from the consultancy he founded. Engineering graduate of Tecnológico de Monterrey (Cybersecurity specialty). He remains personally involved in the direction of every project; diagnostic sessions are led by one of our Project Managers. PMP and Scrum Master. Verified figures: 40 projects, 25 companies, USD 150K, and more than 25,000 combined followers across social media.'
        : 'Carlos Anaya Ruiz es el fundador de la consultora de software, automatización e inteligencia artificial en Ciudad de México, en operación desde mayo de 2024. Es la persona detrás de carlosanayaruiz.com, distinta de la consultora que fundó. Egresado de Ingeniería del Tecnológico de Monterrey (especialidad en Ciberseguridad). Se involucra personalmente en la dirección de cada proyecto; las sesiones de diagnóstico las atiende uno de nuestros Project Managers. PMP y Scrum Master. Cifras verificadas: 40 proyectos, 25 empresas, USD 150K y más de 25,000 seguidores combinados en redes sociales.',
    disambiguatingDescription:
      locale === 'en'
        ? 'Founder of the software, automation, and AI consultancy in Mexico City since May 2024. Distinct from other people named Carlos Anaya Ruiz.'
        : 'Fundador de la consultora de software, automatización e IA en Ciudad de México desde mayo de 2024. Distinto de otros homónimos llamados Carlos Anaya Ruiz.',
    email: `mailto:${NAP.email}`,
    nationality: { '@type': 'Country', name: 'Mexico' },
    knowsLanguage: KNOWS_LANGUAGE,
    knowsAbout: KNOWS_ABOUT,
    /**
     * LAS CUATRO CREDENCIALES, DERIVADAS DEL DATO.
     *
     * Este array estaba escrito A MANO con tres entradas, mientras
     * /certificaciones construía su `ItemList` del dato real con cuatro. Una
     * sola respuesta HTTP contenía SIETE nodos
     * `EducationalOccupationalCredential` para cuatro credenciales, y las dos
     * copias se contradecían:
     *
     *   · el PMP dos veces, y la copia manual SIN `recognizedBy`
     *   · el TOEFL dos veces con DOS nombres distintos, y solo una diciendo ETS
     *   · la Especialización en IA ausente de `hasCredential`
     *
     * La copia manual era estrictamente más pobre, y es la que viajaba en las
     * 32 rutas porque este nodo lo emite el layout.
     *
     * Ahora sale de `data/education.ts` y `data/awards.ts` —las mismas fuentes
     * que pintan /certificaciones y /cv— así que no puede volver a divergir. El
     * PMP y Scrum Master van a mano: Carlos confirmó ambas. No hay folio ni
     * fecha en el repo, así que no se inventan `identifier` ni `validFrom`.
     * El curso de Udemy de 35 PDU sigue siendo otra cosa y no se declara aquí.
     */
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential' as const,
        name: 'PMP',
        credentialCategory: 'Professional Certification',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Project Management Institute',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential' as const,
        name: 'Scrum Master',
        credentialCategory: 'Professional Certification',
      },
      ...getAwards(locale)
        .filter((award) => award.kind === 'certification')
        .map((award) => ({
          '@type': 'EducationalOccupationalCredential' as const,
          name: award.title,
          credentialCategory: 'Language Certification',
          recognizedBy: { '@type': 'Organization', name: award.organization },
          dateCreated: award.date,
        })),
      ...getEducation(locale).map((item) => ({
        '@type': 'EducationalOccupationalCredential' as const,
        name: `${item.degree} · ${item.field}`,
        credentialCategory: item.kind === 'degree' ? 'degree' : 'Specialization',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: item.institution,
        },
        dateCreated: item.endDate,
      })),
    ],
    /**
     * Los reconocimientos, como texto y sacados del dato.
     *
     * `Person.award` es la propiedad que schema.org tiene para esto y el grafo
     * no la traía, aunque `data/awards.ts` lleva las tres entradas con su
     * organización y su fecha. No se inventa nada: cada cadena es
     * «{título} — {organización} ({año})», compuesta del registro.
     */
    award: getAwards(locale).map(
      (a) => `${a.title} — ${a.organization} (${a.date.slice(0, 4)})`
    ),
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Tecnológico de Monterrey',
        department:
          locale === 'en'
            ? 'School of Engineering and Sciences'
            : 'Escuela de Ingeniería y Ciencias',
      },
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: jobTitle,
    },
    // Both directions of the person ⇄ practice relationship.
    /**
     * DOS empleadores, y el grafo se contradecía sin ellos.
     *
     * `worksFor` apuntaba solo a `#business` —su propio despacho— mientras la
     * `description` del `ProfilePage` dice «Director de Tecnologías en Law
     * despacho de inmigración» y `data/experience.ts` lo declara `current:
     * true`. Un grafo que describe en prosa un empleo que su propia propiedad
     * estructurada no declara es exactamente el tipo de incoherencia que un
     * asistente resuelve mal.
     *
     * El despacho propio va primero porque es la entidad que vende los cuatro
     * servicios de este sitio.
     */
    worksFor: [{ '@id': ID.business }],
    hasOfferCatalog: offerCatalog(locale),
    // A URL, not an @id: the ProfilePage node only exists on the about page.
    mainEntityOfPage: routeUrl('sobreMi', locale),
    sameAs: SAME_AS,
  }
}

/**
 * #business — the practice Carlos operates.
 *
 * A first-class graph member, not an inline `worksFor` blob, so "what does he
 * sell and where" resolves to a real node with a contact point, area served
 * and offer catalogue.
 *
 * Deliberately absent: `aggregateRating`
 * and `review` (self-serving review markup is not eligible for stars and we
 * have no review data), `openingHours` (remote, by appointment — hours would
 * be a claim we cannot keep).
 */
export function generateProfessionalServiceSchema(locale: Locale): JsonLdNode {
  return {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': ID.business,
    name:
      locale === 'en'
        ? 'Carlos Anaya Ruiz — software consultancy'
        : SITE_CONFIG.businessName,
    alternateName: [
      SITE_CONFIG.name,
      locale === 'en'
        ? 'Carlos Anaya Ruiz | Technology consultancy'
        : 'Carlos Anaya Ruiz | Consultoría Tecnológica',
      locale === 'en' ? 'Software engineering firm' : 'Firma de ingeniería de software',
      locale === 'en' ? 'Software consultancy' : 'Consultora de software',
    ],
    foundingDate: SITE_CONFIG.practiceFounded,
    logo: { '@id': `${BASE_URL}/#logo` },
    slogan:
      locale === 'en'
        ? 'An engineering firm backed by a full team, with direct CEO involvement and a dedicated human Account Executive on every project.'
        : 'Firma de ingeniería con equipo detrás, involucramiento directo del CEO y Ejecutivo de Cuenta humano dedicado en cada proyecto.',
    url: BASE_URL,
    image: { '@id': `${BASE_URL}/#logo` },
    description:
      locale === 'en'
        ? 'Software engineering firm with a multidisciplinary team (not a one-person operation) in Mexico City, serving SMBs and large enterprises worldwide: custom software, client and employee portals, dashboards, integrations, technical SEO, and applied AI automation. Founder & CEO Carlos Anaya Ruiz remains personally involved in the direction of every project; diagnostic sessions are led by one of our Senior Project Managers, and every client works with a dedicated human Account Executive (no chatbots, no bureaucracy), receiving the same enterprise engineering standard regardless of company size. First version free in 5 business days; fixed price only if you like it.'
        : 'Firma de ingeniería de software con equipo multidisciplinario (no operación unipersonal) en Ciudad de México, para pymes y grandes empresas en cualquier país: software a la medida, portales de clientes y empleados, tableros, integraciones, SEO técnico y automatización con IA aplicada. El Fundador y CEO Carlos Anaya Ruiz se involucra personalmente en la dirección de cada proyecto; las sesiones de diagnóstico las atiende uno de nuestros Project Managers, y cada cliente cuenta con un Ejecutivo de Cuenta humano dedicado (sin chatbots ni burocracia), recibiendo el mismo estándar de ingeniería sin importar el tamaño de la empresa. Primera versión sin costo en 5 días hábiles; precio cerrado solo si le gusta.',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 1 + DIRECTORS.length,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: locale === 'en' ? 'Mexico City' : 'Ciudad de México',
      addressCountry: 'MX',
    },
    founder: { '@id': ID.person },
    employee: [
      { '@id': ID.person },
      ...DIRECTORS.map((person) => ({ '@id': directorId(person.slug) })),
    ],
    telephone: NAP.phoneDisplay,
    email: `mailto:${NAP.email}`,
    hasMap: SOCIAL_LINKS.googleBusiness,
    areaServed: areaServed(locale),
    availableLanguage: AVAILABLE_LANGUAGES,
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: AVAILABLE_LANGUAGES,
    /* DOS puntos de contacto y no uno, porque no son el mismo canal.
       WhatsApp no es «el teléfono»: tiene su propia URL, su propio uso —una
       duda corta— y es como llega la mayoría desde un móvil en México. Un
       solo nodo que mezcla correo y teléfono describe mal la realidad, y un
       asistente que lee ese grafo no puede ofrecer el canal correcto.

       `contactOption` no lleva `TollFree` ni nada parecido: no aplica, y
       marcar lo que no es cierto es peor que no marcar. */
    contactPoint: {
      '@type': 'ContactPoint',
      contactType:
        locale === 'en'
          ? 'Dedicated Account Executive & CEO direct line (human attention, no chatbots)'
          : 'Ejecutivo de Cuenta dedicado y línea directa con el CEO (atención humana, sin chatbots)',
      telephone: NAP.phoneDisplay,
      email: `mailto:${NAP.email}`,
      url: routeUrl('contacto', locale),
      availableLanguage: AVAILABLE_LANGUAGES,
    },
    hasOfferCatalog: offerCatalog(locale),
    sameAs: BUSINESS_SAME_AS,
  }
}

/**
 * #website.
 *
 * No `potentialAction` / `SearchAction`: there is no site search, and markup
 * for a search endpoint that does not exist is fabricated structured data.
 */
export function generateWebSiteSchema(locale: Locale): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    name: SITE_CONFIG.name,
    alternateName: BASE_URL.replace(/^https?:\/\//, ''),
    url: BASE_URL,
    description:
      locale === 'en'
        ? 'Portals, dashboards, and automations for businesses in any country, by Carlos Anaya Ruiz. The first version is free.'
        : 'Portales, tableros y automatizaciones para empresas de cualquier país, por Carlos Anaya Ruiz. La primera versión, sin costo.',
    inLanguage: langTag(locale),
    publisher: { '@id': ID.person },
    copyrightHolder: { '@id': ID.person },
    about: { '@id': ID.person },
    image: { '@id': ID.personImage },
  }
}

/* ══════════════════════════════════════════════════════════════════════
   PAGE NODES
   ══════════════════════════════════════════════════════════════════════ */

interface PageNodeOptions extends PageDates {
  locale: Locale
  /** Absolute page URL — always built from ROUTES by the caller. */
  pageUrl: string
  name: string
  description?: string
  type?: WebPageType
  /** Set when the same graph also emits a BreadcrumbList for this page. */
  hasBreadcrumb?: boolean
  /** @id of the entity the page is primarily about, when there is one. */
  mainEntityId?: string
  /** Only for pages where the headshot actually renders. */
  showsPrimaryImage?: boolean
}

function buildPageNode({
  locale,
  pageUrl,
  name,
  description,
  type = 'WebPage',
  hasBreadcrumb = false,
  mainEntityId,
  showsPrimaryImage = false,
  datePublished,
  dateModified,
}: PageNodeOptions): JsonLdNode {
  return {
    '@type': type,
    '@id': pageIdFor(pageUrl),
    url: pageUrl,
    name,
    ...(description ? { description } : {}),
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.person },
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    inLanguage: langTag(locale),
    ...(showsPrimaryImage
      ? { primaryImageOfPage: { '@id': ID.personImage } }
      : {}),
    ...(hasBreadcrumb ? { breadcrumb: { '@id': breadcrumbIdFor(pageUrl) } } : {}),
    // Real dates only: `datePublished` falls back to when the site was first
    // published; `dateModified` is omitted unless the page passes a true one.
    datePublished: datePublished ?? SITE_CONFIG.foundingDate,
    ...(dateModified ? { dateModified } : {}),
  }
}

export interface WebPageOptions extends PageDates {
  locale: Locale
  /** ROUTES key. The only way a page URL is built. */
  route: RouteKey
  name: string
  description?: string
  type?: WebPageType
  hasBreadcrumb?: boolean
  mainEntityId?: string
  showsPrimaryImage?: boolean
}

/** A single WebPage (or subtype) node for a route in the ROUTES table. */
export function generateWebPageSchema(options: WebPageOptions): JsonLdNode {
  const { route, ...rest } = options
  return buildPageNode({ ...rest, pageUrl: routeUrl(route, options.locale) })
}

/**
 * BreadcrumbList. `pageUrl` gives the node a stable @id so the page can point
 * at it with `breadcrumb`.
 */
export function generateBreadcrumbSchema(
  items: readonly BreadcrumbItem[],
  locale: Locale,
  pageUrl?: string
): JsonLdNode {
  // Google (informe "Rutas de exploración") exige itemListElement no vacío con
  // ListItem position/name/item. Se valida al generar: un breadcrumb inválido
  // rompe el build en lugar de publicarse.
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('[schema] BreadcrumbList sin items (' + (pageUrl ?? locale) + ')')
  }
  const list = items.map((item, index) => {
    const name = typeof item.name === 'string' ? item.name.trim() : ''
    if (!name) {
      throw new Error('[schema] BreadcrumbList item ' + (index + 1) + ' sin name (' + (pageUrl ?? locale) + ')')
    }
    const url = item.route
      ? routeUrl(item.route, locale)
      : /^https?:\/\//.test(item.url ?? '')
        ? String(item.url)
        : BASE_URL + '/' + locale + normalizePath(item.url ?? '')
    if (!/^https:\/\/[^\s]+$/.test(url)) {
      throw new Error('[schema] BreadcrumbList item ' + (index + 1) + ' con item no absoluto: ' + url)
    }
    return {
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url,
    }
  })
  // El @id SIEMPRE se emite. Si la página declara breadcrumb: { '@id': ...#breadcrumb }
  // (hasBreadcrumb) y el BreadcrumbList no lleva ese @id, la referencia queda
  // colgando y Google la lee como un segundo BreadcrumbList sin itemListElement
  // ("Falta el campo itemListElement"). Sin pageUrl explícito se usa la URL del
  // último item, que es la página actual.
  const idBase = (pageUrl ?? String(list[list.length - 1].item)).replace(/#.*$/, '')
  return {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbIdFor(idBase),
    itemListElement: list,
  }
}

/**
 * FAQPage.
 *
 * Google retired FAQ rich results for most sites in 2023, so this will not
 * render as an expandable snippet. It stays because it is still the cleanest
 * machine-readable form of a question-and-answer block, and AI crawlers and
 * assistants extract from it — not because it will win SERP real estate.
 * The questions and answers must be the ones visibly rendered on the page.
 */
export function generateFAQSchema(
  faqs: readonly FaqEntry[],
  options?: { locale?: Locale; pageUrl?: string }
): JsonLdNode {
  return {
    '@type': 'FAQPage',
    ...(options?.pageUrl ? { '@id': faqIdFor(options.pageUrl) } : {}),
    ...(options?.locale ? { inLanguage: langTag(options.locale) } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

/* ══════════════════════════════════════════════════════════════════════
   SERVICE NODES
   ══════════════════════════════════════════════════════════════════════ */

/**
 * The four services, from real data in `data/services.ts`.
 *
 * One locale-independent `@id` per service, derived from its ROUTES key, so the
 * Spanish and English pages describe the same entity. Only emitted in graphs
 * where the services are actually listed (home, services hub).
 */
export function generateServiceSchemas(locale: Locale): JsonLdNode[] {
  return getServices(locale).flatMap((service) => {
    if (!isServiceRouteKey(service.route)) return []
    const route = service.route
    const url = routeUrl(route, locale)
    return [
      {
        '@type': 'Service',
        '@id': serviceEntityId(route),
        name: service.title,
        description: service.description,
        serviceType: service.title,
        url,
        provider: { '@id': ID.business },
        areaServed: areaServed(locale),
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: url,
          availableLanguage: AVAILABLE_LANGUAGES,
        },
      } satisfies JsonLdNode,
    ]
  })
}

/** The Service node for one money page. Same canonical @id as the hub listing. */
export function generateSingleServiceSchema(
  locale: Locale,
  service: ServiceDescriptor
): JsonLdNode {
  const resolved = resolveService(service, locale)
  return {
    '@type': 'Service',
    '@id': resolved.entityId,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    url: resolved.url,
    provider: { '@id': ID.business },
    areaServed: areaServed(locale),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: resolved.url,
      availableLanguage: AVAILABLE_LANGUAGES,
    },
    mainEntityOfPage: { '@id': pageIdFor(resolved.url) },
  }
}

export function generateRealCaseSchemas(locale: Locale): JsonLdNode[] {
  return REAL_CASES.map((item) => {
    const name = locale === 'en' ? item.name.en : item.name.es
    const node: JsonLdNode = {
      '@type': 'CreativeWork',
      name,
      description: locale === 'en' ? item.summary.en : item.summary.es,
      creator: { '@id': ID.person },
      provider: { '@id': ID.business },
    }
    if (item.href) {
      node.url = item.href
    }
    return node
  })
}

/* ══════════════════════════════════════════════════════════════════════
   GRAPH GENERATORS — one <script type="application/ld+json"> each
   ══════════════════════════════════════════════════════════════════════ */

const graph = (nodes: JsonLdNode[]): SchemaGraph => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
})

/**
 * Layout level, emitted in `<head>` on every page: the three entities every
 * other graph is allowed to reference by @id.
 */
export function generateLayoutGraph(locale: Locale): SchemaGraph {
  return graph([
    generatePersonSchema(locale),
    generatePersonImageSchema(locale),
    generateLogoSchema(),
    generateProfessionalServiceSchema(locale),
    ...DIRECTORS.map((person) => generateDirectorSchema(person.slug)),
    generateWebSiteSchema(locale),
  ])
}

/**
 * Home page: WebPage + the four Services + FAQ.
 *
 * `faqs` must be supplied by the caller. It used to be derived from
 * `getServices().flatMap(s => s.faq)`, which emitted all twelve service FAQs
 * here as well as on the four service pages — the same answers marked up twice
 * under two URLs. Home passes the engagement-level set from `data/faq.ts`
 * instead, so each question is answered by exactly one page.
 */
export function generateHomeGraph(
  locale: Locale,
  faqs: readonly FaqEntry[] = [],
  dates?: PageDates
): SchemaGraph {
  const pageUrl = routeUrl('home', locale)

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      name:
        locale === 'en'
          ? 'Carlos Anaya Ruiz — software consultancy'
          : 'Carlos Anaya Ruiz — consultora de software',
      description:
        locale === 'en'
          ? 'Carlos Anaya Ruiz, founder of the software and AI consultancy in Mexico City. Over 25,000 followers. Free first version in 5 business days.'
          : 'Carlos Anaya Ruiz, fundador de la consultora de software e IA en Ciudad de México. Más de 25,000 seguidores. Primera versión sin costo.',
      mainEntityId: ID.person,
      showsPrimaryImage: true,
      ...dates,
    }),
    ...generateServiceSchemas(locale),
    ...(faqs.length > 0
      ? [generateFAQSchema(faqs, { locale, pageUrl })]
      : []),
  ])
}

/**
 * /servicios hub: CollectionPage + ItemList of the four services + breadcrumbs.
 * The Service nodes are included here too, so the ItemList's @id references
 * resolve inside this graph instead of dangling.
 */
export function generateServicesHubGraph(
  locale: Locale,
  dates?: PageDates
): SchemaGraph {
  const pageUrl = routeUrl('services', locale)
  const services = generateServiceSchemas(locale)

  const itemList: JsonLdNode = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#servicelist`,
    name: locale === 'en' ? 'Services' : 'Servicios',
    numberOfItems: services.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: String(service.name ?? ''),
      url: String(service.url ?? ''),
      item: { '@id': String(service['@id'] ?? '') },
    })),
  }

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'CollectionPage',
      name:
        locale === 'en'
          ? 'Services — portals, dashboards and automations'
          : 'Servicios — portales, tableros y automatizaciones',
      description:
        locale === 'en'
          ? 'For businesses in any country: client portals, dashboards, and automations. The first version is free.'
          : 'Para empresas de cualquier país: portales de clientes, tableros y automatizaciones. La primera versión, sin costo.',
      mainEntityId: `${pageUrl}#servicelist`,
      hasBreadcrumb: true,
      ...dates,
    }),
    itemList,
    ...services,
    generateBreadcrumbSchema(
      [
        homeCrumb(locale),
        { name: locale === 'en' ? 'Services' : 'Servicios', route: 'services' },
      ],
      locale,
      pageUrl
    ),
  ])
}

/** One service money page: WebPage + Service + breadcrumbs + FAQ. */
export function generateServicePageGraph(
  locale: Locale,
  service: ServiceDescriptor,
  breadcrumbs: readonly BreadcrumbItem[],
  faqs: readonly FaqEntry[] = [],
  dates?: PageDates
): SchemaGraph {
  const resolved = resolveService(service, locale)

  return graph([
    buildPageNode({
      locale,
      pageUrl: resolved.url,
      type: 'ItemPage',
      name: service.title,
      description: service.description,
      mainEntityId: resolved.entityId,
      hasBreadcrumb: breadcrumbs.length > 0,
      ...dates,
    }),
    generateSingleServiceSchema(locale, service),
    ...(breadcrumbs.length > 0
      ? [generateBreadcrumbSchema(breadcrumbs, locale, resolved.url)]
      : []),
    ...(faqs.length > 0
      ? [generateFAQSchema(faqs, { locale, pageUrl: resolved.url })]
      : []),
  ])
}

/**
 * About page: `ProfilePage` with `mainEntity` → #person.
 *
 * ProfilePage is the schema.org type for the canonical "about this person"
 * page, and it is what tells Google which URL to treat as the profile for the
 * entity behind the whole site.
 */
export function generateProfilePageGraph(
  locale: Locale,
  faqs: readonly FaqEntry[] = [],
  dates?: PageDates
): SchemaGraph {
  const pageUrl = routeUrl('sobreMi', locale)

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'ProfilePage',
      /* «Líder Técnico» / «Tech Lead» NO estaba en ningún archivo de datos: los
         cargos registrados son Software Development Engineer II,
         Project Manager, Full Stack Developer y Director de Tecnologías. Era una
         afirmación de seniority servida en datos estructurados sin un archivo
         detrás — el inflado que la propia página promete no hacer.

         El PMP sí se conserva: el dueño confirmó tenerlo. Lo que falta es la
         IMAGEN del certificado y, sobre todo, el FOLIO y la FECHA DE EMISIÓN —
         con esos dos, `hasCredential` puede llevar `identifier`, `validFrom` y
         `expires`, y la fila enlazar al registro público del PMI. Mientras no
         estén, la afirmación es correcta pero no comprobable en la página que se
         titula «para que no tengas que creerme». Ver `docs/CREDENCIALES.md`.

         ⚠ Y NO confundir con el curso de Udemy «PMP Certification Exam Prep
         Course, 35 PDU Contact Hours»: esas horas son el requisito para
         presentar el examen, no la credencial. Son dos cosas distintas y el
         sitio no debe mezclarlas. */
      name:
        locale === 'en'
          ? 'Carlos Anaya Ruiz — founder of the software consultancy'
          : 'Carlos Anaya Ruiz — fundador de la consultora de software',
      description:
        locale === 'en'
          ? 'Carlos Anaya Ruiz, founder of the software, automation, and AI consultancy in Mexico City since May 2024. 40 projects, 25 companies, USD 150K, and more than 25,000 followers across social media.'
          : 'Carlos Anaya Ruiz, fundador de la consultora de software, automatización e IA en Ciudad de México desde mayo de 2024. 40 proyectos, 25 empresas, USD 150K y más de 25,000 seguidores en redes sociales.',
      mainEntityId: ID.person,
      showsPrimaryImage: true,
      hasBreadcrumb: true,
      ...dates,
    }),
    generateBreadcrumbSchema(
      [
        homeCrumb(locale),
        {
          name: locale === 'en' ? 'Founder' : 'Fundador',
          route: 'sobreMi',
        },
      ],
      locale,
      pageUrl
    ),
    ...(faqs.length > 0 ? [generateFAQSchema(faqs, { locale, pageUrl })] : []),
  ])
}

/**
 * @deprecated Use `generateProfilePageGraph`. The about page is a ProfilePage,
 * not a generic AboutPage; this alias exists only to keep the current page
 * compiling during the migration.
 */
export function generateAboutPageGraph(
  locale: Locale,
  faqs?: readonly FaqEntry[],
  dates?: PageDates
): SchemaGraph {
  return generateProfilePageGraph(locale, faqs ?? [], dates)
}

/** Contact page: ContactPage → #business + breadcrumbs + FAQ. */
export function generateContactPageGraph(
  locale: Locale,
  faqs?: readonly FaqEntry[],
  dates?: PageDates
): SchemaGraph {
  const pageUrl = routeUrl('contacto', locale)
  const entries = faqs ?? []

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'ContactPage',
      name:
        locale === 'en'
          ? 'Contact Carlos Anaya Ruiz — portals and automation'
          : 'Contactar a Carlos Anaya Ruiz — portales y automatización',
      description:
        locale === 'en'
          ? 'Contact Carlos Anaya Ruiz about a portal, a dashboard, or an automation for a business in any country. Form, email, or a 15-minute booking.'
          : 'Contacta a Carlos Anaya Ruiz por un portal, un tablero o una automatización para una empresa de cualquier país. Formulario, correo o agenda de 15 minutos.',
      mainEntityId: ID.business,
      hasBreadcrumb: true,
      ...dates,
    }),
    generateBreadcrumbSchema(
      [
        homeCrumb(locale),
        {
          name: locale === 'en' ? 'Contact' : 'Contacto',
          route: 'contacto',
        },
      ],
      locale,
      pageUrl
    ),
    ...(entries.length > 0
      ? [generateFAQSchema(entries, { locale, pageUrl })]
      : []),
  ])
}

const BOOK_ID = `${BASE_URL}/#book-${BOOK.id}`

/**
 * El autor del libro es la MISMA entidad Person del layout. Se repite nombre y
 * URL junto al @id para que Person → author → Book se lea también en los
 * validadores que no resuelven referencias entre bloques.
 */
const bookAuthor = (locale: Locale) => ({
  '@type': 'Person' as const,
  '@id': ID.person,
  name: NAP.name,
  url: routeUrl('sobreMi', locale),
  sameAs: SAME_AS,
})

const bookPageUrl = (locale: Locale): string =>
  `${routeUrl('libros', locale)}/${bookSlug(locale)}`

/** Hub de libros: CollectionPage + ItemList (solo libros con ficha) + migas. */
export function generateBooksPageGraph(
  locale: Locale,
  dates?: PageDates
): SchemaGraph {
  const pageUrl = routeUrl('libros', locale)
  const en = locale === 'en'

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'CollectionPage',
      name: en ? 'Books by Carlos Anaya Ruiz' : 'Libros de Carlos Anaya Ruiz',
      description: en
        ? 'Books on Python, automation and applied AI by Carlos Anaya Ruiz.'
        : 'Libros de Carlos Anaya Ruiz sobre Python, automatización e IA aplicada.',
      mainEntityId: `${pageUrl}#booklist`,
      hasBreadcrumb: true,
      ...dates,
    }),
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#booklist`,
      numberOfItems: 1,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: BOOK.title[locale],
          url: bookPageUrl(locale),
          item: {
            '@type': 'Book',
            '@id': BOOK_ID,
            name: BOOK.title.es,
            alternateName: BOOK.title.en,
            url: bookPageUrl(locale),
            image: `${BASE_URL}${BOOK.covers.es.ebook}`,
            inLanguage: 'es',
            datePublished: RELEASE_DATE,
            author: bookAuthor(locale),
          },
        },
      ],
    },
    generateBreadcrumbSchema(
      [homeCrumb(locale), { name: en ? 'Books' : 'Libros', route: 'libros' }],
      locale,
      pageUrl
    ),
  ])
}

/**
 * Ficha del libro. El `Book` es la edición en español (la que tiene fecha),
 * con el mismo @id en las dos páginas. `offers` no se emite: sin URL de tienda
 * no hay nada que ofrecer, y `sameAs` aparece solo al rellenar BOOK_STORE.
 */
export function generateBookDetailGraph(
  locale: Locale,
  faqs: readonly FaqEntry[]
): SchemaGraph {
  const pageUrl = bookPageUrl(locale)
  const en = locale === 'en'
  const sameAs = storeUrls()
  const edition = (format: BookFormatId): string[] =>
    storeLinks(format).map((link) => link.url)
  const example = (
    format: BookFormatId,
    node: Record<string, unknown> & { '@type': string | string[] }
  ) => ({
    ...node,
    '@id': `${BOOK_ID}-${format}`,
    name: BOOK.title.es,
    inLanguage: 'es',
    author: { '@id': ID.person },
    datePublished: RELEASE_DATE,
    ...(edition(format).length ? { sameAs: edition(format) } : {}),
  })

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'ItemPage',
      name: BOOK.title[locale],
      description: BOOK.subtitle[locale],
      mainEntityId: BOOK_ID,
      hasBreadcrumb: true,
      datePublished: '2026-12-29',
    }),
    {
      '@type': 'Book',
      '@id': BOOK_ID,
      name: BOOK.title.es,
      alternateName: BOOK.title.en,
      description: BOOK.subtitle[locale],
      url: pageUrl,
      image: `${BASE_URL}${BOOK.covers.es.ebook}`,
      author: bookAuthor(locale),
      subjectOf: { '@id': `${BOOK_ID}-code` },
      inLanguage: 'es',
      datePublished: RELEASE_DATE,
      ...(sameAs.length ? { sameAs } : {}),
      workExample: [
        example('ebook', {
          '@type': 'Book',
          bookFormat: 'https://schema.org/EBook',
        }),
        example('paperback', {
          '@type': 'Book',
          bookFormat: 'https://schema.org/Paperback',
          isbn: BOOK.isbnPaperback.replace(/-/g, ''),
          numberOfPages: BOOK.pages,
        }),
        example('audiobook', {
          '@type': 'Audiobook',
          bookFormat: 'https://schema.org/AudiobookFormat',
          image: `${BASE_URL}${BOOK.covers.es.audiobook}`,
          audio: {
            '@type': 'AudioObject',
            name: en ? 'Official audiobook sample' : 'Muestra oficial del audiolibro',
            contentUrl: `${BASE_URL}${AUDIO_SAMPLE.src}`,
            encodingFormat: 'audio/mpeg',
            duration: `PT${AUDIO_SAMPLE.seconds}S`,
            inLanguage: 'es',
          },
        }),
      ],
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${BOOK_ID}-code`,
      name: en ? 'Code from the book' : 'Código del libro',
      codeRepository: BOOK_REPO,
      url: BOOK_REPO,
      programmingLanguage: 'Python',
      license: 'https://opensource.org/license/mit',
      author: { '@id': ID.person },
      about: { '@id': BOOK_ID },
    },
    generateFAQSchema(faqs, { locale, pageUrl }),
    generateBreadcrumbSchema(
      [
        homeCrumb(locale),
        { name: en ? 'Books' : 'Libros', route: 'libros' },
        { name: BOOK.title[locale], url: `${ROUTES.libros[locale]}/${bookSlug(locale)}` },
      ],
      locale,
      pageUrl
    ),
  ])
}

/**
 * Hub de cursos. El curso está en preparación: sin instancias, fechas,
 * precios, plataformas ni reseñas.
 */
export function generateCoursesPageGraph(locale: Locale): SchemaGraph {
  const pageUrl = routeUrl('cursos', locale)
  const en = locale === 'en'
  const course = getTeachingCourse(locale)
  const courseId = `${BASE_URL}/#course-python-automation`

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      type: 'CollectionPage',
      name: en ? 'Courses by Carlos Anaya Ruiz' : 'Cursos de Carlos Anaya Ruiz',
      description: course.description,
      mainEntityId: courseId,
      hasBreadcrumb: true,
      datePublished: '2026-12-29',
    }),
    {
      '@type': 'Course',
      '@id': courseId,
      name: course.name,
      description: course.description,
      url: pageUrl,
      creator: { '@id': ID.person },
      provider: { '@id': ID.business },
      syllabusSections: getCourseModules(locale).map((module) => ({
        '@type': 'Syllabus',
        name: module.title,
        description: module.summary,
      })),
    },
    generateBreadcrumbSchema(
      [homeCrumb(locale), { name: en ? 'Courses' : 'Cursos', route: 'cursos' }],
      locale,
      pageUrl
    ),
  ])
}

/**
 * Privacy / terms pages: WebPage + breadcrumbs, nothing more.
 *
 * `name` and `description` are overridable so they can be kept identical to
 * the headings the page actually renders.
 */
export function generateLegalPageGraph(
  locale: Locale,
  kind: LegalPageKind,
  options?: PageDates & { name?: string; description?: string }
): SchemaGraph {
  const route: RouteKey = kind === 'privacy' ? 'privacidad' : 'terminos'
  const pageUrl = routeUrl(route, locale)

  const defaultName =
    kind === 'privacy'
      ? locale === 'en'
        ? 'Privacy Policy'
        : 'Aviso de Privacidad'
      : locale === 'en'
        ? 'Terms and Conditions'
        : 'Términos y Condiciones'

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      name: options?.name ?? defaultName,
      ...(options?.description ? { description: options.description } : {}),
      hasBreadcrumb: true,
      datePublished: options?.datePublished,
      dateModified: options?.dateModified,
    }),
    generateBreadcrumbSchema(
      [homeCrumb(locale), { name: options?.name ?? defaultName, route }],
      locale,
      pageUrl
    ),
  ])
}

/**
 * La revisión gratis de la ficha de Google: WebPage + Service con su Offer +
 * breadcrumbs + FAQ.
 *
 * El Offer lleva `price: '0'` en MXN porque ES gratis y eso es lo que se
 * ofrece, y `validThrough` con la misma fecha que dice la página: un precio
 * sin vigencia en el grafo seguiría ofreciendo la revisión después de que
 * la página dejó de recibir solicitudes.
 *
 * `areaServed` es el compartido: la página dice «negocios con local o zona
 * de servicio, en cualquier país», y el grafo no puede ofrecer menos.
 */
export function generateRevisionFichaGraph(
  locale: Locale,
  faqs: readonly FaqEntry[],
  options: { name: string; description: string; validThrough: string } & PageDates
): SchemaGraph {
  const pageUrl = routeUrl('revisionFicha', locale)
  const serviceId = `${BASE_URL}/#service-revision-ficha-google`

  return graph([
    buildPageNode({
      locale,
      pageUrl,
      name: options.name,
      description: options.description,
      mainEntityId: serviceId,
      hasBreadcrumb: true,
      datePublished: options.datePublished,
      dateModified: options.dateModified,
    }),
    {
      '@type': 'Service',
      '@id': serviceId,
      name: options.name,
      description: options.description,
      serviceType:
        locale === 'en'
          ? 'Google Business Profile review'
          : 'Revisión de ficha de Google Business Profile',
      url: pageUrl,
      provider: { '@id': ID.business },
      areaServed: areaServed(locale),
      availableLanguage: AVAILABLE_LANGUAGES,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'MXN',
        validThrough: options.validThrough,
        url: pageUrl,
        seller: { '@id': ID.business },
      },
      mainEntityOfPage: { '@id': pageIdFor(pageUrl) },
    },
    generateBreadcrumbSchema(
      [
        homeCrumb(locale),
        {
          name:
            locale === 'en'
              ? 'Google Business Profile review'
              : 'Revisión de ficha de Google',
          route: 'revisionFicha',
        },
      ],
      locale,
      pageUrl
    ),
    ...(faqs.length > 0 ? [generateFAQSchema(faqs, { locale, pageUrl })] : []),
  ])
}
