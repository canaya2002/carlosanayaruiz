import type { Locale } from '@/data/types'

/**
 * Published prices Carlos approved. Amounts are MXN, before VAT.
 * "desde" is a floor, not a quote. Nothing here is a client result.
 */
export type PriceId =
  | 'first'
  | 'automation'
  | 'dashboard'
  | 'portal'
  | 'support'

export interface Price {
  id: PriceId
  amount: number
  /** Monthly retainer. The others are a single project. */
  monthly?: boolean
  /** Closed price. The card does not say "desde" / "from". */
  fixed?: boolean
  es: { name: string; detail: string }
  en: { name: string; detail: string }
}

export const PRICES: readonly Price[] = [
  {
    id: 'first',
    amount: 0,
    es: {
      name: 'Primera versión',
      detail:
        'Un proceso, alcance por escrito, 5 días hábiles, máximo 2 en paralelo.',
    },
    en: {
      name: 'First version',
      detail:
        'One process, scope in writing, 5 business days, at most 2 running at the same time.',
    },
  },
  {
    id: 'automation',
    amount: 15000,
    es: {
      name: 'Automatización de un proceso',
      detail: 'Un flujo que hoy se hace a mano, conectado a lo que ya usas.',
    },
    en: {
      name: 'Automating one process',
      detail: 'One flow that is done by hand today, connected to what you already use.',
    },
  },
  {
    id: 'dashboard',
    amount: 25000,
    es: {
      name: 'Tablero de indicadores',
      detail: 'Las cifras que ya tienes, en una sola lectura, con exportación.',
    },
    en: {
      name: 'KPI dashboard',
      detail: 'The figures you already have, in one reading, with an export.',
    },
  },
  {
    id: 'portal',
    amount: 45000,
    es: {
      name: 'Portal de clientes o cotizador en línea',
      detail: 'El cliente ve su estado, o arma una cotización, sin una llamada.',
    },
    en: {
      name: 'Client portal or online quote tool',
      detail: 'The client sees their status, or builds a quote, without a call.',
    },
  },
  {
    id: 'support',
    amount: 2500,
    monthly: true,
    es: {
      name: 'Soporte mensual',
      detail: 'Cambios pequeños y el sistema que ya está en marcha.',
    },
    en: {
      name: 'Monthly support',
      detail: 'Small changes, and the system that is already running.',
    },
  },
]

export function priceById(id: PriceId): Price {
  const price = PRICES.find((row) => row.id === id)
  if (!price) throw new Error(`missing price ${id}`)
  return price
}

/** $15,000 — es-MX grouping, no currency symbol games. */
export function formatAmount(amount: number): string {
  return `$${new Intl.NumberFormat('es-MX').format(amount)}`
}

export function priceLabel(price: Price, locale: Locale): string {
  const money = formatAmount(price.amount)
  if (price.amount === 0) return `${money} MXN`
  if (price.fixed) {
    return locale === 'en' ? `${money} MXN + VAT` : `${money} MXN + IVA`
  }
  if (price.monthly) {
    return locale === 'en'
      ? `from ${money} MXN / month`
      : `desde ${money} MXN/mes`
  }
  return locale === 'en'
    ? `from ${money} MXN + VAT`
    : `desde ${money} MXN + IVA`
}

export const PRICE_ANCHOR = {
  es: 'La primera versión de un portal se ve funcionando antes de pagar nada. Si sigues, el precio parte de lo publicado en esta página, por escrito y antes de empezar.',
  en: 'You see the first version of a portal working before you pay anything. If you continue, the price starts from what this page publishes, in writing and before anyone starts.',
} as const

export const PRICE_TRICK = {
  es: {
    question: '¿Cuál es el truco?',
    answer:
      'La primera versión es gratis para que veas el trabajo, no para engancharte. Pagas solo si decides seguir. El alcance se escribe antes de empezar: un proceso, cinco días hábiles, y no más de dos de esas versiones a la vez. Si no sigue, te quedas con lo que viste y no hay una factura escondida.',
  },
  en: {
    question: 'What is the catch?',
    answer:
      'The first version is free so you can see the work, not so you are locked in. You pay only if you decide to continue. The scope is written before anyone starts: one process, five business days, and no more than two of those versions at once. If you stop, you keep what you saw and there is no hidden invoice.',
  },
} as const

/**
 * Paquetes con alcance acotado. `price` solo aparece donde ya hay un precio
 * publicado en PRICES; el resto se cotiza cerrado y por escrito. No escribir
 * aquí un monto que Carlos no haya aprobado.
 */
export interface OfferPackage {
  id: string
  price?: PriceId
  href: '/diagnostico' | '/dashboards' | '/soluciones/portal-pedidos-cobranza-distribuidoras' | '/automatizacion-ia' | '/contacto' | '/seo-tecnico'
  es: { name: string; time: string; detail: string }
  en: { name: string; time: string; detail: string }
}

