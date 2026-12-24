import { Link } from '@/i18n/navigation'
import type { Experience } from '@/data/experience'

/**
 * Trayectoria de la portada. Componente de SERVIDOR y visible por defecto:
 * cada renglón se imprime en el HTML con opacidad 1. La única entrada es CSS
 * (`.pv-track` en premium.css) ligada a `view()`, que se calcula con la
 * posición real del elemento en cada frame — sin JS, con movimiento reducido,
 * con scroll rápido o con enlace directo, el contenido está ahí.
 */
export function TrackRecord({ items, en }: { items: Experience[]; en: boolean }) {
  const label = (ym: string, yearOnly?: boolean) => (yearOnly ? ym.slice(0, 4) : formatYm(ym, en))
  return (
    <section className="pv-section pv-track" aria-labelledby="trayectoria-title">
      {/* El ancla va en el ENCABEZADO y no en el h2: con el id en el
          titular, un enlace a #trayectoria dejaba la etiqueta de arriba
          debajo de la barra fija. `:target` le da el margen de la barra. */}
      <header className="pv-head" id="trayectoria">
        <p className="pv-eyebrow">{en ? 'Track record' : 'Trayectoria'}</p>
        <h2 id="trayectoria-title" className="pv-h2">
          {en ? 'Software that gets used, delivered end to end.' : 'Software que se usa, entregado de principio a fin.'}
        </h2>
        <p className="pv-lead">
          {en
            ? 'Product teams, operations, and my own practice. PMP and Scrum Master.'
            : 'Equipos de producto, operación y práctica propia. PMP y Scrum Master.'}
        </p>
      </header>
      <ol className="pv-track-list">
        {items.map((item) => (
          <li key={item.id} className="pv-track-item" data-current={item.current ? '1' : undefined}>
            <p className="pv-track-when">
              <time dateTime={item.startDate}>{label(item.startDate, item.yearOnly)}</time>
              <span aria-hidden="true"> — </span>
              {item.endDate ? (
                <time dateTime={item.endDate}>{label(item.endDate, item.yearOnly)}</time>
              ) : (
                <span>{en ? 'present' : 'hoy'}</span>
              )}
            </p>
            <span className="pv-track-node" aria-hidden="true" />
            <article className="pv-track-card">
              <div className="pv-track-top">
                <h3>{item.position}</h3>
                {item.current ? (
                  <span className="pv-badge pv-badge-live">
                    <i aria-hidden="true" />
                    {en ? 'Current' : 'Actual'}
                  </span>
                ) : null}
              </div>
              <p className="pv-track-org">
                {item.company.replace('EE. UU.', 'EE.\u00a0UU.')}
                <span aria-hidden="true"> · </span>
                <span>{item.location}</span>
              </p>
              {item.description ? <p className="pv-track-desc">{item.description}</p> : null}
              {item.technologies && item.technologies.length > 0 ? (
                <ul className="pv-chips" aria-label={en ? 'Stack' : 'Tecnologías'}>
                  {item.technologies.slice(0, 6).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
      {/* La portada listaba los puestos y no enlazaba el hub que los
          documenta. Search Console no había vuelto a rastrear /proyectos
          desde octubre: un enlace de cuerpo en la URL de prioridad 1.0
          es el que un crawler sí sigue. */}
      <p className="section-more">
        <Link href="/proyectos">
          {en ? 'See the projects' : 'Ver los proyectos'}
          <span aria-hidden="true"> →</span>
        </Link>
      </p>
    </section>
  )
}

const MONTHS = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

/** «2025-10» → «oct 2025». Sin Intl: idéntico en servidor y cliente. */
function formatYm(ym: string, en: boolean) {
  const [y, m] = ym.split('-')
  const month = MONTHS[en ? 'en' : 'es'][Number(m) - 1]
  return month ? `${month} ${y}` : y
}
