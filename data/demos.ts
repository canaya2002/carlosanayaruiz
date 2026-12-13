import type { Company, CountryCode } from '@/data/companies'
import type { Locale } from '@/data/types'

/**
 * Conceptos de producto. No son encargos entregados, no tienen cliente
 * ni cifra. Cada ficha lo dice en la tarjeta, en la página y en el grafo.
 */
export type DemoMock = 'portal' | 'board' | 'calendar' | 'tracker'

interface Copy {
  name: string
  /** Solo si `name` más el sufijo de la plantilla pasa de 60. */
  seoTitle?: string
  role: string
  summary: string
  detail: string[]
}

interface Spec {
  slug: string
  country: CountryCode
  city: string
  coords: readonly [number, number]
  stack: string[]
  mock: DemoMock
  es: Copy
  en: Copy
}

const SPECS: Spec[] = [
  {
    slug: 'demo-houston-clinica',
    country: 'USA',
    city: 'Houston',
    coords: [29.7604, -95.3698],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'portal',
    es: {
      name: 'Portal de pacientes para una clínica',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un portal donde el paciente ve citas, resultados y mensajes, pensado para una clínica en Houston.',
      detail: [
        'El problema que ilustra: la clínica reparte citas, resultados y avisos en llamadas y hojas, y el paciente no tiene un lugar único donde mirar.',
        'Lo que muestra el demo: una bandeja con la próxima cita, un estado de laboratorio y un hilo de mensajes. No hay paciente real, ni clínica nombrada, ni cifra de resultado.',
      ],
    },
    en: {
      name: 'Patient portal for a clinic',
      role: 'Product concept',
      summary:
        'Demo / Concept. A portal where a patient sees appointments, results and messages, drawn for a clinic in Houston.',
      detail: [
        'The problem it illustrates: the clinic spreads appointments, results and notices across calls and paper, and the patient has nowhere single to look.',
        'What the demo shows: a tray with the next visit, a lab status and a message thread. No real patient, no named clinic, no measured result.',
      ],
    },
  },
  {
    slug: 'demo-los-angeles-admision',
    country: 'USA',
    city: 'Los Angeles',
    coords: [34.0522, -118.2437],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'tracker',
    es: {
      name: 'Admisión para un despacho',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un flujo de admisión que ordena documentos y el siguiente paso, pensado para un despacho en Los Ángeles.',
      detail: [
        'El problema que ilustra: el primer contacto llega por correo y los documentos se quedan en hilos distintos, sin un estado que el equipo pueda leer de un vistazo.',
        'Lo que muestra el demo: una cola de asuntos con el documento que falta y el paso que sigue. No es el despacho de inmigración donde trabajé, no nombra a nadie y no promete un tiempo de respuesta.',
      ],
    },
    en: {
      name: 'Intake for a law firm',
      role: 'Product concept',
      summary:
        'Demo / Concept. An intake flow that lines up documents and the next step, drawn for a firm in Los Angeles.',
      detail: [
        'The problem it illustrates: the first contact arrives by email and the documents sit in separate threads, with no status the team can read at a glance.',
        'What the demo shows: a matter queue with the missing document and the step that follows. It is not the immigration firm where I worked, it names nobody, and it promises no turnaround.',
      ],
    },
  },
  {
    slug: 'demo-guadalajara-restaurante',
    country: 'MEX',
    city: 'Guadalajara',
    coords: [20.6597, -103.3496],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'board',
    es: {
      name: 'Pedidos e inventario de un restaurante',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un tablero de pedidos del día y de existencias, pensado para un restaurante en Guadalajara.',
      detail: [
        'El problema que ilustra: el pedido en sala y la existencia en cocina viven en dos libretas, y el faltante se descubre cuando ya se ofreció el plato.',
        'Lo que muestra el demo: los pedidos abiertos al lado de los insumos que bajan de un umbral. Sin restaurante nombrado y sin ventas inventadas.',
      ],
    },
    en: {
      name: 'Restaurant orders and inventory',
      role: 'Product concept',
      summary:
        'Demo / Concept. A board of the day’s orders and stock, drawn for a restaurant in Guadalajara.',
      detail: [
        'The problem it illustrates: the floor order and the kitchen stock live in two notebooks, and a shortage shows up after the dish was already offered.',
        'What the demo shows: open orders beside the ingredients that fall under a line. No named restaurant and no invented sales.',
      ],
    },
  },
  {
    slug: 'demo-miami-inmuebles',
    country: 'USA',
    city: 'Miami',
    coords: [25.7617, -80.1918],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'tracker',
    es: {
      name: 'Seguimiento de prospectos inmobiliarios',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un tablero de prospectos y visitas, pensado para una inmobiliaria en Miami.',
      detail: [
        'El problema que ilustra: el prospecto queda en una hoja y nadie ve en qué paso está la visita.',
        'Lo que muestra el demo: columnas de nuevo, visita y seguimiento, con la propiedad al lado. Sin nombres de clientes y sin tasa de cierre.',
      ],
    },
    en: {
      name: 'Real-estate lead tracker',
      role: 'Product concept',
      summary:
        'Demo / Concept. A board of prospects and visits, drawn for a brokerage in Miami.',
      detail: [
        'The problem it illustrates: the prospect sits on a sheet and nobody can see which step the visit is on.',
        'What the demo shows: columns for new, visit and follow-up, with the property beside them. No client names and no close rate.',
      ],
    },
  },
  {
    slug: 'demo-monterrey-logistica',
    country: 'MEX',
    city: 'Monterrey',
    coords: [25.6866, -100.3161],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'tracker',
    es: {
      name: 'Rastreo de embarques',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Una lista de embarques con su estado, pensada para una operación en Monterrey.',
      detail: [
        'El problema que ilustra: el estado del embarque se pregunta por correo y la respuesta llega tarde.',
        'Lo que muestra el demo: cada embarque con origen, destino y un estado legible. Sin transportista nombrado y sin porcentaje de entregas a tiempo.',
      ],
    },
    en: {
      name: 'Shipment tracker',
      role: 'Product concept',
      summary:
        'Demo / Concept. A list of shipments with their status, drawn for an operation in Monterrey.',
      detail: [
        'The problem it illustrates: shipment status is asked by email and the answer arrives late.',
        'What the demo shows: each shipment with origin, destination and a readable status. No named carrier and no on-time percentage.',
      ],
    },
  },
  {
    slug: 'demo-puebla-escuela',
    country: 'MEX',
    city: 'Puebla',
    coords: [19.0414, -98.2063],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'portal',
    es: {
      name: 'Portal para padres de una escuela',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un portal con avisos, tareas y el calendario, pensado para una escuela en Puebla.',
      detail: [
        'El problema que ilustra: el aviso de la escuela se pierde entre mensajes y el padre no ve la tarea del día.',
        'Lo que muestra el demo: el aviso de la semana, la tarea abierta y la siguiente fecha. Sin escuela nombrada y sin asistencia inventada.',
      ],
    },
    en: {
      name: 'School parent portal',
      role: 'Product concept',
      summary:
        'Demo / Concept. A portal with notices, homework and the calendar, drawn for a school in Puebla.',
      detail: [
        'The problem it illustrates: the school notice gets lost among messages and the parent cannot see the day’s homework.',
        'What the demo shows: the week’s notice, the open assignment and the next date. No named school and no invented attendance.',
      ],
    },
  },
  {
    slug: 'demo-cdmx-seguros',
    country: 'MEX',
    city: 'Ciudad de México',
    coords: [19.4326, -99.1332],
    stack: ['Next.js', 'TypeScript'],
    mock: 'board',
    es: {
      name: 'Cotización para una aseguradora',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un flujo que arma una cotización a partir de las respuestas, pensado para una aseguradora en la Ciudad de México.',
      detail: [
        'El problema que ilustra: la cotización se arma a mano y el prospecto espera sin ver en qué paso va.',
        'Lo que muestra el demo: las respuestas, el paso actual y un resumen. No calcula una prima real y no nombra a una aseguradora.',
      ],
    },
    en: {
      name: 'Quote flow for an insurer',
      role: 'Product concept',
      summary:
        'Demo / Concept. A flow that assembles a quote from the answers, drawn for an insurer in Mexico City.',
      detail: [
        'The problem it illustrates: the quote is assembled by hand and the prospect waits without seeing which step it is on.',
        'What the demo shows: the answers, the current step and a summary. It does not calculate a real premium and it names no insurer.',
      ],
    },
  },
  {
    slug: 'demo-austin-comercio',
    country: 'USA',
    city: 'Austin',
    coords: [30.2672, -97.7431],
    stack: ['Next.js', 'TypeScript'],
    mock: 'board',
    es: {
      name: 'Lectura de una tienda en línea',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un tablero de pedidos y de páginas vistas, pensado para una tienda en Austin.',
      detail: [
        'El problema que ilustra: los pedidos y el tráfico viven en dos pantallas y nadie los lee juntos.',
        'Lo que muestra el demo: una lista de pedidos al lado de una barra por día. Las cifras del dibujo son de ejemplo, no una medición de una tienda.',
      ],
    },
    en: {
      name: 'Store analytics board',
      role: 'Product concept',
      summary:
        'Demo / Concept. A board of orders and page views, drawn for a store in Austin.',
      detail: [
        'The problem it illustrates: orders and traffic live on two screens and nobody reads them together.',
        'What the demo shows: an order list beside a bar per day. The figures in the drawing are examples, not a measurement from a store.',
      ],
    },
  },
  {
    slug: 'demo-queretaro-dental',
    country: 'MEX',
    city: 'Querétaro',
    coords: [20.5888, -100.3899],
    stack: ['Next.js', 'TypeScript'],
    mock: 'calendar',
    es: {
      name: 'Recordatorios de una clínica dental',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Recordatorios de cita por correo y SMS, pensados para una clínica dental en Querétaro.',
      detail: [
        'El problema que ilustra: la confirmación de la cita se hace una por una y la agenda del día siguiente sigue incierta.',
        'Lo que muestra el demo: la cita, el canal del aviso (correo o SMS) y si ya se envió. No usa mensajería de terceros como canal del sitio y no inventa una tasa de confirmación.',
      ],
    },
    en: {
      name: 'Dental appointment reminders',
      role: 'Product concept',
      summary:
        'Demo / Concept. Appointment reminders by email and SMS, drawn for a dental clinic in Querétaro.',
      detail: [
        'The problem it illustrates: each confirmation is done by hand and the next day’s book stays uncertain.',
        'What the demo shows: the visit, the notice channel (email or SMS) and whether it already went out. It does not invent a confirmation rate.',
      ],
    },
  },
  {
    slug: 'demo-phoenix-obra',
    country: 'USA',
    city: 'Phoenix',
    coords: [33.4484, -112.074],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'tracker',
    es: {
      name: 'Seguimiento de una obra',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Fases de una obra con su estado, pensado para una constructora en Phoenix.',
      detail: [
        'El problema que ilustra: el avance se cuenta en una junta y al día siguiente nadie tiene la misma lista.',
        'Lo que muestra el demo: las fases con un estado y el pendiente de cada una. Sin constructora nombrada y sin porcentaje de avance presentado como medición.',
      ],
    },
    en: {
      name: 'Construction project tracker',
      role: 'Product concept',
      summary:
        'Demo / Concept. Phases of a job with their status, drawn for a builder in Phoenix.',
      detail: [
        'The problem it illustrates: progress is recited in a meeting and the next day nobody has the same list.',
        'What the demo shows: the phases with a status and what each one still owes. No named builder and no progress percentage presented as a measurement.',
      ],
    },
  },
  {
    slug: 'demo-tijuana-contabilidad',
    country: 'MEX',
    city: 'Tijuana',
    coords: [32.5149, -117.0382],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'portal',
    es: {
      name: 'Portal de documentos de un despacho contable',
      seoTitle: 'Portal de documentos contables',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. Un portal donde el cliente deja y recoge documentos, pensado para un despacho contable en Tijuana.',
      detail: [
        'El problema que ilustra: el comprobante viaja por correo y no hay una lista de lo que falta.',
        'Lo que muestra el demo: lo recibido, lo pedido y lo listo para recoger. Sin despacho nombrado y sin un folio real.',
      ],
    },
    en: {
      name: 'Accounting document portal',
      role: 'Product concept',
      summary:
        'Demo / Concept. A portal where the client drops off and picks up documents, drawn for an accounting firm in Tijuana.',
      detail: [
        'The problem it illustrates: the receipt travels by email and there is no list of what is still missing.',
        'What the demo shows: what arrived, what was requested and what is ready to collect. No named firm and no real folio.',
      ],
    },
  },
  {
    slug: 'demo-cancun-hotel',
    country: 'MEX',
    city: 'Cancún',
    coords: [21.1619, -86.8515],
    stack: ['Next.js', 'Postgres', 'TypeScript'],
    mock: 'calendar',
    es: {
      name: 'Tablero de reservas de un hotel',
      role: 'Concepto de producto',
      summary:
        'Proyecto demo / Concepto. La ocupación de la semana y las llegadas del día, pensado para un hotel en Cancún.',
      detail: [
        'El problema que ilustra: la llegada del día y la ocupación de la semana se leen en dos archivos.',
        'Lo que muestra el demo: las llegadas de hoy y la ocupación por día. Las cifras del dibujo son de ejemplo, no la ocupación de un hotel.',
      ],
    },
    en: {
      name: 'Hotel reservation board',
      role: 'Product concept',
      summary:
        'Demo / Concept. The week’s occupancy and today’s arrivals, drawn for a hotel in Cancún.',
      detail: [
        'The problem it illustrates: today’s arrivals and the week’s occupancy are read from two files.',
        'What the demo shows: today’s arrivals and occupancy by day. The figures in the drawing are examples, not a hotel’s occupancy.',
      ],
    },
  },
]

export function getDemoMock(slug: string): DemoMock {
  return SPECS.find((spec) => spec.slug === slug)?.mock ?? 'portal'
}

export function getDemos(locale: Locale): Company[] {
  const lang: Locale = locale === 'en' ? 'en' : 'es'
  return SPECS.map((spec) => {
    const copy = spec[lang]
    return {
      slug: spec.slug,
      name: copy.name,
      kind: 'demo',
      country: spec.country,
      city: spec.city,
      coords: spec.coords,
      role: copy.role,
      startDate: '2026-01',
      endDate: '2026-01',
      yearOnly: true,
      summary: copy.summary,
      seoTitle: copy.seoTitle ?? copy.name,
      seoDescription:
        copy.summary.length <= 155
          ? copy.summary
          : copy.summary.slice(0, copy.summary.lastIndexOf('.', 154) + 1),
      detail: copy.detail,
      stack: spec.stack,
      shots: [],
      docs: [],
    }
  })
}

export function getDemoSlugs(): string[] {
  return SPECS.map((spec) => spec.slug)
}