export const PACKAGES: readonly OfferPackage[] = [
  {
    id: 'diagnostico',
    href: '/diagnostico',
    es: {
      name: 'Diagnóstico de Automatización',
      time: '1 semana',
      detail: 'Mapa del proceso actual, arquitectura propuesta y lista priorizada de lo que conviene automatizar primero.',
    },
    en: {
      name: 'Automation Diagnostic',
      time: '1 week',
      detail: 'A map of the current process, a proposed architecture, and a ranked list of what to automate first.',
    },
  },
  {
    id: 'excel-tablero',
    price: 'dashboard',
    href: '/dashboards',
    es: {
      name: 'De Excel a Tablero Ejecutivo',
      time: '15 días',
      detail: 'Tus hojas y sistemas conectados a un tablero con los indicadores que dirección revisa, con exportación.',
    },
    en: {
      name: 'From Excel to Executive Dashboard',
      time: '15 days',
      detail: 'Your spreadsheets and systems connected to one dashboard with the KPIs leadership reviews, with an export.',
    },
  },
  {
    id: 'portal-b2b',
    price: 'portal',
    href: '/soluciones/portal-pedidos-cobranza-distribuidoras',
    es: {
      name: 'Portal B2B',
      time: 'Por hitos',
      detail: 'Clientes o distribuidores consultan pedidos, facturas y estatus en línea, con permisos por usuario.',
    },
    en: {
      name: 'B2B Portal',
      time: 'By milestone',
      detail: 'Customers or distributors check orders, invoices, and status online, with per-user permissions.',
    },
  },
  {
    id: 'integracion',
    href: '/automatizacion-ia',
    es: {
      name: 'Integración ERP + WhatsApp Business + CRM',
      time: 'Por hitos',
      detail: 'Cobranza y seguimiento conectados entre los sistemas que tu equipo ya usa, con registro de cada envío.',
    },
    en: {
      name: 'ERP + WhatsApp Business + CRM Integration',
      time: 'By milestone',
      detail: 'Collections and follow-up connected across the systems your team already uses, with a log of every message.',
    },
  },
  {
    id: 'copiloto',
    href: '/automatizacion-ia',
    es: {
      name: 'Copiloto Privado de IA',
      time: 'Por hitos',
      detail: 'Respuestas sobre tus documentos internos, con la fuente citada y acceso según los permisos de cada persona.',
    },
    en: {
      name: 'Private AI Copilot',
      time: 'By milestone',
      detail: 'Answers drawn from your internal documents, with the source cited and access based on each person’s permissions.',
    },
  },
  {
    id: 'soporte',
    price: 'support',
    href: '/contacto',
    es: {
      name: 'Evolución y Soporte Continuo',
      time: 'Mensual',
      detail: 'Mantenimiento, cambios pequeños y mejoras priorizadas sobre el sistema que ya está en marcha.',
    },
    en: {
      name: 'Ongoing Evolution and Support',
      time: 'Monthly',
      detail: 'Maintenance, small changes, and prioritized improvements on the system already running.',
    },
  },
  {
    id: 'sprint-seo',
    href: '/seo-tecnico',
    es: {
      name: 'Sprint de SEO Técnico',
      time: '10 días',
      detail: 'Auditoría de rastreo, indexación y velocidad, con las correcciones prioritarias aplicadas en tu sitio.',
    },
    en: {
      name: 'Technical SEO Sprint',
      time: '10 days',
      detail: 'An audit of crawling, indexing, and speed, with the priority fixes applied to your site.',
    },
  },
  {
    id: 'taller',
    href: '/contacto',
    es: {
      name: 'Taller In-Company de Python e IA',
      time: 'A la medida',
      detail: 'Práctica con casos de finanzas y operaciones, usando archivos y tareas parecidos a los de tu equipo.',
    },
    en: {
      name: 'In-Company Python and AI Workshop',
      time: 'Tailored',
      detail: 'Hands-on practice with finance and operations cases, using files and tasks close to your team’s own.',
    },
  },
]

/** Paquetes en inglés para Estados Unidos. Se cotizan en USD, por escrito. */
export const NEARSHORE_PACKAGES = [
  {
    id: 'ai-workflow-audit',
    name: 'AI Workflow Audit',
    detail: 'We map one workflow, flag where AI helps and where plain code is enough, and hand over a ranked plan.',
    deliverable: 'Written report and target architecture',
  },
  {
    id: 'fastapi-mvp',
    name: 'FastAPI MVP',
    detail: 'A working Python API for one use case, with authentication, automated tests, and documented endpoints.',
    deliverable: 'Deployed API and source code in your repository',
  },
  {
    id: 'data-pipeline-sprint',
    name: 'Data Pipeline Sprint',
    detail: 'One pipeline from source to destination, with validation, scheduling, and alerts when a load fails.',
    deliverable: 'Running pipeline and an operations runbook',
  },
] as const

