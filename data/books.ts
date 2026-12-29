import type { IsoDate, Locale } from './types'

/**
 * ════════════════════════════════════════════════════════════════
 * LIBROS
 *
 * ── PARA ABRIR LA VENTA: SOLO SE TOCA `BOOK_STORE` ──
 * Pega las URLs reales y cambia `status` a 'available'. Las páginas, los
 * botones y el `sameAs` del JSON-LD salen de ahí. Mientras una URL esté vacía
 * no se pinta ningún enlace (ni `#`), y mientras no haya ninguna el sitio
 * anuncia el lanzamiento y ofrece el aviso por correo.
 * ════════════════════════════════════════════════════════════════
 */

export type BookStatus = 'preorder' | 'available' | 'in-progress'

export interface BookStoreConfig {
  asin: string
  amazonMxUrl: string
  amazonUsUrl: string
  googlePlayUrl: string
  spotifyUrl: string
  status: BookStatus
}

export const BOOK_STORE: BookStoreConfig = {
  asin: '',
  amazonMxUrl: '',
  amazonUsUrl: '',
  googlePlayUrl: '',
  spotifyUrl: '',
  status: 'preorder',
}

export type BookFormatId = 'ebook' | 'paperback' | 'audiobook'

export interface StoreLink {
  label: string
  url: string
}

/** Tiendas con URL real para un formato. Vacío = todavía no hay dónde comprar. */
export function storeLinks(
  format: BookFormatId,
  store: BookStoreConfig = BOOK_STORE
): StoreLink[] {
  if (store.status !== 'available') return []
  const all: StoreLink[] =
    format === 'audiobook'
      ? [
          { label: 'Spotify', url: store.spotifyUrl },
          { label: 'Google Play Books', url: store.googlePlayUrl },
        ]
      : [
          { label: 'Amazon México', url: store.amazonMxUrl },
          { label: 'Amazon.com', url: store.amazonUsUrl },
          ...(format === 'ebook'
            ? [{ label: 'Google Play Books', url: store.googlePlayUrl }]
            : []),
        ]
  return all.filter((link) => link.url.trim() !== '')
}

/** Todas las URLs de tienda rellenas, para `sameAs`. */
export function storeUrls(store: BookStoreConfig = BOOK_STORE): string[] {
  return [
    store.amazonMxUrl,
    store.amazonUsUrl,
    store.googlePlayUrl,
    store.spotifyUrl,
  ].filter((url) => url.trim() !== '')
}

/* ── LIBRO #1 ─────────────────────────────────────────────────── */

export const RELEASE_DATE: IsoDate = '2027-01-01'
/** 10:00 en Ciudad de México (UTC−6). */
export const RELEASE_AT = '2027-01-01T10:00:00-06:00'

export const BOOK = {
  id: 'automatiza-tu-empresa',
  slug: { es: 'automatiza-tu-empresa', en: 'automate-your-business' },
  title: {
    es: 'Automatiza tu empresa con Python e inteligencia artificial',
    en: 'Automate Your Business with Python and Artificial Intelligence',
  },
  /** El titular se parte como la portada: la última frase va en la itálica. */
  titleParts: {
    es: ['Automatiza tu empresa con Python e', 'inteligencia artificial'],
    en: ['Automate Your Business with Python and', 'Artificial Intelligence'],
  },
  subtitle: {
    es: 'Ingeniería práctica para construir sistemas autónomos, conectar procesos y reducir costos operativos.',
    en: 'Practical engineering to build autonomous systems, connect processes and reduce operating costs.',
  },
  isbnPaperback: '979-8-1584-2420-5',
  pages: 341,
  covers: {
    es: {
      ebook: '/images/books/automatiza-tu-empresa-ebook-es.jpg',
      audiobook: '/images/books/automatiza-tu-empresa-audiolibro-es.jpg',
    },
    en: {
      ebook: '/images/books/automate-your-business-ebook-en.jpg',
      audiobook: '/images/books/automate-your-business-audiobook-en.jpg',
    },
  },
} as const

