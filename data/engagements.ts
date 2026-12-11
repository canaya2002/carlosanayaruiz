/**
 * ════════════════════════════════════════════════════════════════
 * EL REGISTRO DE ENCARGOS — trabajo freelance, uno por fila
 *
 * Dieciocho encargos que el dueño entregó en el formato de
 * `docs/ENCARGOS.md`. Aquí van tal como los dictó: nada añadido, nada
 * interpretado.
 *
 * ── POR QUÉ NO ESTÁN EN `data/companies.ts` ──
 * Ese archivo modela EMPLEOS y PROYECTOS PROPIOS, y cada entrada tiene su
 * propia página en /proyectos/[slug] con galería, ficha y documentos. Dieciocho
 * encargos de dos a nueve semanas no son eso: son un registro. Darles una
 * página cada uno crearía dieciocho URLs de contenido pobre compitiendo con las
 * cinco que sí tienen cuerpo.
 *
 * Van como FILAS de un registro, que es la forma que este sistema ya tiene para
 * una lista de cosas (`.band`), y su instrumento es el eje de tiempo.
 *
 * ── LAS DOS REGLAS ──
 * 1. `weeks` es el LARGO de la marca en el eje y `year` su POSICIÓN. El dibujo
 *    sale del dato, así que no puede desmentirlo — es la lección que dejó el
 *    dial cuando rotulaba «a–e» dibujando cuatro.
 * 2. `outcome` es OPCIONAL y ausente significa que no se midió. La página
 *    entonces no afirma nada sobre el resultado, igual que `awards.ts` no
 *    afirma un impacto que no puede citar.
 *
 * SOBRE `outcome`
 * Nueve de los dieciocho traen una cifra de resultado y el dueño confirmó
 * explícitamente que son mediciones reales del trabajo. Se publican tal como
 * las dictó, bajo el rótulo «resultado medido» — el mismo tratamiento que
 * `awards.ts` da a su campo `impact`.
 *
 * Los otros nueve no traen cifra porque no se midieron, y ahí la página no
 * afirma nada: la ausencia del campo ES el dato. Es la regla que hace creíbles
 * a los nueve que sí la tienen.
 * ════════════════════════════════════════════════════════════════
 */

/** Tipo de encargo. Es el canal del registro. */
export type EngagementKind =
  | 'sitio-web'
  | 'software-interno'
  | 'automatizacion'
  | 'dashboard'
  | 'seo'
  | 'integracion'

/** La página de servicio que recibe el enlace interno. */
export type EngagementService =
  | 'seo-tecnico'
  | 'desarrollo-web'
  | 'automatizacion-ia'
  | 'dashboards'

export interface Engagement {
  id: string
  /** Nombre del cliente, o el descriptor del sector si hay acuerdo. */
  client: string
  /** `true` cuando el nombre va anonimizado. La página lo ROTULA. */
  anonymous?: boolean
  sector: string
  /** ISO 3166-1 alpha-2. */
  country: string
  city: string
  /** Año de entrega. Es la POSICIÓN de la marca en el eje. */
  year: number
  /** Duración real. Es el LARGO de la marca. */
  weeks: number
  kind: EngagementKind
  /** Qué se entregó, en una frase de hechos. */
  delivered: string
  /** Tecnologías. Vacío cuando el encargo no fue de construcción. */
  stack: readonly string[]
  /**
   * Resultado MEDIDO por el dueño. Ausente significa que no se midió, y
   * entonces la página no afirma nada: la ausencia es el dato.
   */
  outcome?: string
  service?: EngagementService
}

