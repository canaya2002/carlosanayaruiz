/**
 * Cifras reales confirmadas por Carlos (14-dic-2026). El valor va en el HTML
 * como texto: un contador CSS o un rAF no puede dejar un 0 ni un negativo
 * en lo que lee un buscador.
 */
function N({ to, pre = '', post = '' }: { to: number; pre?: string; post?: string }) {
  const safe = Math.max(0, Math.round(to))
  return (
    <strong className="grad r10-stat-num">
      <span className="r10-sr">
        {pre}
        {safe}
        {post}
      </span>
      <span aria-hidden="true">
        {pre}
        {safe}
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
          <N to={150} pre="USD " post="K" />
          <span>{en ? 'estimated annual savings' : 'ahorro anual estimado'}</span>
        </li>
      </ul>
    </div>
  )
}