export interface BookFormat {
  id: BookFormatId
  name: string
  /** Precio en MXN. Sin dato = no se imprime ninguna cifra. */
  price?: number
  note: string
}

export function getFormats(locale: Locale): BookFormat[] {
  const en = locale === 'en'
  return [
    {
      id: 'ebook',
      name: 'eBook',
      price: 199,
      note: en
        ? 'Digital edition in Spanish.'
        : 'Edición digital para leer en cualquier pantalla.',
    },
    {
      id: 'paperback',
      name: en ? 'Paperback' : 'Tapa blanda',
      price: 299,
      note: en
        ? 'Spanish print edition. The printed edition for bookstores in Mexico is MXN $399.'
        : 'Edición impresa. La edición impresa para librerías en México cuesta $399 MXN.',
    },
    {
      id: 'audiobook',
      name: en ? 'Audiobook' : 'Audiolibro',
      note: en
        ? 'In Spanish, from January 1 on Spotify and Google Play Books. Kobo later.'
        : 'Desde el 1 de enero en Spotify y Google Play Books. Kobo, después.',
    },
  ]
}

export interface Chapter {
  /** Número de capítulo o letra de apéndice. */
  mark: string
  title: string
}

export interface BookPart {
  id: string
  label: string
  title: string
  chapters: Chapter[]
}

type Row = readonly [string, string, string] // marca, es, en

const PARTS: readonly {
  id: string
  label: [string, string]
  title: [string, string]
  rows: readonly Row[]
}[] = [
  {
    id: 'parte-1',
    label: ['Parte I', 'Part I'],
    title: ['Criterio y fundamentos', 'Judgment and foundations'],
    rows: [
      ['1', 'La trampa del «ponle IA a todo» y por qué Python sigue mandando', 'The “put AI on everything” trap, and why Python still rules'],
      ['2', 'Radiografía de un proceso roto: cómo elegir qué automatizar primero', 'X-ray of a broken process: choosing what to automate first'],
      ['3', 'Tu entorno de trabajo en Python sin dolor de cabeza', 'A Python working environment without the headaches'],
    ],
  },
  {
    id: 'parte-2',
    label: ['Parte II', 'Part II'],
    title: ['Python determinista en acción', 'Deterministic Python at work'],
    rows: [
      ['4', 'Domina Excel, CSV y reportes financieros sin abrir una hoja de cálculo', 'Master Excel, CSV and financial reports without opening a spreadsheet'],
      ['5', 'Correo, PDFs y carpetas caóticas: ingesta y orden automático', 'Email, PDFs and chaotic folders: automatic intake and order'],
      ['6', 'APIs, webhooks y conectores: haz que tus herramientas se hablen', 'APIs, webhooks and connectors: make your tools talk to each other'],
      ['7', 'Bases de datos ligeras, colas y tareas programadas que no se caen', 'Lightweight databases, queues and scheduled jobs that stay up'],
    ],
  },
  {
    id: 'parte-3',
    label: ['Parte III', 'Part III'],
    title: ['IA aplicada con control', 'Applied AI, under control'],
    rows: [
      ['8', 'Modelos de lenguaje sin humo: salidas estructuradas, costos y latencia', 'Language models without the hype: structured outputs, cost and latency'],
      ['9', 'Extracción y clasificación de documentos reales: facturas, contratos y expedientes', 'Extracting and classifying real documents: invoices, contracts and case files'],
      ['10', 'Búsqueda inteligente y RAG sobre el conocimiento interno de tu empresa', 'Smart search and RAG over your company’s internal knowledge'],
      ['11', 'Agentes prácticos con frenos de mano: cuándo dar autonomía y cuándo pedir aprobación', 'Practical agents with a handbrake: when to grant autonomy and when to require approval'],
    ],
  },
  {
    id: 'parte-4',
    label: ['Parte IV', 'Part IV'],
    title: ['Producción y operación', 'Production and operations'],
    rows: [
      ['12', 'Validación, bitácoras y alertas: cómo dormir tranquilo cuando corren tus robots', 'Validation, logs and alerts: sleeping well while your robots run'],
      ['13', 'Seguridad, privacidad de datos y control de costos de APIs', 'Security, data privacy and API cost control'],
      ['14', 'Despliegue en la nube, mantenimiento y cómo escalar un equipo híbrido', 'Cloud deployment, maintenance and scaling a hybrid team'],
    ],
  },
  {
    id: 'apendices',
    label: ['Apéndices', 'Appendices'],
    title: ['Herramientas de consulta', 'Reference tools'],
    rows: [
      ['A', 'Checklist de auditoría de procesos antes de automatizar', 'Process audit checklist before automating'],
      ['B', 'Mapa de librerías Python recomendadas y cuándo usar cada una', 'Map of recommended Python libraries and when to use each'],
      ['C', 'Plantilla de cálculo de ROI operativo y estimación mensual de tokens y APIs', 'Template for operating ROI and monthly token and API estimates'],
    ],
  },
]