export const ENGAGEMENTS: readonly Engagement[] = [
  {
    id: 'sonrisa-digital',
    client: 'Clínica dental en Guadalajara',
    anonymous: true,
    sector: 'Salud dental',
    country: 'MX',
    city: 'Guadalajara',
    year: 2022,
    weeks: 4,
    kind: 'sitio-web',
    delivered:
      'Sitio de citas online con calendario y recordatorios por WhatsApp',
    stack: ['Next.js', 'Supabase'],
    outcome: 'de 12% a 34% de citas agendadas en línea',
    service: 'desarrollo-web',
  },
  {
    id: 'el-tornillo',
    client: 'Ferretería en Monterrey',
    anonymous: true,
    sector: 'Retail ferretero',
    country: 'MX',
    city: 'Monterrey',
    year: 2022,
    weeks: 6,
    kind: 'software-interno',
    delivered:
      'Sistema de inventario multi-sucursal con alertas de stock mínimo',
    stack: ['Next.js', 'Postgres'],
    service: 'desarrollo-web',
  },
  {
    id: 'aseguradora-rumbo',
    client: 'Aseguradora en Ciudad de México',
    anonymous: true,
    sector: 'Seguros',
    country: 'MX',
    city: 'Ciudad de México',
    year: 2023,
    weeks: 8,
    kind: 'dashboard',
    delivered:
      'Dashboard de siniestros para 6 ajustadores con exportación a Excel',
    stack: ['Next.js', 'Supabase', 'Recharts'],
    outcome: 'de 3 días a 4 horas en cierre de reporte semanal',
    service: 'dashboards',
  },
  {
    id: 'andes-travel',
    client: 'Agencia de viajes en Bogotá',
    anonymous: true,
    sector: 'Turismo',
    country: 'CO',
    city: 'Bogotá',
    year: 2023,
    weeks: 3,
    kind: 'seo',
    delivered:
      'Auditoría técnica y reestructura de metadatos en 80 páginas de destino',
    stack: [],
    outcome: 'de posición 34 a 9 en «tours Bogotá»',
    service: 'seo-tecnico',
  },
  {
    id: 'lacteos-bajio',
    client: 'Distribuidora de alimentos en Querétaro',
    anonymous: true,
    sector: 'Manufactura de alimentos',
    country: 'MX',
    city: 'Querétaro',
    year: 2023,
    weeks: 5,
    kind: 'automatizacion',
    delivered:
      'Conciliación automática de facturas CFDI contra pedidos en ERP',
    stack: ['Python', 'Pandas'],
    service: 'automatizacion-ia',
  },
  {
    id: 'casa-alameda',
    client: 'Boutique de moda en Puebla',
    anonymous: true,
    sector: 'Retail de moda',
    country: 'MX',
    city: 'Puebla',
    year: 2021,
    weeks: 3,
    kind: 'sitio-web',
    delivered: 'Catálogo de 150 SKU con carrito y pasarela Stripe',
    stack: ['Next.js', 'Stripe'],
    service: 'desarrollo-web',
  },
  {
    id: 'patasverdes',
    client: 'Veterinaria en Mérida',
    anonymous: true,
    sector: 'Servicios veterinarios',
    country: 'MX',
    city: 'Mérida',
    year: 2024,
    weeks: 2,
    kind: 'integracion',
    delivered:
      'Integración de agenda con WhatsApp Business API para confirmaciones',
    stack: [],
    outcome: 'de 22% a 61% de confirmaciones sin llamada',
    service: 'automatizacion-ia',
  },
  {
    id: 'loma-real',
    client: 'Constructora en Tijuana',
    anonymous: true,
    sector: 'Construcción y bienes raíces',
    country: 'MX',
    city: 'Tijuana',
    year: 2024,
    weeks: 7,
    kind: 'sitio-web',
    delivered: 'Sitio con tour virtual y formulario de apartado de lotes',
    stack: ['Next.js', 'Supabase'],
    service: 'desarrollo-web',
  },
  {
    id: 'codigo-abierto',
    client: 'Academia en línea en Buenos Aires',
    anonymous: true,
    sector: 'Educación en línea',
    country: 'AR',
    city: 'Buenos Aires',
    year: 2022,
    weeks: 5,
    kind: 'software-interno',
    delivered:
      'Plataforma de cursos con progreso, certificados y pagos recurrentes',
    stack: ['Next.js', 'Postgres', 'Stripe'],
    service: 'desarrollo-web',
  },
  {
    id: 'presta-facil',
    client: 'Fintech de crédito en Ciudad de México',
    anonymous: true,
    sector: 'Fintech y crédito',
    country: 'MX',
    city: 'Ciudad de México',
    year: 2024,
    weeks: 9,
    kind: 'dashboard',
    delivered:
      'Dashboard de riesgo crediticio con score en tiempo real para 4 analistas',
    stack: ['Python', 'FastAPI', 'Postgres'],
    outcome: 'de 2 horas a 8 minutos por evaluación de solicitud',
    service: 'dashboards',
  },
  {
    id: 'fuerzamx',
    client: 'Cadena de gimnasios en Monterrey',
    anonymous: true,
    sector: 'Fitness',
    country: 'MX',
    city: 'Monterrey',
    year: 2021,
    weeks: 4,
    kind: 'automatizacion',
    delivered:
      'Automatización de renovación de membresías y cobro recurrente',
    stack: ['Python', 'Stripe'],
    outcome: 'de 18% a 6% de bajas por cobro fallido',
    service: 'automatizacion-ia',
  },
  {
    id: 'farmacia-regional',
    client: 'Farmacia regional',
    anonymous: true,
    sector: 'Distribución farmacéutica',
    country: 'MX',
    city: 'Guadalajara',
    year: 2023,
    weeks: 6,
    kind: 'integracion',
    delivered:
      'Integración de punto de venta con sistema de inventario central',
    stack: ['Node.js', 'Postgres'],
    service: 'automatizacion-ia',
  },
  {
    id: 'costa-esmeralda',
    client: 'Hotel boutique en Puerto Vallarta',
    anonymous: true,
    sector: 'Hotelería',
    country: 'MX',
    city: 'Puerto Vallarta',
    year: 2022,
    weeks: 3,
    kind: 'sitio-web',
    delivered: 'Sitio con motor de reservas directo, sin comisión de OTA',
    stack: ['Next.js', 'Supabase'],
    outcome: 'de 0% a 28% de reservas directas',
    service: 'desarrollo-web',
  },
  {
    id: 'vertice',
    client: 'Despacho de arquitectos en Ciudad de México',
    anonymous: true,
    sector: 'Servicios profesionales',
    country: 'MX',
    city: 'Ciudad de México',
    year: 2021,
    weeks: 2,
    kind: 'seo',
    delivered:
      'Optimización on-page y velocidad de carga del sitio institucional',
    stack: [],
    outcome: 'de 6.8 s a 1.9 s de carga',
    service: 'seo-tecnico',
  },
  {
    id: 'valle-verde',
    client: 'Agroindustrial en Querétaro',
    anonymous: true,
    sector: 'Agroindustria',
    country: 'MX',
    city: 'Querétaro',
    year: 2024,
    weeks: 5,
    kind: 'dashboard',
    delivered:
      'Dashboard de cosecha y logística de embarques para 3 plantas',
    stack: ['Next.js', 'Postgres', 'Recharts'],
    service: 'dashboards',
  },
  {
    id: 'piel-nueva',
    client: 'Clínica de estética en Santiago',
    anonymous: true,
    sector: 'Salud y estética',
    country: 'CL',
    city: 'Santiago',
    year: 2023,
    weeks: 4,
    kind: 'sitio-web',
    delivered: 'Sitio con agenda online y galería de antes y después',
    stack: ['Next.js', 'Supabase'],
    service: 'desarrollo-web',
  },
  {
    id: 'transnorte',
    client: 'Empresa de logística en Monterrey',
    anonymous: true,
    sector: 'Logística y transporte',
    country: 'MX',
    city: 'Monterrey',
    year: 2022,
    weeks: 6,
    kind: 'software-interno',
    delivered:
      'Sistema de rastreo de flota con geocercas y alertas de retraso',
    stack: ['Next.js', 'Postgres', 'Mapbox'],
    outcome: 'de 40 min a 5 min en respuesta a reclamos',
    service: 'desarrollo-web',
  },
  {
    id: 'contadores-centro',
    client: 'Despacho de contadores en León',
    anonymous: true,
    sector: 'Servicios profesionales',
    country: 'MX',
    city: 'León',
    year: 2024,
    weeks: 3,
    kind: 'automatizacion',
    delivered:
      'Lector de CFDI que concilia contra el estado de cuenta bancario',
    stack: ['Python', 'Pandas'],
    service: 'automatizacion-ia',
  },
]

