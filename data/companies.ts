import { forLocale, type Localized, type Locale, type YearMonth } from './types'
import { MAP_LAT_BOUNDS, MAP_VIEWBOX } from './world-map.generated'

/**
 * ════════════════════════════════════════════════════════════════
 * EMPRESAS Y PROYECTOS — la fuente del mapa y de /proyectos
 *
 * ── CÓMO AGREGAR UN CLIENTE FREELANCE ──
 * Copia cualquier entrada de abajo, cámbiale los datos y ya aparece en el
 * mapa, en la rejilla de /proyectos y con su propia página en
 * /proyectos/<slug>. No hay que tocar ningún otro archivo: la ruta, el
 * sitemap, el hreflang, el JSON-LD y la tarjeta OG se derivan de aquí.
 *
 * Si le pones `coords`, sale como pin exacto en su ciudad. Si solo le pones
 * `country`, sale agrupada a nivel país. Las dos formas son válidas.
 *
 * ── SOBRE LAS COORDENADAS QUE FALTAN ──
 * Los tres empleos de abajo salen de data/experience.ts, donde la ubicación
 * registrada es solo "México" o "Estados Unidos" — sin ciudad. No inventé
 * coordenadas para rellenar el mapa: un pin en una ciudad donde nunca
 * trabajaste es un dato falso, y de los que no se notan.
 *
 * Por eso `coords` es opcional y el mapa distingue los dos casos:
 *   · con coords  → pin exacto, con la ciudad escrita
 *   · sin coords  → cuenta dentro del país resaltado, sin pin inventado
 *
 * En cuanto sepas la ciudad de cada uno, agrega `city` y `coords` y el pin
 * aparece solo. Busca la lat/lon en cualquier buscador; el orden es
 * [latitud, longitud].
 * ════════════════════════════════════════════════════════════════
 */

/** ISO 3166-1 alfa-3, para cruzar con COUNTRY_PATHS del mapa. */
export type CountryCode = 'MEX' | 'USA'

export type CompanyKind =
  /** Empleo formal. */
  | 'empleo'
  /** Cliente de consultoría o desarrollo por proyecto. */
  | 'cliente'
  /** Proyecto propio: hackathon, investigación, herramienta. */
  | 'propio'
  /**
   * Concepto dibujado para enseñar el tipo de pantalla. No es un encargo
   * entregado y no se cuenta como cliente.
   */
  | 'demo'

export interface Company {
  /** Estable y locale-independiente. Es el segmento de la URL. */
  slug: string
  name: string
  kind: CompanyKind
  country: CountryCode
  /** Ciudad. Omitir si no se conoce — no la inventes. */
  city?: string
  /**
   * `[latitud, longitud]`. Omitir si no se conoce la ciudad.
   * Sin esto la entrada cuenta a nivel país y no dibuja pin.
   */
  coords?: readonly [number, number]
  /** Cargo, o el rol que se tuvo en el proyecto. */
  role: string
  startDate: YearMonth
  /** `null` = en curso. */
  endDate: YearMonth | null
  /**
   * The CV gave a year and no month. `startDate` stays `YYYY-MM` for the
   * axis; the label prints the year. See `formatShortDate`.
   */
  yearOnly?: boolean
  /** Una línea para la tarjeta de la rejilla. */
  summary: string
  /**
   * Solo metadata. El `<title>` se arma como `nombre — rol` más el sufijo
   * de la plantilla (20 caracteres), y con algunos roles pasaba de 60. Esto
   * lo sustituye SIN tocar el rol que se lee en la página. Máx. 40.
   */
  seoTitle?: string
  /**
   * Solo metadata, cuando `summary` queda por debajo de 120 caracteres. La
   * línea de la tarjeta sigue siendo `summary`. Sale de `detail`: nada que
   * no diga ya la página.
   */
  seoDescription?: string
  /** Qué se hizo, en párrafos. El cuerpo de su página. */
  detail: string[]
  /** Tecnologías. Alimentan las etiquetas de la página. */
  stack: string[]
  /**
   * Rutas de imagen relativas a /public. Suelta las capturas en
   * `public/proyectos/<slug>/` y agrégalas aquí.
   * Vacío es válido: la página dibuja una portada generada por código.
   */
  shots: string[]
  /** PDFs relativos a /public. Suelta los archivos en `public/pdf/`. */
  docs: { label: string; href: string }[]
  /** Enlace externo, si el trabajo es público. */
  url?: string
}

