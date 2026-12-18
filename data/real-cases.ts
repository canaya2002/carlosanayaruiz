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

export interface RealCaseMetric {
  value: string
  label: { es: string; en: string }
}

export interface RealCase {
  id: string
  name: { es: string; en: string }
  href?: string
  status: CaseStatus
  statusLabel: { es: string; en: string }
  summary: { es: string; en: string }
  image?: { src: string; width: number; height: number; alt: { es: string; en: string } }
  metrics?: readonly RealCaseMetric[]
}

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
    summary: {
      es: 'Operación de restaurantes. El análisis cubre la carta digital, los códigos QR por mesa, el comandero, la pantalla de cocina, el inventario por receta y el panel de ventas. No es una implementación documentada y no publicamos métricas de impacto.',
      en: 'Restaurant operations. The analysis covers the digital menu, per-table QR codes, the order pad, the kitchen display, recipe-level inventory, and the sales panel. It is not a documented implementation, and no impact metrics are published.',
    },
    image: {
      src: '/casos/mesivia-inicio.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Inicio de Mesivia, software de operación para restaurantes',
        en: 'Mesivia home screen, restaurant operations software',
      },
    },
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
    summary: {
      es: 'Plataforma financiera de Carlos Anaya Ruiz, no un cliente externo. El análisis cubre el sitio informativo, la calculadora, la tabla de amortización y las guías. No se publican métricas de impacto.',
      en: 'A financial platform owned by Carlos Anaya Ruiz, not an outside client. The analysis covers the informational site, the calculator, the amortization table, and the guides. No impact metrics are published.',
    },
    image: {
      src: '/casos/obsivia-portada.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Portada de Obsivia, plataforma de préstamos personales',
        en: 'Obsivia home screen, a personal-loan platform',
      },
    },
  },
  {
    id: 'ia-guard',
    name: { es: 'IA Guard', en: 'IA Guard' },
    href: 'https://iaguardcademy.com',
    status: 'desarrollo',
    statusLabel: { es: 'Desarrollo y diseño', en: 'Development and design' },
    summary: {
      es: 'Escuela de inteligencia artificial y ciberseguridad. El trabajo de desarrollo y diseño cubre el sitio público, el catálogo de carreras, el panel del estudiante, el pago y el verificador de certificados. No se publican métricas de impacto.',
      en: 'A school for artificial intelligence and cybersecurity. The development and design work covers the public site, the course catalogue, the student panel, checkout, and the certificate checker. No impact metrics are published.',
    },
    image: {
      src: '/casos/ia-guard-portada.webp',
      width: 1600,
      height: 1000,
      alt: {
        es: 'Portada de IA Guard, escuela de inteligencia artificial y ciberseguridad',
        en: 'IA Guard home screen, a school for AI and cybersecurity',
      },
    },
  },
  {
    id: 'astrova',
    name: { es: 'Astrova Group', en: 'Astrova Group' },
    status: 'diseno',
    statusLabel: { es: 'Diseño de solución', en: 'Solution design' },
    summary: {
      es: 'Diseño de una solución de CRM y de seguimiento para un grupo que combina reclutamiento y consultoría de tecnología. Es una propuesta de diseño, no una implementación documentada, y no tiene métricas.',
      en: 'Design of a CRM and follow-up solution for a group that combines recruiting and technology consulting. It is a design proposal, not a documented implementation, and it has no metrics.',
    },
    image: {
      src: '/casos/astrova-crm.webp',
      width: 1600,
      height: 663,
      alt: {
        es: 'Propuesta de CRM y seguimiento para Astrova Group',
        en: 'CRM and follow-up proposal for Astrova Group',
      },
    },
  },
  {
    id: 'inmigracion',
    name: {
      es: 'Despacho de inmigración en EE. UU.',
      en: 'US immigration law firm',
    },
    status: 'implementacion',
    statusLabel: { es: 'Implementación', en: 'Implementation' },
    summary: {
      es: 'Implementación para un despacho, publicada sin el nombre de la firma. Las únicas cifras son las que Carlos aprobó.',
      en: 'An implementation for a firm, published without the firm’s name. The only figures are the ones Carlos approved.',
    },
    metrics: [
      {
        value: '51%',
        label: { es: 'tráfico orgánico', en: 'organic traffic' },
      },
      {
        value: '44%',
        label: {
          es: 'alza de gasto en nube, localizada en la auditoría',
          en: 'cloud-spend increase, found in the audit',
        },
      },
      {
        value: '117',
        label: { es: 'expedientes', en: 'matters' },
      },
      {
        value: '500',
        label: { es: 'documentos por semana', en: 'documents a week' },
      },
    ],
  },
]