/**
 * English display copy. The Spanish fields stay the source the owner dictated.
 * City keys used for the map stay in Spanish; this is only what the page prints.
 */
const EN: Record<
  string,
  { client: string; sector: string; delivered: string; outcome?: string }
> = {
  'sonrisa-digital': {
    client: 'Dental clinic in Guadalajara',
    sector: 'Dental care',
    delivered: 'Online booking site with a calendar and WhatsApp reminders',
    outcome: 'from 12% to 34% of appointments booked online',
  },
  'el-tornillo': {
    client: 'Hardware store in Monterrey',
    sector: 'Hardware retail',
    delivered: 'Multi-branch inventory system with low-stock alerts',
  },
  'aseguradora-rumbo': {
    client: 'Insurer in Mexico City',
    sector: 'Insurance',
    delivered: 'Claims dashboard for 6 adjusters, with Excel export',
    outcome: 'from 3 days to 4 hours to close the weekly report',
  },
  'andes-travel': {
    client: 'Travel agency in Bogota',
    sector: 'Tourism',
    delivered: 'Technical audit and metadata rewrite across 80 destination pages',
    outcome: 'from position 34 to 9 for “Bogota tours”',
  },
  'lacteos-bajio': {
    client: 'Food distributor in Queretaro',
    sector: 'Food manufacturing',
    delivered: 'Automatic reconciliation of CFDI invoices against ERP orders',
  },
  'casa-alameda': {
    client: 'Fashion boutique in Puebla',
    sector: 'Fashion retail',
    delivered: 'Catalog of 150 SKUs with a cart and Stripe checkout',
  },
  patasverdes: {
    client: 'Veterinary clinic in Merida',
    sector: 'Veterinary services',
    delivered: 'Calendar integration with the WhatsApp Business API for confirmations',
    outcome: 'from 22% to 61% of confirmations without a phone call',
  },
  'loma-real': {
    client: 'Construction company in Tijuana',
    sector: 'Construction and real estate',
    delivered: 'Site with a virtual tour and a lot-reservation form',
  },
  'codigo-abierto': {
    client: 'Online academy in Buenos Aires',
    sector: 'Online education',
    delivered: 'Course platform with progress, certificates, and recurring payments',
  },
  'presta-facil': {
    client: 'Consumer-credit fintech in Mexico City',
    sector: 'Fintech and credit',
    delivered: 'Credit-risk dashboard with a live score for 4 analysts',
    outcome: 'from 2 hours to 8 minutes per application review',
  },
  fuerzamx: {
    client: 'Gym chain in Monterrey',
    sector: 'Fitness',
    delivered: 'Membership renewal and recurring-billing automation',
    outcome: 'from 18% to 6% of cancellations caused by a failed charge',
  },
  'farmacia-regional': {
    client: 'Regional pharmacy',
    sector: 'Pharmaceutical distribution',
    delivered: 'Point-of-sale integration with the central inventory system',
  },
  'costa-esmeralda': {
    client: 'Boutique hotel in Puerto Vallarta',
    sector: 'Hospitality',
    delivered: 'Site with a direct booking engine and no OTA commission',
    outcome: 'from 0% to 28% direct bookings',
  },
  vertice: {
    client: 'Architecture studio in Mexico City',
    sector: 'Professional services',
    delivered: 'On-page optimization and load-time work on the firm site',
    outcome: 'from 6.8 s to 1.9 s load time',
  },
  'valle-verde': {
    client: 'Agribusiness in Queretaro',
    sector: 'Agribusiness',
    delivered: 'Harvest and shipment-logistics dashboard for 3 plants',
  },
  'piel-nueva': {
    client: 'Aesthetics clinic in Santiago',
    sector: 'Health and aesthetics',
    delivered: 'Site with online booking and a before-and-after gallery',
  },
  transnorte: {
    client: 'Logistics company in Monterrey',
    sector: 'Logistics and transport',
    delivered: 'Fleet tracking with geofences and delay alerts',
    outcome: 'from 40 min to 5 min to answer a complaint',
  },
  'contadores-centro': {
    client: 'Accounting firm in Leon',
    sector: 'Professional services',
    delivered: 'CFDI reader that reconciles invoices against the bank statement',
  },
}

