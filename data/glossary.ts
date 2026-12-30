import type { Localized } from './types'
import type { StaticPathname } from '@/i18n/routing'

export interface GlossaryTerm {
  id: string
  term: string
  question: Localized<string>
  definition: Localized<string>
  example: Localized<string>
  link: { href: StaticPathname; label: Localized<string> }
}

/** Orden alfabético. La pregunta y la definición alimentan también el FAQPage. */
export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'api',
    term: 'API',
    question: { es: '¿Qué es una API?', en: 'What is an API?' },
    definition: {
      es: 'Una API es el conjunto de reglas con el que un sistema pide datos o acciones a otro. Define qué se puede solicitar, en qué formato y con qué permisos.',
      en: 'An API is the set of rules one system uses to request data or actions from another. It defines what can be requested, in which format, and with which permissions.',
    },
    example: {
      es: 'Tu tienda en línea consulta existencias en el ERP antes de confirmar un pedido.',
      en: 'Your online store checks stock in the ERP before confirming an order.',
    },
    link: { href: '/desarrollo-web', label: { es: 'Desarrollo de software a la medida', en: 'Custom software development' } },
  },
  {
    id: 'cfdi',
    term: 'CFDI',
    question: { es: '¿Qué es un CFDI?', en: 'What is a CFDI?' },
    definition: {
      es: 'El CFDI es el Comprobante Fiscal Digital por Internet, la factura electrónica de México. Es un archivo XML con estructura definida por el SAT y certificado mediante timbrado. La versión vigente es la 4.0.',
      en: 'A CFDI is Mexico’s electronic invoice (Comprobante Fiscal Digital por Internet). It is an XML file structured to the tax authority’s specification and certified with a digital stamp. The current version is 4.0.',
    },
    example: {
      es: 'Un proceso lee los XML recibidos, extrae los importes y los compara con las órdenes de compra.',
      en: 'A process reads incoming XML files, extracts the amounts, and compares them with purchase orders.',
    },
    link: { href: '/herramientas/cfdi-a-excel', label: { es: 'Convertir CFDI a Excel', en: 'Convert CFDI to Excel' } },
  },
  {
    id: 'crm',
    term: 'CRM',
    question: { es: '¿Qué es un CRM?', en: 'What is a CRM?' },
    definition: {
      es: 'Un CRM es el sistema donde se registran prospectos, clientes, conversaciones y oportunidades de venta. Permite saber en qué etapa va cada negociación y quién le da seguimiento.',
      en: 'A CRM is the system that records leads, customers, conversations, and sales opportunities. It shows the stage of each deal and who is following up.',
    },
    example: {
      es: 'Un mensaje de WhatsApp crea el prospecto y asigna la tarea a una persona de ventas.',
      en: 'A WhatsApp message creates the lead and assigns the task to someone in sales.',
    },
    link: { href: '/automatizacion-ia', label: { es: 'Automatización de procesos', en: 'Process automation' } },
  },
  {
    id: 'dashboard',
    term: 'Dashboard',
    question: { es: '¿Qué es un dashboard?', en: 'What is a dashboard?' },
    definition: {
      es: 'Un dashboard, o tablero, reúne en una pantalla los indicadores que alguien necesita para decidir. Los datos llegan desde los sistemas de origen y se actualizan con una frecuencia definida.',
      en: 'A dashboard puts the indicators someone needs to make a decision on one screen. Data arrives from the source systems and refreshes on a set schedule.',
    },
    example: {
      es: 'Dirección revisa ventas, cartera vencida e inventario sin pedir tres reportes.',
      en: 'Leadership reviews sales, overdue accounts, and inventory without requesting three reports.',
    },
    link: { href: '/dashboards', label: { es: 'Tableros ejecutivos', en: 'Executive dashboards' } },
  },
  {
    id: 'erp',
    term: 'ERP',
    question: { es: '¿Qué es un ERP?', en: 'What is an ERP?' },
    definition: {
      es: 'Un ERP es el sistema central que registra las operaciones de la empresa: compras, ventas, inventario, contabilidad y, en algunos casos, producción o nómina.',
      en: 'An ERP is the central system that records a company’s operations: purchasing, sales, inventory, accounting, and sometimes production or payroll.',
    },
    example: {
      es: 'SAP Business One, Odoo y CONTPAQi Comercial cubren parte o la totalidad de esas funciones.',
      en: 'SAP Business One, Odoo, and CONTPAQi Comercial cover some or all of those functions.',
    },
    link: { href: '/distribuidores', label: { es: 'Integración para distribuidoras', en: 'Integration for distributors' } },
  },
  {
    id: 'etl',
    term: 'ETL',
    question: { es: '¿Qué es un ETL?', en: 'What is ETL?' },
    definition: {
      es: 'ETL significa extraer, transformar y cargar. Es el proceso que toma datos de varias fuentes, los limpia y unifica, y los deja listos en un destino para analizarlos.',
      en: 'ETL stands for extract, transform, load. It takes data from several sources, cleans and unifies it, and places it in a destination ready for analysis.',
    },
    example: {
      es: 'Cada noche se juntan las ventas de cinco sucursales con el mismo catálogo de productos.',
      en: 'Every night, sales from five branches are combined under the same product catalog.',
    },
    link: { href: '/dashboards', label: { es: 'Datos para tableros', en: 'Data for dashboards' } },
  },
  {
    id: 'fastapi',
    term: 'FastAPI',
    question: { es: '¿Qué es FastAPI?', en: 'What is FastAPI?' },
    definition: {
      es: 'FastAPI es un framework de Python de código abierto para construir API. Valida los datos de entrada a partir de los tipos declarados y genera documentación interactiva de forma automática.',
      en: 'FastAPI is an open-source Python framework for building APIs. It validates incoming data from declared types and generates interactive documentation automatically.',
    },
    example: {
      es: 'Un servicio recibe una solicitud de cotización, calcula el precio y responde al portal.',
      en: 'A service receives a quote request, calculates the price, and responds to the portal.',
    },
    link: { href: '/automatizacion-ia', label: { es: 'Automatización con Python', en: 'Automation with Python' } },
  },
  {
    id: 'nearshore-cst',
    term: 'Nearshore CST',
    question: { es: '¿Qué significa nearshore CST?', en: 'What does nearshore CST mean?' },
    definition: {
      es: 'Nearshore es contratar un equipo en un país cercano. CST se refiere al horario del centro. Ciudad de México usa UTC−6 todo el año: coincide con Texas y Chicago en invierno y queda una hora atrás durante su horario de verano.',
      en: 'Nearshore means hiring a team in a nearby country. CST refers to Central Standard Time. Mexico City stays on UTC−6 all year: it matches Texas and Chicago in winter and is one hour behind during their daylight saving time.',
    },
    example: {
      es: 'Una empresa en Dallas revisa avances con el equipo de Ciudad de México durante su propia jornada.',
      en: 'A company in Dallas reviews progress with the Mexico City team during its own working day.',
    },
    link: { href: '/precios', label: { es: 'Paquetes y precios', en: 'Nearshore packages in USD' } },
  },
  {
    id: 'rag',
    term: 'RAG',
    question: { es: '¿Qué es RAG?', en: 'What is RAG?' },
    definition: {
      es: 'RAG, o generación aumentada por recuperación, es una técnica de IA que busca primero en tus documentos y después redacta la respuesta con lo que encontró. Permite citar la fuente, aunque la respuesta todavía requiere revisión en temas delicados.',
      en: 'RAG, or retrieval-augmented generation, is an AI technique that searches your documents first and then writes an answer from what it found. It can cite the source, although answers on sensitive topics still need review.',
    },
    example: {
      es: 'Recursos Humanos pregunta por una política y recibe la respuesta con el enlace al documento.',
      en: 'HR asks about a policy and receives the answer with a link to the document.',
    },
    link: { href: '/automatizacion-ia', label: { es: 'IA sobre documentos internos', en: 'AI over internal documents' } },
  },
  {
    id: 'webhook',
    term: 'Webhook',
    question: { es: '¿Qué es un webhook?', en: 'What is a webhook?' },
    definition: {
      es: 'Un webhook es un aviso automático que un sistema envía a otro en cuanto ocurre un evento. Evita preguntar cada pocos minutos si hubo cambios.',
      en: 'A webhook is an automatic notice one system sends to another as soon as an event happens. It removes the need to check for changes every few minutes.',
    },
    example: {
      es: 'La pasarela confirma un pago y el pedido cambia de estado en ese momento.',
      en: 'The payment gateway confirms a payment and the order status changes right away.',
    },
    link: { href: '/automatizacion-ia', label: { es: 'Conectar sistemas', en: 'Connect systems' } },
  },
]
