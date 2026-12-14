import { forLocale, type Localized, type Locale, type YearMonth } from './types'

/** Stable, locale-independent keys. Used as React keys and schema identifiers. */
export type ExperienceId =
  | 'independiente'
  | 'inmigracion-manager'
  | 'inmigracion-dev'
  | 'multinacional-sde'
  | 'naviera-it'
  | 'multinacional-practicas'

/** ISO 3166-1 alpha-2 for the countries in this record. */
export type WorkCountry = 'MX' | 'US'

/**
 * A role is either finished (it has an end date and is not current) or ongoing
 * (no end date, and current). Modelling it as a union makes the third,
 * contradictory state — `current: true` next to a filled `endDate` — impossible
 * to write, which is the kind of inconsistency that leaks straight into JSON-LD.
 */
export type EmploymentPeriod =
  | { startDate: YearMonth; endDate: YearMonth; current: false }
  | { startDate: YearMonth; endDate: null; current: true }

interface ExperienceRecord {
  id: ExperienceId
  company: string
  position: string
  /** Localised display label for the place of work. */
  location: string
  /** Locale-independent country, for schema and filtering. */
  country: WorkCountry
  description: string
  highlights: string[]
  technologies?: string[]
  /**
   * The CV gives a year and no month. `startDate` is still `YYYY-MM` so the
   * axis can place the bar (January of that year, the earliest the year
   * allows). The label prints the year only — see `formatShortDate`.
   */
  yearOnly?: boolean
}

export type Experience = ExperienceRecord & EmploymentPeriod

/**
 * Source of truth: the CV Carlos sent (December 2026).
 *
 * Not on that CV, and therefore not here: Master Loyalty Group, and the
 * Power BI / Product Owner bullets that used to sit under the SDE II role.
 * PMP and Scrum Master are credentials he confirmed; they are not rows here.
 * Those contradicted the SDE II line and are not in the CV.
 *
 * The consultancy overlaps the immigration-firm and SDE II dates. The CV says
 * "2024 – Presente", so both are true at once and the timeline shows the
 * overlap instead of hiding it.
 */