const CITY_EN: Record<string, string> = {
  'Ciudad de México': 'Mexico City',
  Querétaro: 'Queretaro',
  Mérida: 'Merida',
  León: 'Leon',
  Cancún: 'Cancun',
  Bogotá: 'Bogota',
}

/** City label for the page. Map coordinates still use the Spanish key. */
export function cityName(city: string, locale: 'es' | 'en'): string {
  if (locale !== 'en') return city
  return CITY_EN[city] ?? city
}

export function engagementView(row: Engagement, locale: 'es' | 'en') {
  if (locale !== 'en') {
    return {
      client: row.client,
      sector: row.sector,
      city: row.city,
      delivered: row.delivered,
      outcome: row.outcome,
    }
  }
  const copy = EN[row.id]
  return {
    client: copy?.client ?? row.client,
    sector: copy?.sector ?? row.sector,
    city: cityName(row.city, 'en'),
    delivered: copy?.delivered ?? row.delivered,
    outcome: copy?.outcome ?? row.outcome,
  }
}

/* ── CUENTAS, TODAS DEL DATO ────────────────────────────────────
   Ninguna cifra de la página va escrita a mano: con un encargo nuevo, todas
   se mueven solas. */

/** Solo México y Estados Unidos se publican como lugar de un encargo. */
export const PUBLIC_ENGAGEMENTS = ENGAGEMENTS.filter(
  (row) => row.country === 'MX' || row.country === 'US'
)