/** Las tres opciones que lleva toda cotización. */
export const QUOTE_OPTIONS = [
  {
    id: 'esencial',
    es: { name: 'Esencial', fit: 'Un proceso y un equipo', scope: 'Resuelve el problema principal con las integraciones indispensables.' },
    en: { name: 'Essential', fit: 'One process, one team', scope: 'Solves the main problem with only the integrations it needs.' },
  },
  {
    id: 'escala',
    es: { name: 'Escala', fit: 'Varias áreas o sucursales', scope: 'Suma roles, más integraciones, tableros y acompañamiento en la adopción.' },
    en: { name: 'Scale', fit: 'Several departments or branches', scope: 'Adds roles, more integrations, dashboards, and support during adoption.' },
  },
  {
    id: 'corporativo',
    es: { name: 'Corporativo', fit: 'Operación con requisitos de TI, compras o auditoría', scope: 'Suma bitácoras, ambientes separados, documentación de seguridad y niveles de servicio acordados.' },
    en: { name: 'Corporate', fit: 'IT, procurement, or audit requirements', scope: 'Adds audit logs, separate environments, security documentation, and agreed service levels.' },
  },
] as const

export const MILESTONE_GUARANTEE = {
  es: {
    title: 'Garantía de claridad por hitos',
    body: 'Cada semana recibes un avance que puedes abrir y comparar con el alcance escrito. Trabajamos con Scrum para las entregas y con prácticas PMP para alcance, riesgos y cambios. Un hito se cierra cuando lo revisas y lo aceptas.',
  },
  en: {
    title: 'Milestone clarity guarantee',
    body: 'Every week you receive progress you can open and check against the written scope. We use Scrum for delivery and PMP practices for scope, risk, and change. A milestone closes when you review it and accept it.',
  },
} as const

export type IndustryId =
  | 'distribuidores'
  | 'construccion'
  | 'manufactura'
  | 'logistica'
  | 'servicios-profesionales'
  | 'despachos-contables'
  | 'salud'

export interface IndustryCopy {
  name: string
  title: string
  /** Título SEO completo (≤60, sin plantilla). Ausente: «{title} | Carlos Anaya Ruiz». */
  seoTitle?: string
  description: string
  pains: string[]
  builds: { name: string; detail: string }[]
  /** Demo slugs. Concepts, labeled as such on the page. */
  demos: string[]
  prices: PriceId[]
  faq: { question: string; answer: string }[]
}

export interface Industry {
  id: IndustryId
  route:
    | 'distribuidores'
    | 'construccion'
    | 'manufactura'
    | 'logistica'
    | 'serviciosProfesionales'
    | 'despachosContables'
    | 'salud'
  plate: 'board' | 'portal' | 'flow'
  es: IndustryCopy
  en: IndustryCopy
}

