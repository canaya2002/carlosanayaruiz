/**
 * Cómo trabajo, especialidades y el ejemplo de ahorro.
 * El ejemplo está rotulado como ejemplo: no es un resultado de un cliente.
 */

export const WORK_PHASES = [
  {
    es: {
      title: 'Diagnóstico y levantamiento de requerimientos',
      detail:
        'Entrevistas, análisis del proceso actual, costos e indicadores de éxito.',
    },
    en: {
      title: 'Diagnosis and requirements',
      detail:
        'Interviews, a look at the current process, costs, and success indicators.',
    },
  },
  {
    es: {
      title: 'Diseño de arquitectura y planeación',
      detail:
        'Tecnología, componentes, estimación, riesgos, presupuesto y backlog.',
    },
    en: {
      title: 'Architecture and planning',
      detail:
        'Technology, components, estimate, risks, budget, and backlog.',
    },
  },
  {
    es: {
      title: 'Desarrollo y automatización',
      detail: 'Scrum, APIs, funcionalidades, pruebas y entregas incrementales.',
    },
    en: {
      title: 'Development and automation',
      detail: 'Scrum, APIs, features, tests, and incremental releases.',
    },
  },
  {
    es: {
      title: 'Implementación, seguridad y calidad',
      detail:
        'Validación, permisos, pruebas de integración, despliegues controlados, monitoreo y documentación.',
    },
    en: {
      title: 'Implementation, security, and quality',
      detail:
        'Validation, permissions, integration tests, controlled deploys, monitoring, and documentation.',
    },
  },
  {
    es: {
      title: 'Medición y mejora continua',
      detail: 'KPI, costos, desempeño y retroalimentación.',
    },
    en: {
      title: 'Measurement and continuous improvement',
      detail: 'KPIs, costs, performance, and feedback.',
    },
  },
] as const

/** SEO queda penúltimo, no al frente. El menú sigue encabezado por portales, tableros y automatizaciones. */
export const SPECIALTIES = [
  {
    es: {
      title: 'Desarrollo de software empresarial',
      detail: 'Portales y sistemas que un equipo usa en su operación.',
    },
    en: {
      title: 'Enterprise software',
      detail: 'Portals and systems a team uses in daily operations.',
    },
  },
  {
    es: {
      title: 'Automatización de procesos',
      detail: 'Flujos que hoy se hacen a mano, conectados a lo que ya existe.',
    },
    en: {
      title: 'Process automation',
      detail: 'Flows done by hand today, connected to what already exists.',
    },
  },
  {
    es: {
      title: 'Inteligencia artificial aplicada',
      detail: 'Clasificación, extracción y asistentes con contenido controlado.',
    },
    en: {
      title: 'Applied artificial intelligence',
      detail: 'Classification, extraction, and assistants with controlled content.',
    },
  },
  {
    es: {
      title: 'Infraestructura cloud y DevOps',
      detail: 'Contenedores, despliegues, secretos, monitoreo y respaldos.',
    },
    en: {
      title: 'Cloud infrastructure and DevOps',
      detail: 'Containers, deploys, secrets, monitoring, and backups.',
    },
  },
  {
    es: {
      title: 'SEO técnico y adquisición digital',
      detail: 'Indexación, rendimiento y la base técnica de la adquisición.',
    },
    en: {
      title: 'Technical SEO and digital acquisition',
      detail: 'Indexing, performance, and the technical base of acquisition.',
    },
  },
  {
    es: {
      title: 'Inteligencia de negocios y analítica',
      detail: 'Tableros de indicadores a partir de los datos que ya tienes.',
    },
    en: {
      title: 'Business intelligence and analytics',
      detail: 'Indicator boards built from data you already have.',
    },
  },
] as const

export const INDUSTRY_STRIP = [
  { es: 'Distribuidores', en: 'Distributors', href: '/distribuidores' },
  { es: 'Construcción', en: 'Construction', href: '/construccion' },
  { es: 'Manufactura', en: 'Manufacturing', href: '/manufactura' },
  { es: 'Logística', en: 'Logistics', href: '/logistica' },
  { es: 'Servicios profesionales', en: 'Professional services', href: '/servicios-profesionales' },
  { es: 'Despachos contables', en: 'Accounting firms', href: '/despachos-contables' },
  { es: 'Salud', en: 'Health', href: '/salud' },
  { es: 'Fintech', en: 'Fintech' },
  { es: 'Recursos humanos', en: 'Human resources' },
  { es: 'ERP y facturación', en: 'ERP and invoicing', href: '/integraciones-api-erp' },
  { es: 'E-commerce', en: 'E-commerce' },
  { es: 'Educación', en: 'Education' },
] as const

/**
 * Ejemplo ilustrativo, no un ahorro medido de un cliente.
 * Vive en /precios, rotulado «Ejemplo».
 */
export const SAVINGS_EXAMPLE = {
  es: {
    label: 'Ejemplo',
    title: 'Ejemplo de cálculo de ahorro',
    body: 'Si una automatización libera 250 horas al mes y cada hora cuesta USD 15, son USD 45,000 al año de capacidad liberada. El ahorro real se confirma midiendo que el gasto baje y descontando el mantenimiento.',
  },
  en: {
    label: 'Example',
    title: 'Sample savings calculation',
    body: 'If an automation frees 250 hours a month and each hour costs USD 15, that is USD 45,000 a year of freed capacity. The real saving is confirmed by measuring that spend goes down, and by subtracting maintenance.',
  },
} as const
