import type { CSSProperties } from 'react'

/**
 * Cifras reales confirmadas por Carlos (14-dic-2026). Ronda 10: cuentan solas
 * al cargar (CSS @property, 0 JS); el valor final va en el HTML para
 * buscadores y lectores de pantalla.
 */
function N({ to, pre = '', post = '' }: { to: number; pre?: string; post?: string }) {
  return (
    <strong className="grad r10-stat-num">
      <span className="sr-only r10-sr">
        {pre}
        {to}
        {post}
      </span>
      <span aria-hidden="true">
        {pre ? <small className="r10-unit">{pre}</small> : null}
        <span className="r9-count r10-count" style={{ ['--to' as string]: to, ['--len' as string]: String(to).length } as CSSProperties} />
        {post}
      </span>
    </strong>
  )
}

export function HeroStats({ en }: { en: boolean }) {
  return (
    <div className="hero-stats-block r10-stats">
      <ul className="hero-stats">
        <li>
          <N to={40} />
          <span>{en ? 'projects' : 'proyectos'}</span>
        </li>
        <li>
          <N to={25} />
          <span>{en ? 'companies' : 'empresas'}</span>
        </li>
        <li>
          <N to={150} pre="USD " post="K*" />
          <span>{en ? 'estimated annual savings' : 'ahorro anual estimado'}</span>
        </li>
      </ul>
      <p className="hero-stats-note">
        {en
          ? '*Aggregate estimate across delivered projects: hours freed × the client’s hourly cost.'
          : '*Estimación agregada de los proyectos entregados: horas liberadas × costo por hora del cliente.'}
      </p>
    </div>
  )
}
