import NextLink from 'next/link'
import { Link } from '@/i18n/navigation'
import { INDUSTRY_STRIP, SPECIALTIES, WORK_PHASES } from '@/data/practice'
import type { StaticPathname } from '@/i18n/routing'
import { Photo } from '@/components/visuals/photo'

export function IndustryStrip({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="industrias-title">
      <h2 id="industrias-title">{en ? 'Industries' : 'Industrias'}</h2>
      <ul className="industry-strip">
        {INDUSTRY_STRIP.map((item) => {
          const label = en ? item.en : item.es
          const href = 'href' in item ? item.href : undefined
          return (
            <li key={item.en}>
              {href === '/integraciones-api-erp' ? (
                /* Landing solo en español y fuera de `pathnames`: un
                   `<Link>` localizado emitiría /en/... que responde 308. */
                <NextLink href="/es/integraciones-api-erp">{label}</NextLink>
              ) : href ? (
                <Link href={href as StaticPathname}>{label}</Link>
              ) : (
                label
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function Specialties({ en, photo = false }: { en: boolean; photo?: boolean }) {
  return (
    <section className={`saas-section${photo ? ' ed-specialties' : ''}`} aria-labelledby="especialidades-title">
      <h2 id="especialidades-title">{en ? 'Specialties' : 'Especialidades'}</h2>
      {photo ? (
        <figure className="ed-spec-photo">
          <span className="ed-photo-frame">
            <Photo k="practica-equipo" en={en} sizes="(min-width: 1100px) 460px, 92vw" />
          </span>
          <figcaption className="vis-cap">{en ? 'Example interface' : 'Interfaz de ejemplo'}</figcaption>
        </figure>
      ) : null}
      <ol className="specialty-list">
        {SPECIALTIES.map((item) => {
          const copy = en ? item.en : item.es
          return (
            <li key={copy.title}>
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
