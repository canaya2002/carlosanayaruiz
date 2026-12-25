import type { Locale, Localized } from './types'

export interface ServicePolicy {
  id: string
  number: string
  title: Localized<string>
  detail: Localized<string>
}

export interface ExecutiveQuote {
  id: string
  text: Localized<string>
  author: string
  role: Localized<string>
}

/**
 * Políticas oficiales de servicio y posicionamiento de firma con equipo.
 * Aprobadas por Carlos Anaya Ruiz (19-dic-2026) como fuente única para
 * páginas visibles (ES/EN), datos estructurados JSON-LD y /llms.txt.
 */
export const SERVICE_POLICIES: readonly ServicePolicy[] = [
  {
    id: 'firm-with-team',
    number: '01',
    title: {
      es: 'Firma con equipo, no operación unipersonal',
      en: 'Engineering firm with a team, not a one-person operation',
    },
    detail: {
      es: 'Respaldo técnico y continuidad operativa con equipo de desarrollo y dirección técnica compartida, para ejecutar proyectos críticos sin depender de una sola persona.',
      en: 'Technical backing and operational continuity with a development team and shared technical leadership, so mission-critical projects never depend on a single person.',
    },
  },
  {
    id: 'direct-ceo-involvement',
    number: '02',
    title: {
      es: 'Diagnóstico a cargo de Project Managers',
      en: 'Diagnosis led by Senior Project Managers',
    },
    detail: {
      es: 'Las sesiones de diagnóstico y descubrimiento las atiende uno de nuestros Project Managers. Carlos Anaya Ruiz, fundador y director, permanece al frente de la firma y del estándar de cada proyecto.',
      en: 'Diagnostic and discovery sessions are led by one of our Senior Project Managers. Carlos Anaya Ruiz, founder and CEO, remains at the helm of the firm and of the standard on every project.',
    },
  },
  {
    id: 'dedicated-account-executive',
    number: '03',
    title: {
      es: 'Ejecutivo de Cuenta dedicado (atención humana de primera mano)',
      en: 'Dedicated Account Executive (direct human attention)',
    },
    detail: {
      es: 'Cada proyecto cuenta con un responsable asignado para comunicación directa, avances claros y resolución ágil, sin chatbots, sin filtros burocráticos ni procesos lentos.',
      en: 'Every project has an assigned Account Executive for direct communication, clear progress updates, and agile problem-solving — no chatbots, no bureaucratic filters, and no slow ticketing queues.',
    },
  },
  {
    id: 'single-quality-standard',
    number: '04',
    title: {
      es: 'Estándar único de calidad',
      en: 'One engineering quality standard',
    },
    detail: {
      es: 'Misma arquitectura, documentación, control de calidad y entrega en producción sin importar el tamaño de la empresa.',
      en: 'The same architecture, documentation, quality control, and production delivery whether you are a 20-person SMB or a large enterprise.',
    },
  },
] as const

export const EXECUTIVE_QUOTES: readonly ExecutiveQuote[] = [
  {
    id: 'ceo-reachable',
    text: {
      es: '«Un director general no es intocable. Como es mi firma, conozco lo que pasa desde la operación hasta la dirección, y me involucro personalmente en cada proyecto que entregamos.»',
      en: '“A CEO shouldn’t be unreachable. Because this is my firm, I know what happens from day-to-day operations to executive direction, and I get personally involved in every project we deliver.”',
    },
    author: 'Carlos Anaya Ruiz',
    role: {
      es: 'Fundador y Director General (CEO)',
      en: 'Founder & CEO',
    },
  },
  {
    id: 'human-account-executive',
    text: {
      es: '«Con nosotros no te atiende un chatbot ni un ticket sin dueño: cada cliente tiene un Ejecutivo de Cuenta dedicado y línea directa conmigo.»',
      en: '“With us, you are never handed off to a chatbot or an unowned support ticket: every client has a dedicated Account Executive and a direct line to me.”',
    },
    author: 'Carlos Anaya Ruiz',
    role: {
      es: 'Fundador y Director General (CEO)',
      en: 'Founder & CEO',
    },
  },
  {
    id: 'same-engineering-standard',
    text: {
      es: '«Para nosotros no hay clientes chicos ni grandes; una empresa de 20 personas y una corporación reciben exactamente la misma ingeniería y el mismo estándar de calidad.»',
      en: '“To us, there are no small or big clients; a 20-person company and a large enterprise receive the exact same engineering and the exact same quality standard.”',
    },
    author: 'Carlos Anaya Ruiz',
    role: {
      es: 'Fundador y Director General (CEO)',
      en: 'Founder & CEO',
    },
  },
  {
    id: 'name-on-the-door',
    text: {
      es: '«Somos una firma de ingeniería con equipo detrás, pero con la cercanía y el compromiso personal de quien pone su propio nombre en la puerta.»',
      en: '“We are an engineering firm backed by a full team, with the closeness and personal commitment of someone who puts his own name on the door.”',
    },
    author: 'Carlos Anaya Ruiz',
    role: {
      es: 'Fundador y Director General (CEO)',
      en: 'Founder & CEO',
    },
  },
] as const

export function getServicePolicies(locale: Locale) {
  return SERVICE_POLICIES.map((p) => ({
    id: p.id,
    number: p.number,
    title: p.title[locale],
    detail: p.detail[locale],
  }))
}

export function getExecutiveQuotes(locale: Locale) {
  return EXECUTIVE_QUOTES.map((q) => ({
    id: q.id,
    text: q.text[locale],
    author: q.author,
    role: q.role[locale],
  }))
}
