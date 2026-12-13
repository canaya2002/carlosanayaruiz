import { INDUSTRY_STRIP, SPECIALTIES, WORK_PHASES } from '@/data/practice'

export function IndustryStrip({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="industrias-title">
      <h2 id="industrias-title">{en ? 'Industries' : 'Industrias'}</h2>
      <ul className="industry-strip">
        {INDUSTRY_STRIP.map((item) => (
          <li key={item.en}>{en ? item.en : item.es}</li>
        ))}
      </ul>
    </section>
  )
}

export function Specialties({ en }: { en: boolean }) {
  return (
    <section className="saas-section" aria-labelledby="especialidades-title">
      <h2 id="especialidades-title">{en ? 'Specialties' : 'Especialidades'}</h2>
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
