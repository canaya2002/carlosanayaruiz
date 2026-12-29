import type { Locale } from './types'

/**
 * Cursos que IMPARTE Carlos. No confundir con `data/courses.ts`, que son los
 * certificados que él tomó.
 *
 * Todo está en preparación: aquí no hay fechas, precios ni plataformas, y no
 * se enlaza ninguna hasta que exista la primera subida real.
 */

export const TEACHING_STATUS = 'coming-soon' as const

export interface CourseModule {
  id: string
  title: string
  summary: string
  practice: string
  topics: string[]
}

type L = [string, string]

const MODULES: readonly { id: string; title: L; summary: L; practice: L; topics: [string[], string[]] }[] = [
  {
    id: 'criterio',
    title: ['Elegir qué automatizar', 'Choosing what to automate'],
    summary: [
      'Antes de escribir código: entender el proceso, medir dónde duele y decidir qué no conviene tocar.',
      'Before writing code: understand the process, find where it hurts and decide what to leave alone.',
    ],
    practice: ['Un diagnóstico escrito de un proceso propio.', 'A written diagnosis of a process of your own.'],
    topics: [['Mapa del proceso', 'Priorización', 'Entorno de Python'], ['Process map', 'Prioritising', 'Python setup']],
  },
  {
    id: 'datos',
    title: ['Python para el trabajo diario', 'Python for everyday work'],
    summary: [
      'Hojas de cálculo, CSV, PDFs, correo y carpetas, con reglas que dan el mismo resultado cada vez.',
      'Spreadsheets, CSV, PDFs, email and folders, with rules that give the same result every time.',
    ],
    practice: ['Un reporte que se arma solo a partir de archivos desordenados.', 'A report that builds itself from messy files.'],
    topics: [['Excel y CSV', 'PDFs y correo', 'Orden de archivos'], ['Excel and CSV', 'PDFs and email', 'File organisation']],
  },
  {
    id: 'integraciones',
    title: ['Conectar tus herramientas', 'Connecting your tools'],
    summary: [
      'APIs, webhooks y tareas programadas para que la información deje de copiarse a mano.',
      'APIs, webhooks and scheduled jobs so information stops being copied by hand.',
    ],
    practice: ['Un conector entre dos sistemas, con reintentos.', 'A connector between two systems, with retries.'],
    topics: [['APIs y webhooks', 'Colas y tareas', 'Bases ligeras'], ['APIs and webhooks', 'Queues and jobs', 'Lightweight databases']],
  },
  {
    id: 'ia',
    title: ['IA con control', 'AI under control'],
    summary: [
      'Modelos de lenguaje para leer y clasificar documentos, con salidas verificables y aprobación humana donde importa.',
      'Language models to read and classify documents, with checkable outputs and human approval where it matters.',
    ],
    practice: ['Un flujo que extrae datos de documentos y marca lo dudoso.', 'A flow that extracts data from documents and flags the doubtful cases.'],
    topics: [['Salidas estructuradas', 'Búsqueda y RAG', 'Agentes con aprobación'], ['Structured outputs', 'Search and RAG', 'Agents with approval']],
  },
  {
    id: 'produccion',
    title: ['Ponerlo en producción', 'Running it in production'],
    summary: [
      'Que corra sin ti delante: validación, bitácoras, alertas, seguridad y control de gasto.',
      'Running without you watching: validation, logs, alerts, security and spend control.',
    ],
    practice: ['Tu automatización desplegada, que avisa cuando falla.', 'Your automation deployed, alerting you when it fails.'],
    topics: [['Bitácoras y alertas', 'Seguridad y costos', 'Despliegue'], ['Logs and alerts', 'Security and cost', 'Deployment']],
  },
]

export function getCourseModules(locale: Locale): CourseModule[] {
  const i = locale === 'en' ? 1 : 0
  return MODULES.map((m) => ({
    id: m.id,
    title: m.title[i],
    summary: m.summary[i],
    practice: m.practice[i],
    topics: m.topics[i],
  }))
}

export function getTeachingCourse(locale: Locale) {
  return locale === 'en'
    ? {
        name: 'Python and automation in production',
        description:
          'Practical training in Python, integrations and applied AI to automate business processes and keep them running. In preparation.',
      }
    : {
        name: 'Python y automatización en producción',
        description:
          'Formación práctica en Python, integraciones e IA aplicada para automatizar procesos de empresa y mantenerlos funcionando. En preparación.',
      }
}
