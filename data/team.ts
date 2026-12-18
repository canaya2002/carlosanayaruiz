/**
 * Directores publicados. Los títulos son los que dio Carlos, en inglés,
 * porque así están el cargo y el esquema. Las bios no incluyen empleos
 * anteriores: la regla de marca no nombra empleadores, ni de Carlos ni
 * de quien trabaja con él.
 */

export interface Director {
  slug: string
  name: string
  jobTitle: string
  since: { es: string; en: string }
  place: { es: string; en: string }
  focus: { es: string; en: string }
  image: string
  width: number
  height: number
  knowsAbout: readonly string[]
}

export const DIRECTORS: readonly Director[] = [
  {
    slug: 'juan-pablo-mendoza-alcazar',
    name: 'Juan Pablo Mendoza Alcázar',
    jobTitle: 'Head of Engineering & Artificial Intelligence',
    since: { es: 'Desde enero de 2025', en: 'Since January 2025' },
    place: { es: 'Ciudad de México · híbrido', en: 'Mexico City · hybrid' },
    focus: {
      es: 'Estrategia de ingeniería, desarrollo de software e inteligencia artificial de los proyectos.',
      en: 'Engineering strategy, software development, and the artificial intelligence on each project.',
    },
    image: '/equipo/juan-pablo-mendoza.webp',
    width: 800,
    height: 1421,
    knowsAbout: ['Arquitectura cloud', 'Microservicios', 'Agentes de IA', 'Integración de APIs'],
  },
  {
    slug: 'ximena-fernanda-valdes-robles',
    name: 'Ximena Fernanda Valdés Robles',
    jobTitle: 'Head of Growth, Marketing & Digital Strategy',
    since: { es: 'Desde febrero de 2025', en: 'Since February 2025' },
    place: { es: 'Ciudad de México · híbrido', en: 'Mexico City · hybrid' },
    focus: {
      es: 'SEO, GEO, crecimiento, campañas, investigación de mercado y reputación.',
      en: 'SEO, GEO, growth, campaigns, market research, and reputation.',
    },
    image: '/equipo/ximena-valdes.webp',
    width: 800,
    height: 1421,
    knowsAbout: ['SEO', 'GEO', 'Estrategia de crecimiento', 'Analítica comercial'],
  },
  {
    slug: 'jorge-alejandro-cardenas-villasenor',
    name: 'Jorge Alejandro Cárdenas Villaseñor',
    jobTitle: 'Director of Technology Consulting & Operations',
    since: { es: 'Desde marzo de 2025', en: 'Since March 2025' },
    place: { es: 'Monterrey · híbrido', en: 'Monterrey · hybrid' },
    focus: {
      es: 'Transformación digital, ciberseguridad, gestión de proyectos y gobierno de TI.',
      en: 'Digital transformation, cybersecurity, project management, and IT governance.',
    },
    image: '/equipo/jorge-cardenas.webp',
    width: 800,
    height: 1421,
    knowsAbout: ['Transformación digital', 'Ciberseguridad', 'Gestión de proyectos', 'Gobierno de TI'],
  },
]
