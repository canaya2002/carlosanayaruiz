import { NAP, SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants'
import {
  cefrProficiency,
  forLocale,
  type CefrLevel,
  type Localized,
  type Locale,
} from './types'

export interface Language {
  name: string
  /** Locale-independent band. The union is the source of truth for the level. */
  cefr: CefrLevel
  /** Whether this is a first language. Distinct from the CEFR band. */
  native: boolean
  /** Localised label shown next to the meter, e.g. `Nativo (C2)`. */
  level: string
  /** 0–100 meter value. Always derived from `cefr` via `cefrProficiency`. */
  proficiency: number
}

export interface PersonalInfo {
  name: string
  title: string
  /** From NAP. Never hard-code — see `lib/constants.ts`. */
  email: string
  /** E.164, for `tel:` hrefs and schema. */
  phone: string
  /** Human-readable phone, for display. */
  phoneDisplay: string
  location: string
  /** Long bio. Paragraphs are separated by a blank line and split on render. */
  summary: string
  /** One or two sentences, for cards, footers, and meta descriptions. */
  shortBio: string
  seoTagline: string
  linkedin: string
  /** Both GitHub accounts, primary first. Sourced from SOCIAL_LINKS. */
  github: readonly string[]
  website: string
  certsDriveLink: string
  languages: Language[]
}

/**
 * Identity fields are pulled from the single sources of truth rather than
 * retyped here: NAP for contact details, SOCIAL_LINKS for profile URLs,
 * SITE_CONFIG for the canonical origin. That is deliberate — a duplicated
 * email or phone number is how a site ends up with inconsistent NAP, which
 * is the most common local-SEO defect there is.
 */
const identity = {
  name: NAP.name,
  email: NAP.email,
  phone: NAP.phone,
  phoneDisplay: NAP.phoneDisplay,
  linkedin: SOCIAL_LINKS.linkedin,
  github: [SOCIAL_LINKS.github] as const,
  website: SITE_CONFIG.url,
  certsDriveLink: SOCIAL_LINKS.certsDrive,
} as const

const personalData: Localized<PersonalInfo> = {
  es: {
    ...identity,
    title: 'Fundador · Carlos Anaya Ruiz, consultora de software',
    location: `Ciudad de México · Remoto (GMT-6)`,
    summary: `Egresado de Ingeniería del Tecnológico de Monterrey (especialidad en Ciberseguridad). Fundador de Carlos Anaya Ruiz, consultora de software: software, portales de clientes y automatizaciones a la medida para pymes de cualquier país. Dirijo personalmente cada proyecto, y la primera versión se construye sin costo sobre el proceso del cliente, en 5 días hábiles.

Ex Software Development Engineer II en una empresa tecnológica multinacional y ex Gerente Nacional de TI en una naviera internacional. En un despacho de inmigración en EE. UU. dirigí la infraestructura digital y la automatización legal con IA.`,
    shortBio:
      'Consultora de software desde CDMX, con clientes en cualquier país. Software a la medida, portales y automatización para pymes. Carlos dirige cada proyecto. La primera versión, sin costo, en 5 días hábiles.',
    seoTagline:
      'Software a la medida · Portales · Automatización para pymes · Python · Next.js',
    languages: [
      { name: 'Español', cefr: 'C2', native: true, level: 'Nativo (C2)', proficiency: cefrProficiency('C2') },
      { name: 'Inglés', cefr: 'C1', native: false, level: 'Profesional (C1 – TOEFL 92)', proficiency: cefrProficiency('C1') },
      { name: 'Francés', cefr: 'A2', native: false, level: 'Principiante (A2)', proficiency: cefrProficiency('A2') },
    ],
  },
  en: {
    ...identity,
    title: 'Founder · Carlos Anaya Ruiz, software consultancy',
    location: `Mexico City · Remote (GMT-6)`,
    summary: `Engineering graduate of Tecnológico de Monterrey (Cybersecurity specialty). Founder of Carlos Anaya Ruiz, a software consultancy: custom software, client portals, and automations for small and mid-size businesses in any country. I personally lead every project, and the first version is built at no cost on the client's own process, in 5 business days.

Formerly a Software Development Engineer II at a multinational technology company and National IT Manager at an international shipping line. At a US immigration law firm I led the digital infrastructure and the legal AI automation.`,
    shortBio:
      'Software consultancy based in Mexico City, working with clients in any country. Custom software, portals, and automation for small and mid-size businesses. Carlos leads every project. The first version is free, in 5 business days.',
    seoTagline:
      'Custom software · Client portals · Automation for SMEs · Python · Next.js',
    languages: [
      { name: 'English', cefr: 'C1', native: false, level: 'Professional (C1 – TOEFL 92)', proficiency: cefrProficiency('C1') },
      { name: 'Spanish', cefr: 'C2', native: true, level: 'Native (C2)', proficiency: cefrProficiency('C2') },
      { name: 'French', cefr: 'A2', native: false, level: 'Beginner (A2)', proficiency: cefrProficiency('A2') },
    ],
  },
}

export function getPersonalInfo(locale: Locale): PersonalInfo {
  return forLocale(personalData, locale)
}
