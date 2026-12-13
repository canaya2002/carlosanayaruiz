export function HeroStats({ en }: { en: boolean }) {
  return (
    <div className="hero-stats-block">
      <ul className="hero-stats">
        <li>
          <strong className="grad">40</strong>
          <span>{en ? 'projects' : 'proyectos'}</span>
        </li>
        <li>
          <strong className="grad">25</strong>
          <span>{en ? 'companies' : 'empresas'}</span>
        </li>
        <li>
          <strong className="grad">USD 150K*</strong>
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
