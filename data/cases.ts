/**
 * Registro de casos por giro.
 *
 * Sin nombres de empresa. El sector es la etiqueta.
 * 40 proyectos es el largo de esta lista. 25 empresas lo confirmó el dueño:
 * no se calcula a partir de los sectores, porque un mismo giro se repite.
 */

import {
  CASE_GROUPS,
  CASE_PROJECTS,
} from './case-register'

export {
  CASE_GROUPS,
  CASE_PROJECTS,
  projectAnchor,
  sectorBySlug,
  sectorPath,
} from './case-register'
export type { Bilingual, CaseGroup, CaseProject } from './case-register'

export const COMPANY_COUNT = 25

export type ArtKind =
  | 'payments'
  | 'erp'
  | 'hr'
  | 'invoice'
  | 'logistics'
  | 'insurance'
  | 'chat'
  | 'contract'
  | 'education'
  | 'expenses'

interface Line {
  es: string
  en: string
}

export interface FeaturedCase {
  id: string
  art: ArtKind
  year: Line
  sector: Line
  challenge: Line
  built: Line
  stack: readonly string[]
}

export const FEATURED_CASES: readonly FeaturedCase[] = [
  {
    id: 'fintech',
    art: 'payments',
    year: { es: '2025', en: '2025' },
    sector: { es: 'Plataforma fintech de pagos', en: 'Fintech payments platform' },
    challenge: {
      es: 'Pagos, estados y conciliación no corrían en el mismo flujo.',
      en: 'Payments, statuses, and reconciliation did not run in one flow.',
    },
    built: {
      es: 'Integración de pagos, recepción de webhooks, gestión de estados y conciliación transaccional.',
      en: 'Payment integration, webhook intake, status handling, and transaction reconciliation.',
    },
    stack: ['TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'erp',
    art: 'erp',
    year: { es: '2024', en: '2024' },
    sector: { es: 'Software ERP para pymes', en: 'ERP software for small businesses' },
    challenge: {
      es: 'Inventario, compras y almacén no se hablaban entre sí.',
      en: 'Inventory, purchasing, and the warehouse did not talk to each other.',
    },
    built: {
      es: 'Portal de inventarios, órdenes de compra y movimientos de almacén conectado por APIs.',
      en: 'An inventory portal, purchase orders, and warehouse movements connected through APIs.',
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'hr',
    art: 'hr',
    year: { es: '2024', en: '2024' },
    sector: { es: 'Software de recursos humanos', en: 'Human resources software' },
    challenge: {
      es: 'Expedientes y autorizaciones corrían en papel y en correo.',
      en: 'Files and approvals ran on paper and in email.',
    },
    built: {
      es: 'Expedientes digitales de empleados con formularios dinámicos y autorizaciones jerárquicas; flujos de aprobación y reportes de nómina.',
      en: 'Digital employee files with dynamic forms and hierarchical approvals; approval flows and payroll reports.',
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'cfdi',
    art: 'invoice',
    year: { es: '2024', en: '2024' },
    sector: { es: 'Plataforma de facturación electrónica', en: 'Electronic invoicing platform' },
    challenge: {
      es: 'Emitir y dar seguimiento a un CFDI dependía de trabajo manual.',
      en: 'Issuing and tracking a CFDI depended on manual work.',
    },
    built: {
      es: 'Emisión, consulta y seguimiento automatizado de CFDI con validación y manejo de errores.',
      en: 'Automated CFDI issue, lookup, and tracking, with validation and error handling.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: 'shipping',
    art: 'logistics',
    year: { es: '2025', en: '2025' },
    sector: { es: 'Plataforma logística de envíos', en: 'Shipping logistics platform' },
    challenge: {
      es: 'Las solicitudes de envío y el aviso de entrega se hacían a mano.',
      en: 'Shipment requests and delivery notices were done by hand.',
    },
    built: {
      es: 'Automatización de solicitudes de envío, estados por webhooks y notificaciones de entrega.',
      en: 'Automated shipment requests, status updates by webhook, and delivery notifications.',
    },
    stack: ['Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'insurance',
    art: 'insurance',
    year: { es: '2025', en: '2025' },
    sector: { es: 'Aseguradora digital', en: 'Digital insurer' },
    challenge: {
      es: 'Los expedientes llegaban como documentos sin clasificar.',
      en: 'Case files arrived as unclassified documents.',
    },
    built: {
      es: 'Clasificación de documentos, extracción de campos y priorización de expedientes con IA.',
      en: 'Document classification, field extraction, and case prioritization with AI.',
    },
    stack: ['Python', 'LLM APIs', 'OCR'],
  },
  {
    id: 'whatsapp',
    art: 'chat',
    year: { es: '2025–2026', en: '2025–2026' },
    sector: { es: 'CRM de ventas por WhatsApp', en: 'WhatsApp sales CRM' },
    challenge: {
      es: 'Las conversaciones de ventas estaban repartidas y sin un primer filtro.',
      en: 'Sales conversations were scattered, with no first filter.',
    },
    built: {
      es: 'Panel unificado de conversaciones y agente con IA que califica prospectos y pasa a asesores humanos.',
      en: 'A single conversation panel and an AI agent that qualifies leads and hands them to human advisors.',
    },
    stack: ['Next.js', 'React', 'LLM APIs'],
  },
  {
    id: 'legaltech',
    art: 'contract',
    year: { es: '2025', en: '2025' },
    sector: { es: 'Firma electrónica / legaltech', en: 'E-signature / legaltech' },
    challenge: {
      es: 'Generar, aprobar y seguir un contrato no era un solo flujo.',
      en: 'Drafting, approving, and tracking a contract was not one flow.',
    },
    built: {
      es: 'Flujos de generación, aprobación y seguimiento de contratos.',
      en: 'Flows to generate, approve, and track contracts.',
    },
    stack: ['TypeScript', 'Next.js', 'PostgreSQL'],
  },
  {
    id: 'education',
    art: 'education',
    year: { es: '2025–2026', en: '2025–2026' },
    sector: { es: 'Plataforma educativa', en: 'Education platform' },
    challenge: {
      es: 'El módulo no medía participación ni respondía con contenido controlado.',
      en: 'The module did not measure participation or answer from controlled content.',
    },
    built: {
      es: 'Módulo de experiencia con React, métricas de participación y asistente con respuestas de contenido validado.',
      en: 'An experience module in React, participation metrics, and an assistant that answers from validated content.',
    },
    stack: ['React', 'Next.js', 'LLM APIs'],
  },
  {
    id: 'expenses',
    art: 'expenses',
    year: { es: '2025–2026', en: '2025–2026' },
    sector: { es: 'Gastos corporativos / finanzas', en: 'Corporate expenses / finance' },
    challenge: {
      es: 'La conciliación de gastos y las desviaciones se veían tarde.',
      en: 'Expense reconciliation and deviations showed up late.',
    },
    built: {
      es: 'Conciliación automatizada de gastos y panel financiero con alertas de desviación.',
      en: 'Automated expense reconciliation and a finance panel with deviation alerts.',
    },
    stack: ['TypeScript', 'Python', 'PostgreSQL'],
  },
]

if (CASE_PROJECTS.length !== 40) {
  throw new Error(`El registro de casos tiene ${CASE_PROJECTS.length}, se esperaban 40.`)
}

const GROUP_SIZES = [9, 9, 8, 6, 5, 3] as const
CASE_GROUPS.forEach((group, index) => {
  if (group.projects.length !== GROUP_SIZES[index]) {
    throw new Error(
      `El grupo ${group.id} tiene ${group.projects.length}, se esperaban ${GROUP_SIZES[index]}.`
    )
  }
  for (const project of group.projects) {
    if (!project.outcome.es.startsWith('Estimado:')) {
      throw new Error(`El proyecto ${project.n} no marca el resultado como estimado.`)
    }
    if (!project.outcome.en.startsWith('Estimated:')) {
      throw new Error(`Project ${project.n} does not mark the outcome as estimated.`)
    }
  }
})
