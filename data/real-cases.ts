/**
 * Tres casos con la etiqueta del propio portafolio.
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
    label: { es: 'EdTech & IA', en: 'EdTech & AI' },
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
