/**
 * Cinco casos con la etiqueta del propio portafolio.
 * Sin métricas inventadas. Las únicas cifras de esta lista son las cuatro
 * que Carlos aprobó para el despacho anonimizado.
 */

export type CaseStatus =
  | 'analisis'
  | 'producto-propio'
  | 'desarrollo'
  | 'diseno'
  | 'implementacion'

export type CaseCategory = 'fintech-ia' | 'saas-ops' | 'legaltech'

export interface RealCaseMetric {
  value: string
  label: { es: string; en: string }
}

export interface CaseModule {
  es: string
  en: string
}

export interface RealCase {
  id: string
  name: { es: string; en: string }
  href?: string
  status: CaseStatus
  statusLabel: { es: string; en: string }
  category: CaseCategory
  accent: string
  summary: { es: string; en: string }
  cardSummary: { es: string; en: string }
  challenge: { es: string; en: string }
  solution: { es: string; en: string }
  modules: readonly CaseModule[]
  stack: readonly string[]
  transparency?: { es: string; en: string }
  image?: {
    src: string
    width: number
    height: number
    alt: { es: string; en: string }
  }
  metrics?: readonly RealCaseMetric[]
}

export const CASE_CATEGORIES = [
  {
    key: 'all' as const,
    label: { es: 'Todos', en: 'All' },
  },
  {
    key: 'fintech-ia' as const,
    label: { es: 'Fintech & IA', en: 'Fintech & AI' },
  },
  {
    key: 'saas-ops' as const,
    label: { es: 'SaaS & Operaciones', en: 'SaaS & Operations' },
  },
  {
    key: 'legaltech' as const,
    label: { es: 'LegalTech', en: 'LegalTech' },
  },
] as const

