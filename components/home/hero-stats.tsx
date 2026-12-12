'use client'

import { useLayoutEffect, useState } from 'react'

function reduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** El número final reserva el ancho. La cuenta solo corre si el visitante no pidió menos movimiento. */
function Count({
  to,
  prefix = '',
  suffix = '',
}: {
  to: number
  prefix?: string
  suffix?: string
}) {
  const [n, setN] = useState(to)

  useLayoutEffect(() => {
    if (reduceMotion()) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 700)
      const eased = 1 - (1 - p) ** 3
      setN(Math.round(to * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [to])

  return (
    <span className="hero-stat-num">
      <span className="hero-stat-sizer grad" aria-hidden="true">
        {prefix}
        {to}
        {suffix}
      </span>
      <span className="hero-stat-val grad">
        {prefix}
        {n}
        {suffix}
      </span>
    </span>
  )
}

export function HeroStats({ en }: { en: boolean }) {
  return (
    <div className="hero-stats-block">
      <ul className="hero-stats">
        <li>
          <strong>
            <Count to={40} />
          </strong>
          <span>{en ? 'projects' : 'proyectos'}</span>
        </li>
        <li>
          <strong>
            <Count to={25} />
          </strong>
          <span>{en ? 'companies' : 'empresas'}</span>
        </li>
        <li>
          <strong>
            <Count to={150} prefix="USD " suffix="K*" />
          </strong>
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
