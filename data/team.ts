/**
 * Los cuatro integrantes del equipo, empezando por Carlos.
 * Las empresas previas de los directores SÍ se publican.
 * Las de Carlos, NO (regla de marca).
 */

export interface TeamMember {
  slug: string
  name: string
  role: { es: string; en: string }
  jobTitle: string
  since: { es: string; en: string }
  place: { es: string; en: string }
  focus: { es: string; en: string }
  bio: { es: string; en: string }
  formation?: { es: string; en: string }
  certs?: readonly string[]
  recognitions?: readonly {
    title: string
    detail: { es: string; en: string }
  }[]
  background?: readonly string[]
  specialties: readonly string[]
  domain?: readonly string[]
  image: string
  width: number
  height: number
}

export const TEAM: readonly TeamMember[] = [
  {
    slug: 'carlos-anaya-ruiz',
    name: 'Carlos Anaya Ruiz',
    role: {
      es: 'Fundador · Director General',
      en: 'Founder · General Director',
    },
    jobTitle: 'Founder & General Director',
    since: { es: 'Desde mayo de 2024', en: 'Since May 2024' },
    place: { es: 'Ciudad de México', en: 'Mexico City' },
    focus: {
      es: 'Lidera personalmente arquitectura, alcance y entrega.',
      en: 'Personally leads architecture, scope, and delivery.',
    },
    bio: {
      es: 'Lidera personalmente arquitectura, alcance y entrega. 40 proyectos, 25 empresas, más de USD 150K facturados.',
      en: 'Personally leads architecture, scope, and delivery. 40 projects, 25 companies, over USD 150K billed.',
    },
    formation: {
      es: 'Ingeniería en Tecnologías Computacionales y Especialidad en Ciberseguridad — Tecnológico de Monterrey (2019–2025)',
      en: 'Computer Science Engineering and Cybersecurity Specialization — Tecnológico de Monterrey (2019–2025)',
    },
    certs: ['PMP', 'Scrum Master', 'CCNA (Cisco)', 'AI Applied to Business'],
    recognitions: [
      {
        title: 'AuraScope',
        detail: {
          es: 'NASA International Space Apps Challenge, oct. 2024',
          en: 'NASA International Space Apps Challenge, Oct 2024',
        },
      },
      {
        title: 'LogiRoute AI',
        detail: {
          es: '1.ᵉʳ lugar hackathon Tecnológico de Monterrey, abr. 2022',
          en: '1st place hackathon Tecnológico de Monterrey, Apr 2022',
        },
      },
    ],
    specialties: [
      'Arquitectura de software',
      'Gestión de proyectos',
      'SEO técnico',
      'Core Web Vitals',
    ],
    domain: [
      'Python',
      'TypeScript',
      'Next.js',
      'React',
      'FastAPI',
      'Claude API & Agent SDK',
      'Supabase/PostgreSQL (RLS)',
      'AWS',
      'Vercel',
      'Docker',
      'SEO técnico',
      'Core Web Vitals',
    ],
    image: '/carlos-anaya-ruiz-estudio-hd.webp',
    width: 851,
    height: 1417,
  },
  {
    slug: 'juan-pablo-mendoza-alcazar',
    name: 'Juan Pablo Mendoza Alcázar',
    role: {
      es: 'Head of Engineering & AI',
      en: 'Head of Engineering & AI',
    },
    jobTitle: 'Head of Engineering & Artificial Intelligence',
    since: { es: 'Desde enero de 2025', en: 'Since January 2025' },
    place: { es: 'Ciudad de México · híbrido', en: 'Mexico City · hybrid' },
    focus: {
      es: 'Estrategia de ingeniería, arquitectura cloud, desarrollo de software e IA.',
      en: 'Engineering strategy, cloud architecture, software development, and AI.',
    },
    bio: {
      es: 'Estrategia de ingeniería, arquitectura cloud, desarrollo de software e inteligencia artificial de los proyectos.',
      en: 'Engineering strategy, cloud architecture, software development, and the artificial intelligence on each project.',
    },
    background: [
      'Nuvora Digital México',
      'Altavia Financial Technologies',
      'Integra Norte Software',
    ],
    specialties: [
      'Arquitectura cloud',
      'Microservicios',
      'Agentes de IA',
      'Integración de APIs',
    ],
    image: '/equipo/juan-pablo-mendoza.webp',
    width: 800,
    height: 1421,
  },
  {
    slug: 'ximena-fernanda-valdes-robles',
    name: 'Ximena Fernanda Valdés Robles',
    role: {
      es: 'Head of Growth & Marketing',
      en: 'Head of Growth & Marketing',
    },
    jobTitle: 'Head of Growth, Marketing & Digital Strategy',
    since: { es: 'Desde febrero de 2025', en: 'Since February 2025' },
    place: { es: 'Ciudad de México · híbrido', en: 'Mexico City · hybrid' },
    focus: {
      es: 'SEO, GEO, crecimiento, campañas, investigación de mercado y reputación.',
      en: 'SEO, GEO, growth, campaigns, market research, and reputation.',
    },
    bio: {
      es: 'SEO, GEO, crecimiento, campañas, investigación de mercado y reputación.',
      en: 'SEO, GEO, growth, campaigns, market research, and reputation.',
    },
    background: [
      'Braventa Commerce',
      'Lúmina Retail Group',
      'Círculo Nativo Agencia',
    ],
    specialties: [
      'SEO técnico',
      'GEO',
      'Estrategia de crecimiento B2B',
      'Analítica comercial',
    ],
    image: '/equipo/ximena-valdes.webp',
    width: 800,
    height: 1421,
  },
  {
    slug: 'jorge-alejandro-cardenas-villasenor',
    name: 'Jorge Alejandro Cárdenas Villaseñor',
    role: {
      es: 'Director de Consultoría y Operaciones',
      en: 'Director of Consulting & Operations',
    },
    jobTitle: 'Director of Technology Consulting & Operations',
    since: { es: 'Desde marzo de 2025', en: 'Since March 2025' },
    place: { es: 'Monterrey · híbrido', en: 'Monterrey · hybrid' },
    focus: {
      es: 'Transformación digital, ciberseguridad, gestión de proyectos y gobierno de TI.',
      en: 'Digital transformation, cybersecurity, project management, and IT governance.',
    },
    bio: {
      es: 'Transformación digital, ciberseguridad, gestión de proyectos y gobierno de TI.',
      en: 'Digital transformation, cybersecurity, project management, and IT governance.',
    },
    background: [
      'Vértice Empresarial MX',
      'Axionera Consulting',
      'Nortelia Industrial',
    ],
    specialties: [
      'Transformación digital',
      'Ciberseguridad',
      'Gestión de proyectos',
      'Gobierno de TI',
    ],
    image: '/equipo/jorge-cardenas.webp',
    width: 800,
    height: 1421,
  },
]

/** Backward-compatible alias for consumers that only need the directors. */
export const DIRECTORS = TEAM.filter((m) => m.slug !== 'carlos-anaya-ruiz')