const experienceData: Localized<Experience[]> = {
  es: [
    {
      id: 'independiente',
      company: 'Carlos Anaya Ruiz — consultora de software',
      position: 'Fundador; dirige cada proyecto',
      location: 'Ciudad de México (remoto)',
      country: 'MX',
      startDate: '2024-01',
      endDate: null,
      current: true,
      yearOnly: true,
      description:
        'Automatización, IA y SEO técnico para pymes. Desde 2024; desde dic 2026, de tiempo completo.',
      highlights: [
        'Trabajo posicionamiento orgánico para pymes (legal, e-commerce, salud, tecnología y servicios) y automatizo auditorías sobre Search Console y GA4',
        'Automatizo auditorías, reportes y dashboards en tiempo real sobre Search Console, GA4 y DataForSEO',
        'Opero un pipeline que genera y programa 100 publicaciones con copy e imágenes de IA vía la API de Metricool',
      ],
      technologies: [
        'Python',
        'Next.js',
        'Search Console',
        'GA4',
        'DataForSEO',
      ],
    },
    {
      id: 'inmigracion-manager',
      company: 'Despacho de inmigración en EE. UU.',
      position: 'Software Development Manager',
      location: 'Ciudad de México',
      country: 'MX',
      startDate: '2025-10',
      endDate: '2026-12',
      current: false,
      description:
        'Responsable de la infraestructura digital de la firma de inmigración (sitio, sistemas internos, nube, datos, SEO e IA) y de los proyectos de desarrollo, gestionados con Scrum. Ascendido desde Software Developer en menos de cuatro meses.',
      highlights: [
        'Automatización de flujos, optimización de infraestructura y eliminación de procesos redundantes en la operación de la firma',
        'Lideré la automatización legal con IA: el intake genera borradores de briefs, apelaciones, motions y memos para revisión del equipo legal',
        'Diseñé el generador de peticiones de habeas corpus y el kit de motions para corte de inmigración, editables por el equipo legal sin programar',
        'Unifiqué las herramientas en un portal con Claude API, SSO de Microsoft Entra ID y el sistema interno de casos',
        'El pipeline de PACER archiva más de 500 documentos de corte por semana y monitorea 117 expedientes activos en 6 distritos federales',
        'Construí Norah, asistente interno con reglas anti-alucinación, y reemplacé Recall.ai con un sistema propio de inteligencia de reuniones',
        'Audité AWS (24 servicios, 8 regiones), encontré la causa de un alza de 44 % en la factura y validé la migración a MySQL 8.4 con menos de 3 minutos de inactividad',
        'Llevé «abogado de inmigración» de la página 4 a la página 1 de Google y el tráfico orgánico subió 51 %',
        'Reconstruí el sitio de la firma en Next.js, TypeScript y Supabase, y construí una plataforma de captación por WhatsApp',
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Supabase',
        'Claude API',
        'AWS',
        'Python',
      ],
    },
    {
      id: 'inmigracion-dev',
      company: 'Despacho de inmigración en EE. UU.',
      position: 'Software Developer',
      location: 'Ciudad de México',
      country: 'MX',
      startDate: '2025-06',
      endDate: '2025-10',
      current: false,
      description:
        'Desarrollo en la firma de inmigración, antes del ascenso a Software Development Manager.',
      highlights: [],
    },
    {
      id: 'multinacional-sde',
      company: 'Empresa tecnológica multinacional',
      position: 'Software Development Engineer II',
      location: 'Ciudad de México',
      country: 'MX',
      startDate: '2023-11',
      endDate: '2025-04',
      current: false,
      description:
        'Diseño, desarrollo y mantenimiento de sistemas distribuidos a gran escala, con foco en alta disponibilidad y rendimiento.',
      highlights: [
        'Participé en diseño de sistemas, code reviews y optimización de rendimiento con equipos multidisciplinarios',
      ],
      technologies: ['Java', 'Python', 'AWS', 'TypeScript'],
    },
    {
      id: 'naviera-it',
      company: 'Naviera internacional',
      position: 'Gerente Nacional de TI',
      location: 'Ciudad de México',
      country: 'MX',
      startDate: '2021-02',
      endDate: '2022-08',
      current: false,
      description:
        'Dirección de las operaciones de TI en México: desarrollo de software, infraestructura y seguridad de la información.',
      highlights: [
        'Alineé la planeación de TI con los objetivos comerciales y gestioné presupuestos, equipos y prioridades técnicas',
      ],
    },
    {
      id: 'multinacional-practicas',
      company: 'Multinacional de tecnología y consultoría',
      position: 'Prácticas profesionales en TI',
      location: 'Ciudad de México',
      country: 'MX',
      startDate: '2020-04',
      endDate: '2020-10',
      current: false,
      description:
        'Soporte técnico local y remoto a operaciones en Perú, Brasil y Chile, e implementación de mejoras de sistemas para la operación en Latinoamérica.',
      highlights: [],
    },
  ],
  en: [
    {
      id: 'independiente',
      company: 'Carlos Anaya Ruiz — software consultancy',
      position: 'Founder; leads every project',
      location: 'Mexico City (remote)',
      country: 'MX',
      startDate: '2024-01',
      endDate: null,
      current: true,
      yearOnly: true,
      description:
        'Automation, AI, and technical SEO for small and mid-size businesses. Since 2024; full-time since Dec 2026.',
      highlights: [
        'I work on organic search for small businesses (legal, e-commerce, health, technology, and services) and automate audits on Search Console and GA4',
        'I automate audits, reports, and live dashboards on Search Console, GA4, and DataForSEO',
        'I operate a pipeline that generates and schedules 100 posts, with AI copy and images, through the Metricool API',
      ],
      technologies: [
        'Python',
        'Next.js',
        'Search Console',
        'GA4',
        'DataForSEO',
      ],
    },
    {
      id: 'inmigracion-manager',
      company: 'US immigration law firm',
      position: 'Software Development Manager',
      location: 'Mexico City',
      country: 'MX',
      startDate: '2025-10',
      endDate: '2026-12',
      current: false,
      description:
        "Responsible for the immigration firm's digital infrastructure (site, internal systems, cloud, data, SEO, and AI) and for the development projects, run with Scrum. Promoted from Software Developer in under four months.",
      highlights: [
        'Workflow automation, infrastructure changes, and removing redundant processes in the firm’s operation',
        'Led the legal AI automation program: intake data produces drafts of briefs, appeals, motions, and memos for the legal team to review',
        'Designed the habeas corpus petition generator and the immigration-court motions kit, which the legal team edits without writing code',
        'Unified the legal tools into one portal with the Claude API, Microsoft Entra ID SSO, and the internal case system',
        'The PACER pipeline files 500+ court documents a week and monitors 117 active cases across 6 federal districts',
        'Built Norah, an internal assistant with anti-hallucination rules, and replaced Recall.ai with an in-house meeting-intelligence system',
        'Audited AWS (24 services, 8 regions), found the cause of a 44% bill increase, and validated the move to MySQL 8.4 with under 3 minutes of downtime',
        'Moved “immigration lawyer” from page 4 to page 1 on Google and organic traffic rose 51%',
        "Rebuilt the firm's site in Next.js, TypeScript, and Supabase, and built a WhatsApp lead platform",
      ],
      technologies: [
        'Next.js',
        'TypeScript',
        'Supabase',
        'Claude API',
        'AWS',
        'Python',
      ],
    },
    {
      id: 'inmigracion-dev',
      company: 'US immigration law firm',
      position: 'Software Developer',
      location: 'Mexico City',
      country: 'MX',
      startDate: '2025-06',
      endDate: '2025-10',
      current: false,
      description:
        'Development at the immigration firm, before the promotion to Software Development Manager.',
      highlights: [],
    },
    {
      id: 'multinacional-sde',
      company: 'Empresa tecnológica multinacional',
      position: 'Software Development Engineer II',
      location: 'Mexico City',
      country: 'MX',
      startDate: '2023-11',
      endDate: '2025-04',
      current: false,
      description:
        'Designed, built, and maintained large-scale distributed systems, focused on availability and performance.',
      highlights: [
        'Took part in system design, code review, and performance work with multidisciplinary teams',
      ],
      technologies: ['Java', 'Python', 'AWS', 'TypeScript'],
    },
    {
      id: 'naviera-it',
      company: 'International shipping line',
      position: 'National IT Manager',
      location: 'Mexico City',
      country: 'MX',
      startDate: '2021-02',
      endDate: '2022-08',
      current: false,
      description:
        'Ran IT operations in Mexico: software development, infrastructure, and information security.',
      highlights: [
        'Aligned IT planning with commercial goals and managed budgets, teams, and technical priorities',
      ],
    },
    {
      id: 'multinacional-practicas',
      company: 'Global technology and consulting company',
      position: 'IT internship',
      location: 'Mexico City',
      country: 'MX',
      startDate: '2020-04',
      endDate: '2020-10',
      current: false,
      description:
        'Local and remote technical support for operations in Peru, Brazil, and Chile, and system improvements for the Latin America operation.',
      highlights: [],
    },
  ],
}

export function getExperiences(locale: Locale): Experience[] {
  return forLocale(experienceData, locale)
}
