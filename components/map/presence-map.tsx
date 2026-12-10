import { Link } from '@/i18n/navigation'
import { COUNTRY_PATHS, LAND_PATH } from '@/data/world-map.generated'
import { projectLatLon } from '@/data/companies'
import { ENGAGEMENTS } from '@/data/engagements'
import { getDemos } from '@/data/demos'
import { Locale } from '@/data/types'

/**
 * Encuadre de México y Estados Unidos continentales sobre la misma
 * proyección equirectangular de Natural Earth. Las coordenadas son las
 * del viewBox completo; el recorte solo acerca la región.
 */
const FRAME = { x: 148, y: 112, w: 178, h: 142 }

/** Geografía pública de las ciudades que ya están en el registro. */
const CITY_AT: Record<string, readonly [number, number]> = {
  Guadalajara: [20.6597, -103.3496],
  Monterrey: [25.6866, -100.3161],
  'Ciudad de México': [19.4326, -99.1332],
  Querétaro: [20.5888, -100.3899],
  Puebla: [19.0414, -98.2063],
  Mérida: [20.9674, -89.5926],
  Tijuana: [32.5149, -117.0382],
  'Puerto Vallarta': [20.6534, -105.2253],
  León: [21.125, -101.685],
}

interface Pin {
  id: string
  city: string
  coords: readonly [number, number]
  demo: boolean
  href: string
  label: string
}

function xy(coords: readonly [number, number]) {
  return projectLatLon(coords)
}

function arc(
  a: { x: number; y: number },
  b: { x: number; y: number }
): string {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  return `M ${a.x} ${a.y} Q ${mx + (-dy / len) * 14} ${my + (dx / len) * 14} ${b.x} ${b.y}`
}

export function PresenceMap({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const outside = new Set<string>()
  const real = new Map<string, number>()
  for (const row of ENGAGEMENTS) {
    if (!CITY_AT[row.city]) {
      outside.add(row.city)
      continue
    }
    real.set(row.city, (real.get(row.city) ?? 0) + 1)
  }

  const pins: Pin[] = [...real.entries()].map(([city, count]) => ({
    id: `real-${city}`,
    city,
    coords: CITY_AT[city],
    demo: false,
    href: '#encargos',
    label: en
      ? `${city}: ${count} client ${count === 1 ? 'engagement' : 'engagements'}`
      : `${city}: ${count} ${count === 1 ? 'encargo de cliente' : 'encargos de cliente'}`,
  }))

  for (const demo of getDemos(locale)) {
    if (!demo.coords || !demo.city) continue
    pins.push({
      id: demo.slug,
      city: demo.city,
      coords: demo.coords,
      demo: true,
      href: demo.slug,
      label: en
        ? `${demo.city}: ${demo.name}. Demo / Concept`
        : `${demo.city}: ${demo.name}. Proyecto demo / Concepto`,
    })
  }

  const home = xy(CITY_AT['Ciudad de México'])
  const arcs = pins
    .filter((pin) => pin.city !== 'Ciudad de México')
    .map((pin) => arc(home, xy(pin.coords)))

  return (
    <figure className="region-map">
      <div className="region-map-frame">
        <svg
          viewBox={`${FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}`}
          role="img"
          aria-labelledby="mapa-titulo mapa-desc"
        >
          <title id="mapa-titulo">
            {en
              ? 'Mexico and the United States, with client cities and demo concepts'
              : 'México y Estados Unidos, con las ciudades de clientes y los conceptos demo'}
          </title>
          <desc id="mapa-desc">
            {en
              ? 'Solid pins are cities from the client log. Amber pins are demo concepts. Bogotá, Buenos Aires and Santiago sit outside this frame.'
              : 'Los pines sólidos son ciudades del registro de clientes. Los pines ámbar son conceptos demo. Bogotá, Buenos Aires y Santiago quedan fuera de este encuadre.'}
          </desc>
          <rect
            x={FRAME.x}
            y={FRAME.y}
            width={FRAME.w}
            height={FRAME.h}
            fill="#e0e7ff"
          />
          <path d={LAND_PATH} fill="#c7d2fe" stroke="#a5b4fc" strokeWidth={0.45} />
          <path
            d={COUNTRY_PATHS.USA.path}
            fill="#eef2ff"
            stroke="#4f46e5"
            strokeWidth={0.8}
          />
          <path
            d={COUNTRY_PATHS.MEX.path}
            fill="#f5f3ff"
            stroke="#7c3aed"
            strokeWidth={0.8}
          />
          {arcs.map((d) => (
            <path key={d} d={d} className="map-arc" fill="none" />
          ))}
          {pins.map((pin) => {
            const p = xy(pin.coords)
            return (
              <circle
                key={pin.id}
                cx={p.x}
                cy={p.y}
                r={pin.demo ? 1.5 : 1.8}
                className={pin.demo ? 'map-dot demo' : 'map-dot'}
              />
            )
          })}
        </svg>
        {pins.map((pin, index) => {
          const p = xy(pin.coords)
          const shared = pins
            .slice(0, index)
            .filter((other) => other.city === pin.city).length
          const left = ((p.x - FRAME.x) / FRAME.w) * 100
          const top = ((p.y - FRAME.y) / FRAME.h) * 100 + shared * 2.2
          const className = pin.demo ? 'map-pin map-pin-demo' : 'map-pin'
          const style = { left: `${left}%`, top: `${top}%` }
          return pin.demo ? (
            <Link
              key={pin.id}
              href={{ pathname: '/proyectos/[slug]', params: { slug: pin.href } }}
              className={className}
              aria-label={pin.label}
              style={style}
            >
              <span className="map-pin-label">{pin.city}</span>
            </Link>
          ) : (
            <a
              key={pin.id}
              href={pin.href}
              className={className}
              aria-label={pin.label}
              style={style}
            >
              <span className="map-pin-label">{pin.city}</span>
            </a>
          )
        })}
      </div>
      <ul className="map-cities">
        {pins.map((pin) =>
          pin.demo ? (
            <li key={pin.id}>
              <Link href={{ pathname: '/proyectos/[slug]', params: { slug: pin.href } }}>
                {pin.city}
                <span className="is-demo">{en ? 'Demo' : 'Demo'}</span>
              </Link>
            </li>
          ) : (
            <li key={pin.id}>
              <a href={pin.href}>
                {pin.city}
                <span className="is-real">{en ? 'Client' : 'Cliente'}</span>
              </a>
            </li>
          )
        )}
      </ul>
      <figcaption>
        <span>
          <i className="swatch real" />
          {en ? 'Client city' : 'Ciudad de cliente'}
        </span>
        <span>
          <i className="swatch demo" />
          {en ? 'Demo / Concept' : 'Proyecto demo / Concepto'}
        </span>
        {outside.size > 0 ? (
          <span>
            {en
              ? `Outside this frame: ${[...outside].join(', ')}.`
              : `Fuera de este encuadre: ${[...outside].join(', ')}.`}
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}