export function getParts(locale: Locale): BookPart[] {
  const i = locale === 'en' ? 1 : 0
  return PARTS.map((part) => ({
    id: part.id,
    label: part.label[i],
    title: part.title[i],
    chapters: part.rows.map((row) => ({ mark: row[0], title: row[i + 1] })),
  }))
}

export function getBookFaq(locale: Locale): { question: string; answer: string }[] {
  return locale === 'en'
    ? [
        {
          question: 'When is the book released?',
          answer: 'The Spanish edition launches on January 1, 2027 at 10:00 a.m. Mexico City time.',
        },
        {
          question: 'Is there an English edition?',
          answer: 'It is in preparation and has no release date yet. Leave your email and you will be told when there is one.',
        },
        {
          question: 'Which formats will there be and what do they cost?',
          answer: 'For the Spanish edition: eBook at MXN $199, paperback at MXN $299 (MXN $399 for the bookstore print edition in Mexico) and an audiobook on Spotify and Google Play Books, with Kobo later.',
        },
        {
          question: 'Where can I buy it?',
          answer: 'Store links will appear on this page as soon as they are live. Until then you can ask to be notified by email.',
        },
      ]
    : [
        {
          question: '¿Cuándo sale el libro?',
          answer: 'El lanzamiento es el 1 de enero de 2027 a las 10:00 de la mañana, hora de Ciudad de México.',
        },
        {
          question: '¿En qué formatos sale y cuánto cuesta?',
          answer: 'eBook a $199 MXN, tapa blanda a $299 MXN ($399 MXN la edición impresa para librerías en México) y audiolibro en Spotify y Google Play Books, con Kobo después.',
        },
        {
          question: '¿Dónde lo puedo comprar?',
          answer: 'Los enlaces de tienda aparecerán en esta página en cuanto estén activos. Mientras tanto puedes pedir que te avise por correo.',
        },
        {
          question: '¿Habrá edición en inglés?',
          answer: 'Está en preparación y todavía no tiene fecha.',
        },
      ]
}

/* ── PRÓXIMOS TÍTULOS ─────────────────────────────────────────── */

export function getUpcomingTitles(locale: Locale): { title: string; topic: string }[] {
  return locale === 'en'
    ? [{ title: 'Technical SEO with Next.js', topic: 'Indexing, performance and structured data' }]
    : [{ title: 'SEO Técnico con Next.js', topic: 'Indexación, rendimiento y datos estructurados' }]
}

export function bookSlug(locale: Locale): string {
  return BOOK.slug[locale]
}

export function isBookSlug(slug: string): boolean {
  return slug === BOOK.slug.es || slug === BOOK.slug.en
}