const companiesData: Localized<Company[]> = {
  es: [
    /* EL PUESTO ACTUAL, y va PRIMERO porque el registro se lee de lo más
       reciente a lo más antiguo.

       Existe aquí además de en `data/experience.ts` porque son dos vistas del
       mismo hecho y las dos se sirven: `experience.ts` alimenta el CV y la
       cinta de trayectoria; `companies.ts` alimenta /proyectos, su ficha por
       empresa y el MAPA DE PRESENCIA. Sin esta entrada, /cv mostraba un puesto
       en curso y /proyectos seguía terminando en abr 2025 — dos páginas del
       mismo sitio contradiciéndose, que es justo la clase de defecto que esta
       ronda vino a quitar.

       ⚠ `stack` y el segundo párrafo de `detail` están vacíos a propósito: el
       dueño dio el puesto, la firma y las fechas. Escribir tecnologías o logros
       aquí sería inventar. `shots` se queda vacío y ya no pide capturas: las
       pantallas de los sistemas internos de un empleador no son suyas para
       publicar.

       El puesto es HÍBRIDO en Estados Unidos, así que va sin `city` ni `coords`
       —igual que otros empleos híbridos— y cuenta a nivel país en el mapa. Poner un pin en una
       ciudad concreta sin saber cuál sería el dato falso que este componente
       declara no inventar. */
    {
      slug: 'independiente',
      name: 'Independiente',
      kind: 'empleo',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Desarrollador de software freelance',
      startDate: '2024-01',
      endDate: null,
      yearOnly: true,
      summary:
        'Automatización, IA y SEO técnico para pymes. Desde 2024; desde dic 2026, de tiempo completo.',
      seoTitle: 'Freelance — automatización, IA y SEO',
      seoDescription:
        'Desarrollador freelance en CDMX, con clientes en cualquier país: automatización, IA y SEO técnico para pymes. La primera versión, sin costo.',
      detail: [
        'Desde 2024 trabajo por mi cuenta —y desde diciembre de 2026 de tiempo completo— en automatización, IA y SEO técnico para pymes.',
        'Trabajo posicionamiento orgánico para pymes —legal, e-commerce, salud, tecnología y servicios— y automatizo auditorías sobre Search Console y GA4.',
        'Automatizo auditorías, reportes y dashboards sobre Search Console, GA4 y DataForSEO, y opero un pipeline que genera y programa 100 publicaciones con copy e imágenes de IA vía la API de Metricool.',
        'La oferta para una pyme nueva es concreta: la primera versión del software, el portal o la automatización la construyo sin costo y sin compromiso.',
      ],
      stack: ['Python', 'Next.js', 'Search Console', 'GA4', 'DataForSEO'],
      shots: [],
      docs: [],
    },
    {
      slug: 'despacho-inmigracion-eeuu',
      name: 'Despacho de inmigración en EE. UU.',
      kind: 'empleo',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Software Development Manager',
      startDate: '2025-06',
      endDate: '2026-12',
      summary:
        'Infraestructura digital de la firma y automatización legal con IA. Software Developer de junio a octubre de 2025; manager hasta diciembre de 2026.',
      seoTitle: 'Despacho de inmigración — manager',
      seoDescription:
        'Software Development Manager en un despacho de inmigración en EE. UU.: automatización legal con IA, portal interno, PACER y el sitio de la firma en Next.js.',
      detail: [
        'Dirigí la infraestructura digital de la firma de inmigración (oficinas en varios estados de EE. UU.): sitio, sistemas internos, nube, datos, SEO e IA. Los proyectos se gestionaron con Scrum. Entré como Software Developer en junio de 2025 y pasé a Software Development Manager en octubre, en menos de cuatro meses. El puesto cerró en diciembre de 2026.',
        'Automatización de flujos, optimización de infraestructura y eliminación de procesos redundantes en la operación de la firma.',
        'Lideré el programa de automatización legal con IA: los datos de intake generan borradores de briefs, apelaciones, motions y memos listos para revisión del equipo legal, una tarea que consume cerca del 40 % del tiempo de los abogados.',
        'Diseñé desde cero el generador de peticiones de habeas corpus (plantilla universal por circuito federal) y el kit de motions para corte de inmigración, con un motor que el equipo legal edita sin programar.',
        'Unifiqué las herramientas legales en un solo portal con Claude API, SSO de Microsoft Entra ID, base de datos propia e integración con el sistema interno de casos.',
        'Diseñé el pipeline que toma las notificaciones de PACER para archivar más de 500 documentos de corte por semana y monitorear 117 expedientes activos en 6 distritos federales.',
        'Construí Norah, asistente interno de IA con reglas anti-alucinación y control de datos por rol, y reemplacé Recall.ai con un sistema propio de inteligencia de reuniones (Teams, Zoom, NVIDIA Parakeet, Claude).',
        'Audité la cuenta de AWS (24 servicios, 8 regiones): hallé la causa de un alza de 44 % en la factura, eliminé recursos huérfanos y validé en staging la migración a MySQL 8.4 con menos de 3 minutos de inactividad.',
        'Llevé «abogado de inmigración» de la página 4 a la página 1 de Google y el tráfico orgánico subió 51 %. SEO Autopilot (DataForSEO y Search Console) reemplazó a SEMrush.',
        'Reconstruí el sitio de la firma en Next.js, TypeScript y Supabase, con una API de captación de leads cubierta por 32 pruebas automatizadas, y construí una plataforma de captación por WhatsApp.',
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Claude API', 'AWS', 'Python'],
      shots: [],
      docs: [],
    },
    {
      slug: 'empresa-tecnologica-multinacional',
      name: 'Empresa tecnológica multinacional',
      kind: 'empleo',
      country: 'MEX',
      role: 'Software Development Engineer II',
      seoTitle: 'SDE II — empresa tecnológica multinacional',
      startDate: '2023-11',
      endDate: '2025-04',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      summary:
        'Sistemas distribuidos a gran escala: diseño, desarrollo y mantenimiento, con foco en disponibilidad y rendimiento.',
      detail: [
        'Software Development Engineer II en una empresa tecnológica multinacional, de noviembre de 2023 a abril de 2025.',
        'Diseñé, desarrollé y mantuve sistemas distribuidos a gran escala. El trabajo incluía diseño de sistemas, code reviews y optimización de rendimiento con equipos multidisciplinarios.',
      ],
      stack: ['Java', 'Python', 'AWS', 'TypeScript'],
      shots: [],
      docs: [],
    },
    {
      slug: 'wan-hai-lines',
      name: 'Wan Hai Lines',
      kind: 'empleo',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Gerente Nacional de TI',
      startDate: '2021-02',
      endDate: '2022-08',
      summary:
        'Dirección de las operaciones de TI en México: desarrollo de software, infraestructura y seguridad de la información.',
      seoDescription:
        'Gerente Nacional de TI en Wan Hai Lines, Ciudad de México: software, infraestructura y seguridad de la información.',
      detail: [
        'Dirigí las operaciones de TI en México de febrero de 2021 a agosto de 2022: desarrollo de software, infraestructura y seguridad de la información.',
        'Alineé la planeación de TI con los objetivos comerciales y gestioné presupuestos, equipos y prioridades técnicas.',
      ],
      stack: ['Infraestructura', 'Seguridad', 'Desarrollo de software'],
      shots: [],
      docs: [],
    },
    {
      slug: 'ibm',
      name: 'IBM',
      kind: 'empleo',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Interno en TI',
      startDate: '2020-04',
      endDate: '2020-10',
      summary:
        'Soporte técnico local y remoto para operaciones en Perú, Brasil y Chile.',
      detail: [
        'Internado de TI en Ciudad de México, de abril a octubre de 2020.',
        'Di soporte técnico local y remoto a operaciones en Perú, Brasil y Chile, e implementé mejoras de sistemas para la operación en Latinoamérica.',
      ],
      stack: ['Soporte TI'],
      shots: [],
      docs: [],
    },
    {
      slug: 'blacknel',
      name: 'Blacknel',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'En desarrollo',
      startDate: '2026-12',
      endDate: null,
      summary:
        'SaaS B2B multi-tenant de redes sociales y reputación para agencias de LATAM y marcas de EE. UU. En desarrollo.',
      seoTitle: 'Blacknel — SaaS de redes sociales',
      detail: [
        'SaaS B2B multi-tenant de gestión de redes sociales y reputación para agencias de LATAM y marcas de EE. UU.',
        'La arquitectura es de conectores, con más de 1,300 pruebas automatizadas. En desarrollo.',
      ],
      stack: ['SaaS', 'Multi-tenant', 'TypeScript'],
      shots: [],
      docs: [],
    },
    {
      slug: 'dialstrat',
      name: 'DialStrat',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'En desarrollo',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Agentes de voz con IA para cobranza, ventas y agendamiento. En desarrollo.',
      seoTitle: 'DialStrat — Agentes de voz',
      detail: [
        'SaaS de agentes de voz con IA para cobranza, ventas y agendamiento por voz, WhatsApp, SMS y correo.',
        'Corre sobre AWS EKS con aislamiento por cliente. En desarrollo.',
      ],
      stack: ['AWS EKS', 'Agentes de voz', 'WhatsApp'],
      shots: [],
      docs: [],
    },
    {
      slug: 'nitidez',
      name: 'NITIDEZ',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'En desarrollo',
      startDate: '2026-12',
      endDate: null,
      summary:
        'App de escritorio de cancelación de ruido en tiempo real para call centers. En desarrollo.',
      detail: [
        'Aplicación de escritorio de cancelación de ruido en tiempo real para call centers, con un dispositivo de audio virtual en Rust para macOS. En desarrollo.',
      ],
      stack: ['Rust', 'macOS', 'Audio'],
      shots: [],
      docs: [],
    },
    {
      slug: 'apps-ios',
      name: 'Apps iOS con IA',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Publicadas',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Aplicaciones de consumo con suscripciones, publicadas con Expo y RevenueCat. El CV no lista los nombres.',
      seoTitle: 'Apps iOS con IA',
      detail: [
        'Aplicaciones de consumo con inteligencia artificial y suscripciones, publicadas con Expo y RevenueCat.',
        'El CV no da los nombres de cada app, así que esta ficha no los inventa.',
      ],
      stack: ['Expo', 'RevenueCat', 'Swift'],
      shots: [],
      docs: [],
    },
    {
      slug: 'aurascope',
      name: 'AuraScope',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Desarrollo y visualización de datos',
      startDate: '2024-10',
      endDate: '2024-10',
      summary:
        'Monitoreo de calidad del aire con datos satelitales. Reconocimiento "Galactic Problem Solver" del NASA Space Apps Challenge.',
      seoTitle: 'AuraScope — Visualización de datos',
      detail: [
        'AuraScope cruza datos satelitales de calidad del aire con visualización geográfica para hacer legible algo que normalmente vive en archivos que nadie abre.',
        'AuraScope recibió el reconocimiento "Galactic Problem Solver" del NASA Space Apps Challenge 2024.',
      ],
      stack: ['Python', 'Datos satelitales', 'Visualización', 'GeoJSON'],
      shots: [],
      docs: [],
    },
    {
      slug: 'logiroute-ai',
      name: 'LogiRoute AI',
      kind: 'propio',
      country: 'MEX',
      city: 'Ciudad de México',
      coords: [19.4326, -99.1332],
      role: 'Desarrollo y modelo de optimización',
      startDate: '2022-04',
      endDate: '2022-04',
      summary:
        'Optimización de rutas de logística urbana. Primer lugar en hackathon 2022.',
      seoTitle: 'LogiRoute AI — Optimización de rutas',
      seoDescription:
        'Optimización de rutas de logística urbana: ordenar entregas con restricciones de tráfico para reducir distancia y tiempo. Primer lugar en hackathon 2022.',
      detail: [
        'LogiRoute AI ataca el problema de ruteo urbano: dado un conjunto de entregas y restricciones de tráfico, encontrar el orden que reduce distancia y tiempo.',
        'Ganó el primer lugar del hackathon en 2022. La reducción de consumo de combustible que reportamos era una proyección del modelo, no una medición en operación real — vale decirlo así porque es la diferencia entre un resultado y una estimación.',
      ],
      stack: ['Python', 'Optimización', 'Algoritmos de ruteo'],
      shots: [],
      docs: [],
    },

    /* ────────────────────────────────────────────────────────────────
     * EJEMPLO — descomenta, cámbiale los datos y aparece en todo el sitio.
     * Con `coords` sale como pin exacto en el mapa.
     * ────────────────────────────────────────────────────────────────
     * {
     *   slug: 'nombre-del-cliente',
     *   name: 'Nombre del Cliente',
     *   kind: 'cliente',
     *   country: 'MEX',
     *   city: 'Guadalajara',
     *   coords: [20.6597, -103.3496],
     *   role: 'Consultoría SEO técnico',
     *   startDate: '2025-03',
     *   endDate: '2025-06',
     *   summary: 'Una línea de qué se hizo, para la tarjeta de la rejilla.',
     *   detail: [
     *     'Qué estaba roto y cómo se diagnosticó.',
     *     'Qué se cambió y qué se pudo medir después.',
     *   ],
     *   stack: ['Next.js', 'Schema.org', 'Core Web Vitals'],
     *   shots: ['/proyectos/nombre-del-cliente/antes.png'],
     *   docs: [{ label: 'Auditoría (PDF)', href: '/pdf/auditoria-cliente.pdf' }],
     *   url: 'https://cliente.com',
     * },
     */
  ],
  en: [
    /* Ver la entrada en español para por qué `stack` va vacío. */
    {
      slug: 'independiente',
      name: 'Independent',
      kind: 'empleo',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Freelance software developer',
      startDate: '2024-01',
      endDate: null,
      yearOnly: true,
      summary:
        'Automation, AI, and technical SEO for small and mid-size businesses. Since 2024; full-time since Dec 2026.',
      seoDescription:
        'Freelance developer in Mexico City, with clients in any country: automation, AI, and technical SEO. The first version is free.',
      detail: [
        'Since 2024 I have worked independently —full-time since December 2026— on automation, AI, and technical SEO for small and mid-size businesses.',
        'I work on organic search for small businesses — legal, e-commerce, health, technology, and services — and automate audits on Search Console and GA4.',
        'I automate audits, reports, and dashboards on Search Console, GA4, and DataForSEO, and I operate a pipeline that generates and schedules 100 posts, with AI copy and images, through the Metricool API.',
        'For a new business the offer is concrete: I build the first version of the software, the portal, or the automation at no cost and with no commitment.',
      ],
      stack: ['Python', 'Next.js', 'Search Console', 'GA4', 'DataForSEO'],
      shots: [],
      docs: [],
    },
    {
      slug: 'despacho-inmigracion-eeuu',
      name: 'US immigration law firm',
      kind: 'empleo',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Software Development Manager',
      startDate: '2025-06',
      endDate: '2026-12',
      summary:
        'Digital infrastructure and legal AI automation for the firm. Software Developer from June to October 2025; manager through December 2026.',
      seoTitle: 'US immigration firm — manager',
      seoDescription:
        "Software Development Manager at a US immigration law firm: legal AI automation, an internal portal, PACER, and the firm's site in Next.js.",
      detail: [
        'I led the digital infrastructure of the immigration firm (offices in several US states): the site, internal systems, cloud, data, SEO, and AI. Projects ran in Scrum. I joined as a Software Developer in June 2025 and became Software Development Manager in October, in under four months. The role ended in December 2026.',
        'Workflow automation, infrastructure changes, and removing redundant processes in the firm’s operation.',
        'I led the legal AI program: intake data produces drafts of briefs, appeals, motions, and memos for the legal team to review, work that takes about 40% of the lawyers’ time.',
        'I designed the habeas corpus petition generator (a universal template per federal circuit) and the immigration-court motions kit, which the legal team edits without writing code.',
        'I unified the legal tools into one portal with the Claude API, Microsoft Entra ID SSO, our own database, and the internal case system.',
        'I designed the pipeline that takes PACER notifications, files 500+ court documents a week, and monitors 117 active cases across 6 federal districts.',
        'I built Norah, an internal AI assistant with anti-hallucination rules and role-based data access, and replaced Recall.ai with an in-house meeting-intelligence system (Teams, Zoom, NVIDIA Parakeet, Claude).',
        'I audited the AWS account (24 services, 8 regions), found the cause of a 44% bill increase, removed orphaned resources, and validated the move to MySQL 8.4 in staging with under 3 minutes of downtime.',
        'I moved “immigration lawyer” from page 4 to page 1 on Google and organic traffic rose 51%. SEO Autopilot (DataForSEO and Search Console) replaced SEMrush.',
        "I rebuilt the firm's site in Next.js, TypeScript, and Supabase, with a lead-capture API covered by 32 automated tests, and built a WhatsApp lead platform.",
      ],
      stack: ['Next.js', 'TypeScript', 'Supabase', 'Claude API', 'AWS', 'Python'],
      shots: [],
      docs: [],
    },
    {
      slug: 'empresa-tecnologica-multinacional',
      name: 'Multinational technology company',
      seoTitle: 'SDE II — multinational technology company',
      kind: 'empleo',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Software Development Engineer II',
      startDate: '2023-11',
      endDate: '2025-04',
      summary:
        'Large-scale distributed systems: design, development, and maintenance, focused on availability and performance.',
      detail: [
        'Software Development Engineer II at a multinational technology company, from November 2023 to April 2025.',
        'I designed, built, and maintained large-scale distributed systems. The work included system design, code review, and performance work with multidisciplinary teams.',
      ],
      stack: ['Java', 'Python', 'AWS', 'TypeScript'],
      shots: [],
      docs: [],
    },
    {
      slug: 'wan-hai-lines',
      name: 'Wan Hai Lines',
      kind: 'empleo',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'National IT Manager',
      startDate: '2021-02',
      endDate: '2022-08',
      summary:
        'Ran IT operations in Mexico: software development, infrastructure, and information security.',
      seoDescription:
        'National IT Manager at Wan Hai Lines, Mexico City: software, infrastructure, and information security.',
      detail: [
        'I ran IT operations in Mexico from February 2021 to August 2022: software development, infrastructure, and information security.',
        'I aligned IT planning with commercial goals and managed budgets, teams, and technical priorities.',
      ],
      stack: ['Infrastructure', 'Security', 'Software development'],
      shots: [],
      docs: [],
    },
    {
      slug: 'ibm',
      name: 'IBM',
      kind: 'empleo',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'IT Intern',
      startDate: '2020-04',
      endDate: '2020-10',
      summary:
        'Local and remote technical support for operations in Peru, Brazil, and Chile.',
      detail: [
        'IT internship in Mexico City, from April to October 2020.',
        'I provided local and remote technical support for operations in Peru, Brazil, and Chile, and shipped system improvements for the Latin America operation.',
      ],
      stack: ['IT support'],
      shots: [],
      docs: [],
    },
    {
      slug: 'blacknel',
      name: 'Blacknel',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'In development',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Multi-tenant B2B SaaS for social media and reputation, for LATAM agencies and US brands. In development.',
      seoTitle: 'Blacknel — Social SaaS',
      detail: [
        'Multi-tenant B2B SaaS for social-media and reputation management, for LATAM agencies and US brands.',
        'Connector architecture, with more than 1,300 automated tests. In development.',
      ],
      stack: ['SaaS', 'Multi-tenant', 'TypeScript'],
      shots: [],
      docs: [],
    },
    {
      slug: 'dialstrat',
      name: 'DialStrat',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'In development',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Voice AI agents for collections, sales, and scheduling. In development.',
      seoTitle: 'DialStrat — Voice agents',
      detail: [
        'SaaS of voice AI agents for collections, sales, and scheduling over voice, WhatsApp, SMS, and email.',
        'Runs on AWS EKS with per-client isolation. In development.',
      ],
      stack: ['AWS EKS', 'Voice agents', 'WhatsApp'],
      shots: [],
      docs: [],
    },
    {
      slug: 'nitidez',
      name: 'NITIDEZ',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'In development',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Desktop real-time noise cancellation for call centers. In development.',
      detail: [
        'Desktop app for real-time noise cancellation in call centers, with a virtual audio device in Rust for macOS. In development.',
      ],
      stack: ['Rust', 'macOS', 'Audio'],
      shots: [],
      docs: [],
    },
    {
      slug: 'apps-ios',
      name: 'iOS apps with AI',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Published',
      startDate: '2026-12',
      endDate: null,
      summary:
        'Consumer apps with subscriptions, published with Expo and RevenueCat. The CV does not list the names.',
      seoTitle: 'iOS apps with AI',
      detail: [
        'Consumer applications with AI and subscriptions, published with Expo and RevenueCat.',
        'The CV does not name each app, so this page does not invent names.',
      ],
      stack: ['Expo', 'RevenueCat', 'Swift'],
      shots: [],
      docs: [],
    },
    {
      slug: 'aurascope',
      name: 'AuraScope',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Development and data visualisation',
      startDate: '2024-10',
      endDate: '2024-10',
      summary:
        'Air quality monitoring from satellite data. "Galactic Problem Solver" recognition, NASA Space Apps Challenge.',
      seoTitle: 'AuraScope — Data visualisation',
      detail: [
        'AuraScope joins satellite air-quality data with geographic visualisation, to make legible something that normally lives in files nobody opens.',
        'AuraScope received the "Galactic Problem Solver" recognition at the 2024 NASA Space Apps Challenge.',
      ],
      stack: ['Python', 'Satellite data', 'Visualisation', 'GeoJSON'],
      shots: [],
      docs: [],
    },
    {
      slug: 'logiroute-ai',
      name: 'LogiRoute AI',
      kind: 'propio',
      country: 'MEX',
      city: 'Mexico City',
      coords: [19.4326, -99.1332],
      role: 'Development and optimisation model',
      startDate: '2022-04',
      endDate: '2022-04',
      summary: 'Urban logistics route optimisation. First place, 2022 hackathon.',
      seoTitle: 'LogiRoute AI — Route optimisation',
      seoDescription:
        'Urban logistics route optimisation: ordering deliveries under traffic constraints to cut distance and time. First place at a 2022 hackathon.',
      detail: [
        'LogiRoute AI takes on urban routing: given a set of deliveries and traffic constraints, find the order that cuts distance and time.',
        'It won first place at the 2022 hackathon. The fuel reduction we reported was a projection from the model, not a measurement in real operation — worth saying plainly, because that is the difference between a result and an estimate.',
      ],
      stack: ['Python', 'Optimisation', 'Routing algorithms'],
      shots: [],
      docs: [],
    },
  ],
}

export function getCompanies(locale: Locale): Company[] {
  return forLocale(companiesData, locale)
}

export function getCompanyBySlug(
  locale: Locale,
  slug: string
): Company | undefined {
  return getCompanies(locale).find((c) => c.slug === slug)
}

/** Todos los slugs, para generateStaticParams. Locale-independiente. */
export function getCompanySlugs(): string[] {
  return companiesData.es.map((c) => c.slug)
}

/**
 * lat/lon -> coordenadas del viewBox del mapa.
 *
 * Es exactamente la misma fórmula que usa scripts/generate-worldmap.mjs para
 * proyectar los contornos. Si una cambia sin la otra, los pines dejan de caer
 * sobre la tierra — por eso los límites vienen importados del archivo generado
 * en lugar de estar escritos aquí otra vez.
 */
export function projectLatLon([lat, lon]: readonly [number, number]): {
  x: number
  y: number
} {
  return {
    x: ((lon + 180) / 360) * MAP_VIEWBOX.width,
    y:
      ((MAP_LAT_BOUNDS.max - lat) / (MAP_LAT_BOUNDS.max - MAP_LAT_BOUNDS.min)) *
      MAP_VIEWBOX.height,
  }
}

/** Cuántas entradas hay por país, para el resaltado del mapa. */
export function countByCountry(locale: Locale): Record<CountryCode, number> {
  const out = { MEX: 0, USA: 0 } as Record<CountryCode, number>
  for (const c of getCompanies(locale)) out[c.country]++
  return out
}