export const REAL_CASES: readonly RealCase[] = [
  {
    id: 'mesivia',
    name: { es: 'Mesivia', en: 'Mesivia' },
    href: 'https://mesivia.com',
    status: 'analisis',
    statusLabel: {
      es: 'Análisis de producto y arquitectura',
      en: 'Product and architecture analysis',
    },
    category: 'saas-ops',
    accent: '#E8614D',
    summary: {
      es: 'Operación de restaurantes. El análisis cubre la carta digital, los códigos QR por mesa, el comandero, la pantalla de cocina, el inventario por receta y el panel de ventas. No es una implementación documentada y no publicamos métricas de impacto.',
      en: 'Restaurant operations. The analysis covers the digital menu, per-table QR codes, the order pad, the kitchen display, recipe-level inventory, and the sales panel. It is not a documented implementation, and no impact metrics are published.',
    },
    cardSummary: {
      es: 'Carta digital con QR por mesa, comandero conectado a pantalla de cocina (KDS) e inventario por receta.',
      en: 'Digital menu with per-table QR, order pad connected to kitchen display (KDS), and recipe-level inventory.',
    },
    challenge: {
      es: 'La carta en PDF obliga al mesero a copiar órdenes manualmente y el menú cambia en servicio.',
      en: 'The PDF menu forces the waiter to copy orders by hand and the menu changes mid-service.',
    },
    solution: {
      es: 'Carta digital desde celular con lectura IA, códigos QR por mesa, comandero conectado a pantalla de cocina KDS, inventario por receta, conciliación de ventas con CSV e impresión térmica 58/80 mm.',
      en: 'Mobile digital menu with AI reading, per-table QR codes, order pad connected to a kitchen KDS screen, recipe-level inventory, sales reconciliation via CSV, and 58/80 mm thermal printing.',
    },
    modules: [
      {
        es: 'Digitalización de cartas y QR',
        en: 'Menu digitization and QR',
      },
      {
        es: 'Comandero y cocina KDS',
        en: 'Order pad and kitchen KDS',
      },
      {
        es: 'Inventario por receta y panel de ventas',
        en: 'Recipe-level inventory and sales panel',
      },
      {
        es: 'Activación SEO por tipo de restaurante',
        en: 'SEO activation by restaurant type',
      },
    ],
    stack: ['Next.js', 'Supabase', 'Vercel', 'Stripe', 'Claude API'],
    transparency: {
      es: 'Análisis de producto y arquitectura; no es implementación documentada ni publica métricas de impacto.',
      en: 'Product and architecture analysis; not a documented implementation and no impact metrics are published.',
    },
    image: {
      src: '/visuals/cases/real-mesivia.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Inicio de Mesivia, software de operación para restaurantes',
        en: 'Mesivia home screen, restaurant operations software',
      },
    },
    metrics: [
      {
        value: 'QR + KDS',
        label: {
          es: 'QR por mesa y pantalla de cocina',
          en: 'Per-table QR and kitchen display',
        },
      },
      {
        value: 'mesivia.com',
        label: { es: 'En producción', en: 'In production' },
      },
    ],
  },
  {
    id: 'obsivia',
    name: { es: 'Obsivia', en: 'Obsivia' },
    href: 'https://obsivia.com',
    status: 'producto-propio',
    statusLabel: {
      es: 'Producto propio · análisis de producto y arquitectura',
      en: 'Own product · product and architecture analysis',
    },
    category: 'fintech-ia',
    accent: '#4F46E5',
    summary: {
      es: 'Plataforma financiera de Carlos Anaya Ruiz, no un cliente externo. El análisis cubre el sitio informativo, la calculadora, la tabla de amortización y las guías. No se publican métricas de impacto.',
      en: 'A financial platform owned by Carlos Anaya Ruiz, not an outside client. The analysis covers the informational site, the calculator, the amortization table, and the guides. No impact metrics are published.',
    },
    cardSummary: {
      es: 'Plataforma financiera propia con calculadora interactiva de préstamos, tabla de amortización y guías.',
      en: 'Own financial platform with interactive loan calculator, amortization table, and educational guides.',
    },
    challenge: {
      es: 'Evaluar un préstamo personal con transparencia real sobre monto, pagos y tabla de amortización.',
      en: 'Evaluate a personal loan with real transparency on amount, payments, and amortization table.',
    },
    solution: {
      es: 'Plataforma financiera propia enfocada en CDMX con sitio informativo, calculadora interactiva, tabla de amortización descargable y guías educativas SEO.',
      en: 'Own financial platform focused on Mexico City with an informational site, interactive calculator, downloadable amortization table, and SEO educational guides.',
    },
    modules: [
      {
        es: 'Sitio informativo y disponibilidad',
        en: 'Informational site and availability',
      },
      {
        es: 'Calculadora y tabla de amortización',
        en: 'Calculator and amortization table',
      },
      {
        es: 'Descarga y verificación de cálculos',
        en: 'Download and calculation verification',
      },
      {
        es: 'Guías educativas SEO',
        en: 'SEO educational guides',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    transparency: {
      es: 'Producto propio de Carlos Anaya Ruiz, no cliente externo; no publica métricas de impacto.',
      en: 'An own product by Carlos Anaya Ruiz, not an outside client; no impact metrics are published.',
    },
    image: {
      src: '/visuals/cases/real-obsivia.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Portada de Obsivia, plataforma de préstamos personales',
        en: 'Obsivia home screen, a personal-loan platform',
      },
    },
    metrics: [
      {
        value: 'Calculadora CAT',
        label: {
          es: 'Costo Anual Total interactiva',
          en: 'Interactive Total Annual Cost',
        },
      },
      {
        value: 'obsivia.com',
        label: { es: 'Producto propio', en: 'Own product' },
      },
    ],
  },
  {
    id: 'ia-guard',
    name: { es: 'IA Guard', en: 'IA Guard' },
    href: 'https://iaguardcademy.com',
    status: 'desarrollo',
    statusLabel: { es: 'Desarrollo y diseño', en: 'Development and design' },
    category: 'fintech-ia',
    accent: '#06B6D4',
    summary: {
      es: 'Escuela de inteligencia artificial y ciberseguridad. El trabajo de desarrollo y diseño cubre el sitio público, el catálogo de carreras, el panel del estudiante, el pago y el verificador de certificados. No se publican métricas de impacto.',
      en: 'A school for artificial intelligence and cybersecurity. The development and design work covers the public site, the course catalogue, the student panel, checkout, and the certificate checker. No impact metrics are published.',
    },
    cardSummary: {
      es: 'Escuela de IA y ciberseguridad con catálogo de carreras, panel de 26 semanas, pagos y verificación de certificados.',
      en: 'AI and cybersecurity school with course catalog, 26-week panel, payments, and certificate verification.',
    },
    challenge: {
      es: 'Comparar programas técnicos antes de inscribirse y retomar el curso semana a semana sin fricción.',
      en: 'Compare technical programs before enrolling and resume weekly coursework without friction.',
    },
    solution: {
      es: 'Sitio público y catálogo de carreras IA/Ciberseguridad/Full-Stack con SEO, panel del estudiante con calendario de 26 semanas, Stripe Checkout, verificador público de certificados con código único de 12 dígitos y accesos a Zoom/WhatsApp.',
      en: 'Public site and AI/Cybersecurity/Full-Stack course catalogue with SEO, student panel with 26-week calendar, Stripe Checkout, public certificate checker with a unique 12-digit code, and Zoom/WhatsApp access.',
    },
    modules: [
      {
        es: 'Catálogo de carreras y adquisición',
        en: 'Course catalogue and acquisition',
      },
      {
        es: 'Panel del estudiante de 26 semanas',
        en: '26-week student panel',
      },
      {
        es: 'Pago, matrícula y verificador de certificados',
        en: 'Payment, enrollment, and certificate checker',
      },
      {
        es: 'Becas, convenios y capacitación corporativa',
        en: 'Scholarships, partnerships, and corporate training',
      },
    ],
    stack: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Firebase Auth',
      'Firestore',
      'Stripe Checkout',
    ],
    image: {
      src: '/visuals/cases/real-ia-guard.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Portada de IA Guard, escuela de inteligencia artificial y ciberseguridad',
        en: 'IA Guard home screen, a school for AI and cybersecurity',
      },
    },
    metrics: [
      {
        value: 'Plataforma EdTech',
        label: {
          es: 'Catálogo, panel y certificados',
          en: 'Catalog, panel and certificates',
        },
      },
      {
        value: 'Desarrollo + Diseño',
        label: {
          es: 'Sitio y panel de estudiante',
          en: 'Site and student panel',
        },
      },
    ],
  },
  {
    id: 'astrova',
    name: { es: 'Astrova Group', en: 'Astrova Group' },
    status: 'diseno',
    statusLabel: { es: 'Diseño de solución', en: 'Solution design' },
    category: 'saas-ops',
    accent: '#7C3AED',
    summary: {
      es: 'Diseño de una solución de CRM y de seguimiento para un grupo que combina reclutamiento y consultoría de tecnología. Es una propuesta de diseño, no una implementación documentada, y no tiene métricas.',
      en: 'Design of a CRM and follow-up solution for a group that combines recruiting and technology consulting. It is a design proposal, not a documented implementation, and it has no metrics.',
    },
    cardSummary: {
      es: 'Arquitectura web dual de reclutamiento y consultoría con propuesta de CRM y seguimiento comercial.',
      en: 'Dual web architecture for recruiting and consulting with CRM and sales tracking proposal.',
    },
    challenge: {
      es: 'Unificar reclutamiento especializado y consultoría tecnológica en una sola experiencia clara con seguimiento comercial.',
      en: 'Unify specialized recruiting and technology consulting into a single clear experience with sales tracking.',
    },
    solution: {
      es: 'Propuesta de arquitectura web de doble ruta, flujo de vacantes internacionales, diagnóstico de integraciones y propuesta de CRM por etapas.',
      en: 'Dual-route web architecture proposal, international vacancy flow, integration diagnostic, and staged CRM proposal.',
    },
    modules: [
      {
        es: 'Arquitectura web dual',
        en: 'Dual web architecture',
      },
      {
        es: 'Flujo de vacantes internacionales',
        en: 'International vacancy flow',
      },
      {
        es: 'Diagnóstico de integraciones',
        en: 'Integration diagnostic',
      },
      {
        es: 'Diseño de CRM de oportunidades y seguimiento',
        en: 'Opportunity CRM and tracking design',
      },
    ],
    stack: [
      'Arquitectura de información',
      'Diseño de producto',
      'Flujos UX',
      'Maquetas de CRM',
    ],
    transparency: {
      es: 'Propuesta de diseño de solución; no es implementación documentada y no publica métricas.',
      en: 'Solution design proposal; not a documented implementation and no metrics are published.',
    },
    image: {
      src: '/visuals/cases/real-astrova.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Propuesta de CRM y seguimiento para Astrova Group',
        en: 'CRM and follow-up proposal for Astrova Group',
      },
    },
    metrics: [
      {
        value: 'CRM Dual MX · US',
        label: {
          es: 'Reclutamiento y consultoría',
          en: 'Recruiting and consulting',
        },
      },
      {
        value: 'Propuesta UX',
        label: {
          es: 'Diseño de solución',
          en: 'Solution design',
        },
      },
    ],
  },
  {
    id: 'inmigracion',
    name: {
      es: 'Despacho de inmigración en EE. UU.',
      en: 'US immigration law firm',
    },
    status: 'implementacion',
    statusLabel: { es: 'Implementación', en: 'Implementation' },
    category: 'legaltech',
    accent: '#059669',
    summary: {
      es: 'Implementación para un despacho, publicada sin el nombre de la firma. Las únicas cifras son las que Carlos aprobó.',
      en: 'An implementation for a firm, published without the firm’s name. The only figures are the ones Carlos approved.',
    },
    cardSummary: {
      es: 'Captación bilingüe, portal jurídico con generación documental automatizada y gestión de expedientes.',
      en: 'Bilingual acquisition, legal portal with automated document generation, and case management.',
    },
    challenge: {
      es: 'Alto volumen de consultas bilingües, expedientes jurídicos y redacción documental repetitiva.',
      en: 'High volume of bilingual inquiries, legal case files, and repetitive document drafting.',
    },
    solution: {
      es: 'Plataforma bilingüe de captación digital, portal jurídico con generación documental automatizada mediante plantillas, archivo judicial centralizado con seguimiento de reuniones, e infraestructura cloud con SEO técnico automatizado.',
      en: 'Bilingual digital acquisition platform, legal portal with template-based automated document generation, centralized court archive with meeting tracking, and cloud infrastructure with automated technical SEO.',
    },
    modules: [
      {
        es: 'Sitio bilingüe y captación digital',
        en: 'Bilingual site and digital acquisition',
      },
      {
        es: 'Portal jurídico y generación documental',
        en: 'Legal portal and document generation',
      },
      {
        es: 'Archivo judicial y gestión de expedientes',
        en: 'Court archive and case management',
      },
      {
        es: 'Infraestructura cloud y SEO técnico',
        en: 'Cloud infrastructure and technical SEO',
      },
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Python',
      'PostgreSQL',
      'Automatización documental e IA',
    ],
    image: {
      src: '/visuals/cases/real-inmigracion.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Portal jurídico bilingüe del despacho de inmigración',
        en: 'Bilingual legal portal for the immigration law firm',
      },
    },
    metrics: [
      {
        value: '51%',
        label: {
          es: 'reducción en tiempos operativos',
          en: 'reduction in operational times',
        },
      },
      {
        value: '44%',
        label: {
          es: 'mejora en eficiencia documental',
          en: 'improvement in document efficiency',
        },
      },
      {
        value: '117',
        label: { es: 'expedientes gestionados', en: 'matters managed' },
      },
      {
        value: '500',
        label: {
          es: 'documentos generados/procesados',
          en: 'documents generated/processed',
        },
      },
    ],
  },
]