export const INDUSTRIES: readonly Industry[] = [
  {
    id: 'distribuidores',
    route: 'distribuidores',
    plate: 'board',
    es: {
      name: 'Distribuidores',
      title: 'Software para distribuidoras',
      seoTitle: 'Software y portal de pedidos para distribuidoras',
      description:
        'Para una distribuidora que cotiza por cliente, reparte desde más de un almacén y cierra el mes contra el ERP o contra Excel.',
      pains: [
        'El precio de lista no es el precio del cliente, y la cotización sale de una hoja que solo una persona sabe usar.',
        'El almacén y el pedido viven en dos lugares, y el faltante se descubre cuando el camión ya salió.',
        'La factura y lo que se embarcó se concilian a mano al cierre.',
      ],
      builds: [
        {
          name: 'Cotizador por cliente',
          detail:
            'Una lista de precios que cambia según el cliente, con el total visible antes de mandar el pedido.',
        },
        {
          name: 'Portal del pedido',
          detail:
            'El cliente ve qué está surtido y qué sigue pendiente, sin pedir el estado por teléfono.',
        },
        {
          name: 'Alerta de mínimo',
          detail:
            'El inventario avisa cuando una pieza baja del mínimo, por sucursal.',
        },
        {
          name: 'Cruce con Excel, CONTPAQi u Odoo',
          detail:
            'Lo embarcado contra lo facturado, leyendo el archivo o el sistema que ya tienen. WhatsApp Business API solo si el aviso al cliente ya sale por ahí: es una integración, no un canal para escribirme.',
        },
      ],
      demos: ['demo-guadalajara-restaurante'],
      prices: ['first', 'portal', 'automation', 'dashboard'],
      faq: [
        {
          question: '¿Portal de pedidos B2B o tienda en línea?',
          answer:
            'Una tienda en línea vende al público con un precio para todos. Un portal de pedidos B2B le muestra a cada cliente su lista de precios, su crédito y su historial, y manda el pedido directo al sistema que ya llevas. Si vendes a negocios con precio por cliente, conviene el portal.',
        },
        {
          question: '¿Se conecta con CONTPAQi, SAP Business One u Odoo?',
          answer:
            'Sí, cuando el sistema permite leer y escribir datos por su API o su SDK, según la versión que tengas. Si tu versión no lo permite, se usa un archivo programado, y uno de nuestros Project Managers te lo dice desde la primera llamada.',
        },
        {
          question: '¿Cuánto cuesta un portal de pedidos para distribuidora?',
          answer:
            'Un portal de clientes o cotizador en línea parte de $45,000 MXN más IVA. Antes ves una primera versión sin costo con tu propio catálogo, en 5 días hábiles.',
        },
        {
          question: '¿Reemplaza al ERP?',
          answer:
            'No. El cotizador y el portal se sientan delante de Excel, CONTPAQi u Odoo. El sistema que ya lleva la contabilidad se queda.',
        },
        {
          question: '¿La primera versión incluye todas las sucursales?',
          answer:
            'No. La primera versión es un proceso: por ejemplo el cotizador de un almacén, o la alerta de un mínimo. El resto se escribe si decides seguir.',
        },
      ],
    },
    en: {
      name: 'Distributors',
      title: 'Software for distributors',
      description:
        'For a distributor that prices by customer, ships from more than one warehouse, and closes the month against an ERP or against Excel.',
      pains: [
        'The list price is not the customer’s price, and the quote lives in a spreadsheet only one person can use.',
        'The warehouse and the order live in two places, and a shortage shows up after the truck has left.',
        'The invoice and what was shipped are matched by hand at month end.',
      ],
      builds: [
        {
          name: 'Quote tool by customer',
          detail:
            'A price list that changes with the customer, with the total visible before the order goes out.',
        },
        {
          name: 'Order portal',
          detail:
            'The customer sees what is filled and what is still open, without asking for a status by phone.',
        },
        {
          name: 'Minimum-stock alert',
          detail: 'Inventory flags a part when it drops under the minimum, per branch.',
        },
        {
          name: 'Match against Excel, CONTPAQi, or Odoo',
          detail:
            'What shipped against what was invoiced, reading the file or the system they already run. The WhatsApp Business API only if that notice already goes out there: it is an integration, not a way to reach me.',
        },
      ],
      demos: ['demo-guadalajara-restaurante'],
      prices: ['first', 'portal', 'automation', 'dashboard'],
      faq: [
        {
          question: 'Does this replace the ERP?',
          answer:
            'No. The quote tool and the portal sit in front of Excel, CONTPAQi, or Odoo. The system that already keeps the books stays.',
        },
        {
          question: 'Does the first version cover every branch?',
          answer:
            'No. The first version is one process: the quote tool for one warehouse, or the alert for one minimum. The rest is written only if you continue.',
        },
      ],
    },
  },
  {
    id: 'construccion',
    route: 'construccion',
    plate: 'portal',
    es: {
      name: 'Construcción',
      title: 'Software para constructoras',
      seoTitle: 'Software para constructoras a la medida | Carlos Anaya Ruiz',
      description:
        'Para una constructora que cotiza por partida, tiene varias obras abiertas y le manda el estado al cliente por mensajes sueltos.',
      pains: [
        'La cotización de una obra se arma en una hoja y se vuelve a teclear cuando cambia una cantidad.',
        'El cliente pregunta “¿cómo va?” y la respuesta está en el chat de quien visitó la obra.',
        'Las obras abiertas no se leen juntas: cada residente tiene su propio archivo.',
      ],
      builds: [
        {
          name: 'Cotizador por partidas',
          detail: 'Cantidades, precio y total de una obra, en un solo documento que se puede volver a abrir.',
        },
        {
          name: 'Portal de la obra',
          detail: 'El cliente ve el avance que se escribió, no una cadena de mensajes.',
        },
        {
          name: 'Tablero de obras abiertas',
          detail: 'Qué está en curso, qué está parado y qué vence esta semana.',
        },
        {
          name: 'Documentos en un solo lugar',
          detail:
            'Planos, estimaciones y fotos dejan el chat y entran a la obra. Si el aviso sale por la API de WhatsApp Business, es el canal del cliente, no el mío.',
        },
      ],
      demos: ['demo-phoenix-obra'],
      prices: ['first', 'portal', 'dashboard'],
      faq: [
        {
          question: '¿El residente puede capturar el avance desde el celular?',
          answer:
            'Sí. Es una aplicación web: el residente sube el avance y las fotos desde la obra y la oficina lo ve en el tablero, sin instalar nada.',
        },
        {
          question: '¿Incluye el presupuesto de obra completo?',
          answer:
            'La primera versión es un proceso: el cotizador de una obra tipo, o el portal de una obra. Un presupuesto de todas las partidas de la empresa es otro alcance, y se escribe aparte.',
        },
      ],
    },
    en: {
      name: 'Construction',
      title: 'Software for builders',
      description:
        'For a construction company that quotes by line item, has several jobs open, and sends status to the client as loose messages.',
      pains: [
        'A job quote is built in a spreadsheet and typed again when a quantity changes.',
        'The client asks how it is going, and the answer is in the chat of whoever visited the site.',
        'Open jobs are not readable together: each site lead has their own file.',
      ],
      builds: [
        {
          name: 'Quote by line item',
          detail: 'Quantities, price, and total for one job, in a document that can be opened again.',
        },
        {
          name: 'Job portal',
          detail: 'The client sees the progress that was written down, not a thread of messages.',
        },
        {
          name: 'Open-jobs board',
          detail: 'What is moving, what is stuck, and what is due this week.',
        },
        {
          name: 'Documents in one place',
          detail:
            'Drawings, estimates, and photos leave the chat and land on the job. If a notice goes out through the WhatsApp Business API, that is the client’s channel, not mine.',
        },
      ],
      demos: ['demo-phoenix-obra'],
      prices: ['first', 'portal', 'dashboard'],
      faq: [
        {
          question: 'Does this include a full company estimate?',
          answer:
            'The first version is one process: the quote tool for one typical job, or the portal for one job. A full estimate across the company is a different scope, and it is written separately.',
        },
      ],
    },
  },
  {
    id: 'manufactura',
    route: 'manufactura',
    plate: 'flow',
    es: {
      name: 'Manufactura',
      title: 'Software para manufactura',
      seoTitle: 'Software para manufactura a la medida | Carlos Anaya Ruiz',
      description:
        'Para una planta chica que sigue la orden en una libreta y se entera del faltante cuando la línea ya paró.',
      pains: [
        'La orden de producción y la existencia no se ven al mismo tiempo.',
        'Lo que salió hoy se cuenta al final del turno, en una hoja.',
        'El pedido del cliente y lo que la planta puede entregar no están en el mismo lugar.',
      ],
      builds: [
        {
          name: 'Tablero de lo que está en proceso',
          detail: 'Qué orden está en piso, qué va tarde y qué ya salió.',
        },
        {
          name: 'Mínimos de insumo',
          detail: 'Un aviso cuando un material baja de la línea que la planta ya definió.',
        },
        {
          name: 'Lectura del día',
          detail: 'Lo producido en el turno, sin esperar al cierre para teclearlo.',
        },
        {
          name: 'Puente con Excel u Odoo',
          detail: 'Las órdenes que ya viven ahí se leen; no se vuelven a capturar.',
        },
      ],
      demos: ['demo-guadalajara-restaurante'],
      prices: ['first', 'dashboard', 'automation'],
      faq: [
        {
          question: '¿Sirve para proveedores automotrices o aeroespaciales?',
          answer:
            'Sí, para lo que vive fuera del ERP: trazabilidad de lotes, documentos de calidad por pieza, avisos de mínimos y tableros por turno. La certificación de calidad es de tu planta; el software guarda la evidencia ordenada y a la mano.',
        },
        {
          question: '¿Se conecta con el ERP de la planta?',
          answer:
            'Si el ERP permite leer órdenes y existencias por API, base de datos o una exportación programada, sí. La viabilidad se comprueba en la primera versión, sin costo.',
        },
        {
          question: '¿Es un MES?',
          answer:
            'No. Es un tablero y un aviso sobre los datos que la planta ya tiene. Un sistema de ejecución de manufactura completo es otro proyecto, y no lo prometo en la primera versión.',
        },
      ],
    },
    en: {
      name: 'Manufacturing',
      title: 'Software for manufacturing',
      description:
        'For a small plant that follows the order in a notebook and finds a shortage after the line has already stopped.',
      pains: [
        'The production order and the stock are not visible at the same time.',
        'What went out today is counted at the end of the shift, in a spreadsheet.',
        'The customer’s order and what the plant can ship are not in the same place.',
      ],
      builds: [
        {
          name: 'Board of what is in process',
          detail: 'Which order is on the floor, which one is late, and which one already left.',
        },
        {
          name: 'Material minimums',
          detail: 'A notice when a material drops under the line the plant already set.',
        },
        {
          name: 'The day’s reading',
          detail: 'What the shift produced, without waiting for close to type it in.',
        },
        {
          name: 'Bridge to Excel or Odoo',
          detail: 'Orders that already live there are read. They are not typed again.',
        },
      ],
      demos: ['demo-guadalajara-restaurante'],
      prices: ['first', 'dashboard', 'automation'],
      faq: [
        {
          question: 'Is this an MES?',
          answer:
            'No. It is a board and a notice on data the plant already has. A full manufacturing-execution system is a different project, and I do not promise it in the first version.',
        },
      ],
    },
  },
  {
    id: 'logistica',
    route: 'logistica',
    plate: 'flow',
    es: {
      name: 'Logística',
      title: 'Software para logística',
      seoTitle: 'Software para logística a la medida | Carlos Anaya Ruiz',
      description:
        'Para una empresa de reparto o de transporte que responde “¿dónde va mi carga?” desde el teléfono de quien despachó.',
      pains: [
        'El estado del envío está en la cabeza del despachador.',
        'Un retraso se entera el cliente antes que la oficina.',
        'El cierre del día es una hoja que alguien exporta a mano.',
      ],
      builds: [
        {
          name: 'Estado que el cliente abre',
          detail: 'Un portal corto: guía, última nota y si ya se entregó.',
        },
        {
          name: 'Aviso de retraso',
          detail: 'Cuando una entrega pasa la hora comprometida, alguien de la oficina lo ve.',
        },
        {
          name: 'Tablero de lo que sale hoy',
          detail: 'Las entregas del día, no la lista completa del mes.',
        },
        {
          name: 'Exportación a Excel',
          detail: 'El día cerrado sale en un archivo, para el reporte que ya piden.',
        },
      ],
      demos: ['demo-monterrey-logistica'],
      prices: ['first', 'portal', 'dashboard', 'automation'],
      faq: [
        {
          question: '¿Se conecta con mis transportistas o paqueterías?',
          answer:
            'Si el transportista publica una API de rastreo o manda archivos con los estados, sí. Si solo tiene un portal web, se evalúa en la primera versión y te digo qué se puede leer.',
        },
        {
          question: '¿Trae GPS de la flota?',
          answer:
            'No lo prometo. La primera versión es el estado y el aviso con los datos que ya capturan. Conectar un proveedor de rastreo es otro alcance, y solo si ese proveedor tiene una API que se pueda leer.',
        },
      ],
    },
    en: {
      name: 'Logistics',
      title: 'Software for logistics',
      description:
        'For a delivery or freight company that answers “where is my load?” from the phone of whoever dispatched it.',
      pains: [
        'Shipment status lives in the dispatcher’s head.',
        'The customer hears about a delay before the office does.',
        'The end of the day is a spreadsheet someone exports by hand.',
      ],
      builds: [
        {
          name: 'A status the customer can open',
          detail: 'A short portal: tracking note, last update, and whether it was delivered.',
        },
        {
          name: 'Delay notice',
          detail: 'When a delivery passes the promised time, someone in the office sees it.',
        },
        {
          name: 'Board of what leaves today',
          detail: 'Today’s deliveries, not the whole month.',
        },
        {
          name: 'Excel export',
          detail: 'The closed day comes out as a file, for the report they already ask for.',
        },
      ],
      demos: ['demo-monterrey-logistica'],
      prices: ['first', 'portal', 'dashboard', 'automation'],
      faq: [
        {
          question: 'Does this include fleet GPS?',
          answer:
            'I do not promise that. The first version is status and a notice from data they already capture. Connecting a tracking vendor is a separate scope, and only if that vendor has an API that can be read.',
        },
      ],
    },
  },
  {
    id: 'servicios-profesionales',
    route: 'serviciosProfesionales',
    plate: 'portal',
    es: {
      name: 'Servicios profesionales',
      title: 'Software para despachos contables y legales',
      seoTitle: 'Software para despachos legales y de consultoría',
      description:
        'Para un despacho —contable, legal, de arquitectura— que recibe el expediente por correo y no tiene un lugar donde el cliente vea qué falta.',
      pains: [
        'El primer contacto llega por correo y los documentos se quedan en hilos distintos.',
        'El cliente pregunta en qué va su asunto y hay que abrir tres bandejas para responder.',
        'La cotización del servicio se escribe de cero cada vez.',
      ],
      builds: [
        {
          name: 'Admisión con el documento que falta',
          detail: 'Una cola de asuntos y el papel que todavía no llegó.',
        },
        {
          name: 'Portal del cliente',
          detail: 'El estado del asunto, escrito, no reconstruido desde el correo.',
        },
        {
          name: 'Cotización del servicio',
          detail: 'Un alcance cerrado, con lo que entra y lo que no, antes de empezar.',
        },
        {
          name: 'Cruce con CONTPAQi, Odoo o Excel',
          detail:
            'La factura o el estado de cuenta que ya existe se lee desde ahí. Un aviso por la API de WhatsApp Business es opcional y es del despacho, no un teléfono mío.',
        },
      ],
      demos: ['demo-los-angeles-admision', 'demo-tijuana-contabilidad'],
      prices: ['first', 'portal', 'automation'],
      faq: [
        {
          question: '¿Sirve para un despacho contable?',
          answer:
            'Sí: un portal donde cada cliente sube sus documentos del mes y descarga sus declaraciones y sus CFDI, con el estado de su asunto escrito. Lo que pide criterio profesional se queda con tu equipo.',
        },
        {
          question: '¿Cuánto cuesta un portal para mi despacho?',
          answer:
            'Un portal de clientes parte de $45,000 MXN más IVA. Antes ves una primera versión sin costo con un asunto tipo de tu despacho, en 5 días hábiles.',
        },
        {
          question: '¿Esto es el despacho donde trabajé?',
          answer:
            'No. Los demos de esta página son conceptos. No nombran a un cliente y no son el despacho de inmigración en EE. UU. donde trabajé.',
        },
      ],
    },
    en: {
      name: 'Professional services',
      title: 'Software for professional firms',
      description:
        'For an accounting, legal, or architecture firm that receives the file by email and has nowhere for the client to see what is missing.',
      pains: [
        'The first contact arrives by email and the documents sit in separate threads.',
        'The client asks where their matter stands, and answering means opening three inboxes.',
        'The quote for the engagement is written from scratch every time.',
      ],
      builds: [
        {
          name: 'Intake with the missing document',
          detail: 'A queue of matters and the paper that has not arrived yet.',
        },
        {
          name: 'Client portal',
          detail: 'The status of the matter, written down, not reconstructed from email.',
        },
        {
          name: 'A quote for the engagement',
          detail: 'A closed scope, with what is in and what is out, before anyone starts.',
        },
        {
          name: 'A bridge to CONTPAQi, Odoo, or Excel',
          detail:
            'The invoice or the statement that already exists is read from there. A notice through the WhatsApp Business API is optional and belongs to the firm, not to a phone of mine.',
        },
      ],
      demos: ['demo-los-angeles-admision', 'demo-tijuana-contabilidad'],
      prices: ['first', 'portal', 'automation'],
      faq: [
        {
          question: 'Is this the firm where I worked?',
          answer:
            'No. The demos on this page are concepts. They name no client, and they are not the US immigration law firm where I worked.',
        },
      ],
    },
  },
  {
    id: 'despachos-contables',
    route: 'despachosContables',
    plate: 'portal',
    es: {
      name: 'Despachos contables',
      title: 'Software para despachos contables y fiscales',
      seoTitle: 'Software para despachos contables y fiscales en México',
      description:
        'Para un despacho contable o fiscal que cada mes persigue estados de cuenta, XML y constancias por correo y WhatsApp antes de poder cerrar.',
      pains: [
        'El cierre arranca tarde porque los documentos del cliente llegan en partes y por canales distintos.',
        'Los CFDI se descargan, se renombran y se cruzan contra una hoja que revisa una sola persona.',
        'El cliente pregunta si ya se presentó su declaración y alguien del equipo deja lo que está haciendo para contestar.',
      ],
      builds: [
        {
          name: 'Portal de documentos del mes',
          detail:
            'Cada cliente ve qué le falta entregar, lo sube y el despacho recibe el expediente completo en un solo lugar.',
        },
        {
          name: 'Recordatorios por obligación',
          detail:
            'Un aviso por correo o por la API de WhatsApp Business del despacho cuando se acerca la fecha y falta un documento.',
        },
        {
          name: 'Revisión de CFDI',
          detail:
            'Los XML se leen, se ordenan por emisor y periodo, y lo que no cuadra queda marcado para que lo revise un contador.',
        },
        {
          name: 'Puente con CONTPAQi, Aspel o Excel',
          detail:
            'Se lee lo que tu versión permite exportar o consultar. La contabilidad se queda en el sistema que ya usas.',
        },
      ],
      demos: ['demo-tijuana-contabilidad'],
      prices: ['first', 'portal', 'automation', 'dashboard'],
      faq: [
        {
          question: '¿Reemplaza a CONTPAQi o a Aspel?',
          answer:
            'No. La contabilidad y la nómina siguen en tu sistema. El portal ordena lo que pasa antes y después: pedir documentos, revisarlos y entregar resultados al cliente.',
        },
        {
          question: '¿Presenta declaraciones ante el SAT?',
          answer:
            'No. El software reúne, ordena y marca diferencias. El criterio fiscal y la presentación de cada declaración son del contador responsable.',
        },
        {
          question: '¿Cómo se cuida la información de mis clientes?',
          answer:
            'Cada cliente entra solo a su expediente, los permisos se definen por rol y queda registro de quién subió o abrió un documento. Para la primera versión se puede trabajar con datos de prueba o anonimizados.',
        },
        {
          question: '¿Cuánto cuesta un portal para mi despacho?',
          answer:
            'Un portal de clientes parte de $45,000 MXN más IVA. Antes ves una primera versión sin costo sobre un proceso de tu despacho, en 5 días hábiles.',
        },
        {
          question: '¿Qué incluye la primera versión?',
          answer:
            'Un proceso. Por ejemplo, la entrega de documentos del mes para un grupo pequeño de clientes. El resto se escribe en el alcance si decides seguir.',
        },
      ],
    },
    en: {
      name: 'Accounting firms',
      title: 'Software for accounting and tax firms',
      description:
        'For an accounting or tax firm in Mexico that chases bank statements, XML invoices, and tax certificates by email and WhatsApp before it can close the month.',
      pains: [
        'The close starts late because client documents arrive in pieces, through different channels.',
        'CFDI invoices are downloaded, renamed, and matched against a spreadsheet that one person checks.',
        'The client asks whether their return was filed, and someone on the team stops working to answer.',
      ],
      builds: [
        {
          name: 'Monthly document portal',
          detail:
            'Each client sees what is still missing, uploads it, and the firm gets the full file in one place.',
        },
        {
          name: 'Reminders by filing',
          detail:
            'A notice by email or through the firm’s own WhatsApp Business API when a date is close and a document is missing.',
        },
        {
          name: 'CFDI review',
          detail:
            'XML files are read and sorted by issuer and period, and anything that does not match is flagged for an accountant.',
        },
        {
          name: 'Bridge to CONTPAQi, Aspel, or Excel',
          detail:
            'It reads what your version lets you export or query. The books stay in the system you already use.',
        },
      ],
      demos: ['demo-tijuana-contabilidad'],
      prices: ['first', 'portal', 'automation', 'dashboard'],
      faq: [
        {
          question: 'Does it replace CONTPAQi or Aspel?',
          answer:
            'No. Accounting and payroll stay in your system. The portal organizes what happens before and after: requesting documents, reviewing them, and delivering results to the client.',
        },
        {
          question: 'Does it file tax returns?',
          answer:
            'No. The software gathers, sorts, and flags differences. Tax judgment and every filing belong to the accountant in charge.',
        },
        {
          question: 'How is client information protected?',
          answer:
            'Each client can open only their own file, permissions are set by role, and there is a record of who uploaded or opened a document. The first version can run on test or anonymized data.',
        },
      ],
    },
  },
  {
    id: 'salud',
    route: 'salud',
    plate: 'portal',
    es: {
      name: 'Salud',
      title: 'Software para clínicas',
      seoTitle: 'Software para clínicas a la medida | Carlos Anaya Ruiz',
      description:
        'Para una clínica o un consultorio que reparte citas, resultados y avisos entre la recepción y el teléfono.',
      pains: [
        'La cita, el resultado y el aviso no están en el mismo lugar para el paciente.',
        'La recepción confirma a mano, y quien no contesta se queda sin saber si llega.',
        'El día del consultorio se arma en una libreta.',
      ],
      builds: [
        {
          name: 'Portal del paciente',
          detail: 'La próxima cita y un estado de resultado, en una sola pantalla. Sin expediente clínico inventado.',
        },
        {
          name: 'Agenda del día',
          detail: 'Lo que la recepción ya anotó, visible para quien atiende.',
        },
        {
          name: 'Recordatorio',
          detail:
            'Un aviso de confirmación. Si sale por la API de WhatsApp Business, es la herramienta de la clínica, no un número para contactarme.',
        },
        {
          name: 'Exportación del día',
          detail: 'La agenda cerrada sale a Excel, para el reporte que ya llevan.',
        },
      ],
      demos: ['demo-houston-clinica', 'demo-queretaro-dental'],
      prices: ['first', 'portal', 'automation'],
      faq: [
        {
          question: '¿Se conecta con mi agenda actual o con WhatsApp?',
          answer:
            'Si tu agenda tiene API o exporta datos, sí. Los recordatorios por WhatsApp salen por la API oficial de WhatsApp Business, con plantillas que aprueba Meta.',
        },
        {
          question: '¿Guarda el expediente clínico?',
          answer:
            'No en la primera versión, y no lo prometo. Lo que se enseña es la cita y un estado, no un historial médico. Un expediente es otro alcance, y tiene reglas de datos que hay que escribir antes.',
        },
      ],
    },
    en: {
      name: 'Healthcare',
      title: 'Software for clinics',
      description:
        'For a clinic or a practice that splits appointments, results, and notices between the front desk and the phone.',
      pains: [
        'The appointment, the result, and the notice are not in one place for the patient.',
        'The front desk confirms by hand, and someone who does not answer never learns if they are expected.',
        'The day’s schedule is built in a notebook.',
      ],
      builds: [
        {
          name: 'Patient portal',
          detail:
            'The next appointment and a result status, on one screen. No invented medical record.',
        },
        {
          name: 'The day’s schedule',
          detail: 'What the front desk already wrote, visible to the person seeing patients.',
        },
        {
          name: 'A reminder',
          detail:
            'A confirmation notice. If it goes out through the WhatsApp Business API, that is the clinic’s tool, not a number to contact me.',
        },
        {
          name: 'Export of the day',
          detail: 'The closed schedule comes out to Excel, for the report they already keep.',
        },
      ],
      demos: ['demo-houston-clinica', 'demo-queretaro-dental'],
      prices: ['first', 'portal', 'automation'],
      faq: [
        {
          question: 'Does this store the medical record?',
          answer:
            'Not in the first version, and I do not promise it. What is shown is the appointment and a status, not a chart. A medical record is a different scope, and it has data rules that have to be written first.',
        },
      ],
    },
  },
]

export function industryById(id: IndustryId): Industry {
  const row = INDUSTRIES.find((item) => item.id === id)
  if (!row) throw new Error(`missing industry ${id}`)
  return row
}
