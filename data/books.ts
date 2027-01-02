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
  /** ASIN del eBook Kindle. El enlace solo se pinta si `kindleMxUrl` no está vacío. */
  kindleAsin: string
  /**
   * Vacío mientras amazon.com.mx/dp/B0HYJDSLHW no resuelva.
   * No se publica un enlace a una ficha que todavía responde 404.
   */
  kindleMxUrl: string
  status: BookStatus
}

export const BOOK_STORE: BookStoreConfig = {
  asin: 'B0HYK3NG1K',
  amazonMxUrl: '',
  amazonUsUrl: 'https://www.amazon.com/dp/B0HYK3NG1K',
  googlePlayUrl: '',
  spotifyUrl: '',
  kindleAsin: 'B0HYJDSLHW',
  kindleMxUrl: '',
  status: 'available',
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
      : format === 'ebook'
        ? [
            { label: 'Kindle', url: store.kindleMxUrl },
            { label: 'Google Play Books', url: store.googlePlayUrl },
          ]
        : [
            { label: 'Amazon México', url: store.amazonMxUrl },
            { label: 'Amazon.com', url: store.amazonUsUrl },
          ]
  return all.filter((link) => link.url.trim() !== '')
}

/** Todas las URLs de tienda rellenas, para `sameAs`. */
export function storeUrls(store: BookStoreConfig = BOOK_STORE): string[] {
  return [
    store.amazonMxUrl,
    store.amazonUsUrl,
    store.kindleMxUrl,
    store.googlePlayUrl,
    store.spotifyUrl,
  ].filter((url) => url.trim() !== '')
}

/* ── LIBRO #1 ─────────────────────────────────────────────────── */

export const RELEASE_DATE: IsoDate = '2027-01-15'
/** 10:00 en Ciudad de México (UTC−6). */
export const RELEASE_AT = '2027-01-15T10:00:00-06:00'

/** La tapa blanda ya está en Amazon.com. El eBook Kindle espera a que su ficha resuelva. */
export function bookAvailability(en: boolean): string {
  if (BOOK_STORE.status === 'available' && storeUrls().length > 0) {
    return en ? 'Available now' : 'Ya disponible'
  }
  return en ? 'Pre-sale · available January 15' : 'Preventa · disponible el 15 de enero'
}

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
  /** Lo que cabe en el lomo. */
  spine: { es: 'Automatiza tu empresa', en: 'Automate Your Business' },
  subtitle: {
    es: 'Ingeniería práctica para construir sistemas autónomos, conectar procesos y reducir costos operativos.',
    en: 'Practical engineering to build autonomous systems, connect processes and reduce operating costs.',
  },
  isbnPaperback: '979-8-1584-2420-5',
  pages: 386,
  chapters: 14,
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

/** Código del libro. Una sola constante: página, JSON-LD y llms.txt leen de aquí. */
export const BOOK_REPO = 'https://github.com/canaya2002/automatiza-tu-empresa-python-ia'

/** Extracto oficial del audiolibro (edición en español). */
export const AUDIO_SAMPLE = {
  src: '/audio/automatiza-tu-empresa-muestra.mp3',
  seconds: 54,
  /** Volumen RMS real del archivo en 72 tramos, de 0 a 100. */
  peaks: [
    8, 91, 94, 68, 69, 79, 35, 75, 81, 77, 10, 92, 82, 77, 8, 97, 53, 86, 78, 51,
    50, 76, 30, 24, 100, 81, 41, 75, 66, 52, 42, 8, 75, 96, 91, 43, 83, 61, 77, 67,
    52, 8, 78, 100, 68, 78, 90, 65, 82, 70, 78, 51, 18, 73, 79, 89, 66, 61, 63, 77,
    83, 61, 54, 58, 82, 84, 68, 61, 56, 57, 14, 14,
  ],
} as const

export interface BookQuote {
  id: string
  /** Número de capítulo; sin él, `place` ya lo dice todo. */
  mark?: string
  place: string
  text: string
}

/** Citas TEXTUALES del manuscrito. En inglés, traducción fiel. No se editan. */
export function getQuotes(locale: Locale): BookQuote[] {
  return locale === 'en'
    ? [
        {
          id: 'prologo',
          place: 'Prologue',
          text: 'Artificial intelligence has to be used with awareness and judgment. In a company, nothing is ever delegated to it blindly: someone reviews what it proposes, decides what gets executed and answers for the result.',
        },
        {
          id: 'capitulo-1',
          mark: '1',
          place: 'Chapter 1',
          text: 'Two capable people, whom you hired to think, sell, negotiate or look after your customers, spend all of Monday acting as human glue between systems that do not talk to each other.',
        },
        {
          id: 'capitulo-7',
          mark: '7',
          place: 'Chapter 7',
          text: 'While you run a local test on your laptop, a dictionary in RAM or a JSON file saved to disk seems like enough. But as soon as your automation starts working every day for your company, reality catches up with you fast.',
        },
      ]
    : [
        {
          id: 'prologo',
          place: 'Prólogo',
          text: 'La inteligencia artificial hay que usarla con conciencia y criterio. En una empresa nunca se le delega nada a ciegas: alguien revisa lo que propone, decide qué se ejecuta y responde por el resultado.',
        },
        {
          id: 'capitulo-1',
          mark: '1',
          place: 'Capítulo 1',
          text: 'Dos personas capaces, que contrataste para pensar, vender, negociar o cuidar a tus clientes, pasan todo el lunes haciendo de pegamento humano entre sistemas que no se hablan.',
        },
        {
          id: 'capitulo-7',
          mark: '7',
          place: 'Capítulo 7',
          text: 'Mientras corres una prueba local en tu laptop, un diccionario en memoria RAM o un archivo JSON guardado en el disco parecen suficientes. Pero en cuanto tu automatización empieza a trabajar todos los días para tu empresa, la realidad te alcanza rápido.',
        },
      ]
}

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
        ? 'In Spanish, from January 15 on Spotify and Google Play Books. Kobo later.'
        : 'Desde el 15 de enero en Spotify y Google Play Books. Kobo, después.',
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
          answer: 'The Spanish paperback is available now on Amazon.com. The Kindle eBook link appears here once its store page resolves.',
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
          question: 'Where is the code from the book?',
          answer: 'In a public GitHub repository, organized by chapter and under the MIT license. The runnable scripts work locally with sample data and need no real credentials.',
        },
        {
          question: 'Where can I buy it?',
          answer: 'The paperback is on Amazon.com. Other store links appear on this page as soon as those listings resolve.',
        },
      ]
    : [
        {
          question: '¿Cuándo sale el libro?',
          answer: 'La tapa blanda en español ya está disponible en Amazon.com. El enlace del eBook Kindle aparece en esta página cuando su ficha resuelva.',
        },
        {
          question: '¿En qué formatos sale y cuánto cuesta?',
          answer: 'eBook a $199 MXN, tapa blanda a $299 MXN ($399 MXN la edición impresa para librerías en México) y audiolibro en Spotify y Google Play Books, con Kobo después.',
        },
        {
          question: '¿Dónde está el código del libro?',
          answer: 'En un repositorio público de GitHub, ordenado por capítulo y con licencia MIT. Los scripts ejecutables corren en tu equipo con datos de ejemplo, sin credenciales reales.',
        },
        {
          question: '¿Dónde lo puedo comprar?',
          answer: 'La tapa blanda está en Amazon.com. Los demás enlaces de tienda aparecen en esta página en cuanto esas fichas resuelvan.',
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