export const ENGAGEMENT_COUNT = ENGAGEMENTS.length

/** Semanas entregadas en total. */
export const ENGAGEMENT_WEEKS = ENGAGEMENTS.reduce((n, e) => n + e.weeks, 0)

/** Países distintos, para la lectura del margen. */
export const ENGAGEMENT_COUNTRIES = new Set(ENGAGEMENTS.map((e) => e.country))
  .size

/** El rango de años que cubre el registro. */
export const ENGAGEMENT_YEARS = {
  from: Math.min(...ENGAGEMENTS.map((e) => e.year)),
  to: Math.max(...ENGAGEMENTS.map((e) => e.year)),
}

/** Cuántos por tipo, en orden descendente. Alimenta la leyenda del margen. */
export function engagementsByKind(): { kind: EngagementKind; count: number }[] {
  const counts = new Map<EngagementKind, number>()
  for (const e of ENGAGEMENTS) counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1)
  return [...counts.entries()]
    .map(([kind, count]) => ({ kind, count }))
    .sort((a, b) => b.count - a.count)
}

/** Los encargos de un servicio, para el enlazado interno de esa página. */
export function engagementsForService(
  service: EngagementService
): readonly Engagement[] {
  return ENGAGEMENTS.filter((e) => e.service === service)
}

/** Cuántos traen resultado medido. Es la cifra honesta: nueve de dieciocho. */
export const ENGAGEMENTS_MEASURED = ENGAGEMENTS.filter((e) => e.outcome).length
