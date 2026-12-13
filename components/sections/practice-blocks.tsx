import { Link } from '@/i18n/navigation'
import { INDUSTRY_STRIP, SPECIALTIES, WORK_PHASES } from '@/data/practice'
import type { StaticPathname } from '@/i18n/routing'

export function IndustryStrip({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="industrias-title">
      <h2 id="industrias-title">{en ? 'Industries' : 'Industrias'}</h2>
      <ul className="industry-strip">
        {INDUSTRY_STRIP.map((item) => {
          const label = en ? item.en : item.es
          const href = 'href' in item ? (item.href as StaticPathname) : undefined
          return (
            <li key={item.en}>
              {href ? <Link href={href}>{label}</Link> : label}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Trazos de 24 px, en el orden de SPECIALTIES. */
const SPEC_ICONS = [
  'M4 5h16v12H4zM8 21h8M12 17v4M9 9l-2 2 2 2M15 9l2 2-2 2',
  'M6 6a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01M8 6h5a4 4 0 0 1 4 4v6M14 13l3 3 3-3',
  'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  'M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9zM12 12v5M9.5 14.5L12 12l2.5 2.5',
  'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21M7.5 12l2-2.5 2 1.5 2-3',
  'M4 20V10M10 20V4M16 20v-7M22 20H2',
]

export function Specialties({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="especialidades-title">
      <h2 id="especialidades-title">{en ? 'Specialties' : 'Especialidades'}</h2>
      <ol className="specialty-list">
        {SPECIALTIES.map((item, index) => {
          const copy = en ? item.en : item.es
          return (
            <li key={copy.title}>
              <span className="spec-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
                  <path d={SPEC_ICONS[index % SPEC_ICONS.length]} />
                </svg>
              </span>
              <h3>{copy.title}</h3>
              <p>{copy.detail}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function HowIWork({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="como-trabajo">
      <h2 id="como-trabajo">{en ? 'How I work' : 'Cómo trabajo'}</h2>
      <ol className="work-phases">
        {WORK_PHASES.map((phase, index) => {
          const copy = en ? phase.en : phase.es
          return (
            <li key={copy.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{copy.title}</h3>
                <p>{copy.detail}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
