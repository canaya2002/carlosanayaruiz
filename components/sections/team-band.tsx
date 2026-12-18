import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { SEO_IMAGES } from '@/lib/constants'
import { DIRECTORS } from '@/data/team'

const PILLARS = [
  {
    es: 'Respaldo del equipo',
    en: 'Team backup',
    descEs: 'Cuatro personas en la entrega, no una sola agenda.',
    descEn: 'Four people on the delivery, not a single calendar.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    es: 'Entregas documentadas',
    en: 'Documented deliveries',
    descEs: 'Cada avance por escrito, cada decisión con contexto.',
    descEn: 'Every milestone in writing, every decision with context.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    es: '100 % propiedad del cliente',
    en: '100% client ownership',
    descEs: 'Al liquidar, la propiedad intelectual es tuya.',
    descEn: 'Once settled, the intellectual property is yours.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
] as const

const BADGES: Record<string, { es: string; en: string }> = {
  'juan-pablo-mendoza-alcazar': { es: 'Ingeniería · IA', en: 'Engineering · AI' },
  'ximena-fernanda-valdes-robles': { es: 'SEO · Crecimiento', en: 'SEO · Growth' },
  'jorge-alejandro-cardenas-villasenor': {
    es: 'Consultoría · Operación',
    en: 'Consulting · Operations',
  },
}

export function TeamBand({ en }: { en: boolean }) {
  return (
    <section
      className="saas-section trust-band"
      id="equipo"
      aria-labelledby="equipo-title"
    >
      <div className="trust-stage">
        <p className="trust-kicker">
          {en ? 'The team' : 'El equipo'}
        </p>
        <h2 id="equipo-title">
          {en
            ? 'Carlos leads every project. The directors keep it moving.'
            : 'Carlos lidera cada proyecto. Sus directores lo sostienen.'}
        </h2>
        <p className="trust-lead">
          {en
            ? 'Carlos personally leads every engagement, backed by engineering, growth, and operations. The work does not sit on a single calendar: each director owns a part of the delivery, so the project continues.'
            : 'Carlos dirige personalmente cada proyecto, respaldado por ingeniería, crecimiento y operación. El trabajo no depende de una sola agenda: cada director tiene una parte de la entrega, y el proyecto sigue.'}
        </p>

        <ul className="trust-people">
          <li className="trust-person" id="carlos-anaya-ruiz">
            <Image
              src="/carlos-anaya-ruiz-retrato-fondo-negro-1024.webp"
              alt={SEO_IMAGES.hdAlt[en ? 'en' : 'es']}
              width={SEO_IMAGES.hdBlackWidth}
              height={SEO_IMAGES.hdBlackHeight}
              sizes="(min-width: 900px) 240px, 46vw"
            />
            <div className="trust-person-info">
              <p className="trust-role">
                {en ? 'Founder · General Director' : 'Fundador · Director General'}
              </p>
              <h3>Carlos Anaya Ruiz</h3>
              <p>
                {en
                  ? 'Since May 2024. PMP and Scrum Master. He personally leads every project.'
                  : 'Desde mayo de 2024. PMP y Scrum Master. Lidera personalmente cada proyecto.'}
              </p>
              <span className="trust-badge">PMP · Scrum Master</span>
            </div>
          </li>
          {DIRECTORS.map((person) => {
            const badge = BADGES[person.slug]
            return (
              <li className="trust-person" id={person.slug} key={person.slug}>
                <Image
                  src={person.image}
                  alt={person.name}
                  width={person.width}
                  height={person.height}
                  sizes="(min-width: 900px) 240px, 46vw"
                />
                <div className="trust-person-info">
                  <p className="trust-role">{person.jobTitle}</p>
                  <h3>{person.name}</h3>
                  <p>
                    {en ? person.since.en : person.since.es}
                    <span aria-hidden="true"> · </span>
                    {en ? person.place.en : person.place.es}
                  </p>
                  <p>{en ? person.focus.en : person.focus.es}</p>
                  {badge && (
                    <span className="trust-badge">{en ? badge.en : badge.es}</span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        <ul className="trust-pillars" aria-label={en ? 'Operational continuity' : 'Continuidad operativa'}>
          {PILLARS.map((p) => (
            <li className="trust-pillar" key={p.es}>
              <span className="trust-pillar-icon" aria-hidden="true">
                {p.icon}
              </span>
              <div>
                <strong>{en ? p.en : p.es}</strong>
                <span>{en ? p.descEn : p.descEs}</span>
              </div>
            </li>
          ))}
        </ul>

        <p className="section-more" style={{ marginTop: '1.2rem' }}>
          <Link href="/sobre-mi" style={{ color: '#c4b5fd', fontWeight: 650, textDecoration: 'none' }}>
            {en ? 'More about the team' : 'Más del equipo'}
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </div>
    </section>
  )
}
