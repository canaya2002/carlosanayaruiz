import { ENGAGEMENTS } from '@/data/engagements'
import { getDemos } from '@/data/demos'
import { REGION_MAP } from '@/data/region-map'
import { projectCity } from '@/lib/region-project'
import { Locale } from '@/data/types'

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
  country: 'MEX' | 'USA'
  demo: boolean
  href: string
  label: string
  x: number
  y: number
}

function arc(a: Pin, b: Pin): string {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2 - Math.min(36, Math.hypot(b.x - a.x, b.y - a.y) * 0.18)
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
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

  const pins: Pin[] = []
  for (const [city, count] of real) {
    const [lat, lon] = CITY_AT[city]
    const { x, y } = projectCity(lat, lon)
    pins.push({
      id: `real-${city}`,
      city,
      country: 'MEX',
      demo: false,
      href: '#encargos',
      x,
      y,
      label: en
        ? `${city} · ${count} client ${count === 1 ? 'engagement' : 'engagements'}`
        : `${city} · ${count} ${count === 1 ? 'encargo' : 'encargos'}`,
    })
  }

  for (const demo of getDemos(locale)) {
    if (!demo.coords || !demo.city) continue
    const { x, y } = projectCity(demo.coords[0], demo.coords[1])
    const shared = pins.filter((pin) => pin.city === demo.city).length
    pins.push({
      id: demo.slug,
      city: demo.city,
      country: demo.country,
      demo: true,
      href: `/${locale}${locale === 'en' ? '/projects/' : '/proyectos/'}${demo.slug}`,
      x: x + shared * 9,
      y: y + shared * 7,
      label: en
        ? `${demo.city} · ${demo.name} · Demo`
        : `${demo.city} · ${demo.name} · Demo`,
    })
  }

  const home = pins.find((pin) => pin.city === 'Ciudad de México' && !pin.demo)
  const arcs = home
    ? pins.filter((pin) => pin.id !== home.id && pin.demo).map((pin) => arc(home, pin))
    : []

  const groups = [
    {
      id: 'MEX',
      title: en ? 'Mexico' : 'México',
      items: pins.filter((pin) => pin.country === 'MEX'),
    },
    {
      id: 'USA',
      title: en ? 'United States' : 'Estados Unidos',
      items: pins.filter((pin) => pin.country === 'USA'),
    },
  ]

  return (
    <figure className="region-map">
      <div className="region-map-frame">
        <svg
          viewBox={`0 0 ${REGION_MAP.width} ${REGION_MAP.height}`}
          role="img"
          aria-labelledby="mapa-titulo mapa-desc"
        >
          <title id="mapa-titulo">
            {en
              ? 'United States and Mexico, with client cities and demo concepts'
              : 'Estados Unidos y México, con ciudades de clientes y conceptos demo'}
          </title>
          <desc id="mapa-desc">
            {en
              ? 'Pins use the same Albers projection as the land. Solid pins are client cities. Amber pins are demos.'
              : 'Los pines usan la misma proyección de Albers que la tierra. Los sólidos son ciudades de clientes. Los ámbar son demos.'}
          </desc>
          <rect width={REGION_MAP.width} height={REGION_MAP.height} fill="#eef2ff" />
          <g className="map-land us">
            {REGION_MAP.us.map((d, i) => (
              <path key={`us-${i}`} d={d} />
            ))}
          </g>
          <g className="map-land mx">
            {REGION_MAP.mx.map((d, i) => (
              <path key={`mx-${i}`} d={d} />
            ))}
          </g>
          {arcs.map((d) => (
            <path key={d} d={d} className="map-arc" />
          ))}
          {pins.map((pin) => {
            const tipW = Math.min(168, 8 + pin.city.length * 7.2)
            const flip = pin.x > REGION_MAP.width * 0.72
            const tx = flip ? pin.x - tipW - 10 : pin.x + 10
            return (
              <a key={pin.id} href={pin.href} className={pin.demo ? 'map-mark demo' : 'map-mark'}>
                <title>{pin.label}</title>
                <circle className="halo" cx={pin.x} cy={pin.y} r={7} />
                <circle className="dot" cx={pin.x} cy={pin.y} r={3.2} />
                <g className="tip" transform={`translate(${tx.toFixed(1)} ${(pin.y - 18).toFixed(1)})`}>
                  <rect width={tipW} height="18" rx="6" />
                  <text x="8" y="12">
                    {pin.city}
                    {pin.demo ? ' · Demo' : ''}
                  </text>
                </g>
              </a>
            )
          })}
        </svg>
      </div>
      <div className="map-legend">
        {groups.map((group) => (
          <section key={group.id}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((pin) => (
                <li key={pin.id}>
                  <a href={pin.href}>
                    <i className={pin.demo ? 'demo' : 'real'} />
                    <span>{pin.city}</span>
                    <em>{pin.demo ? 'Demo' : en ? 'Client' : 'Cliente'}</em>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {outside.size > 0 ? (
        <figcaption>
          {en
            ? `Outside this frame: ${[...outside].join(', ')}.`
            : `Fuera de este encuadre: ${[...outside].join(', ')}.`}
        </figcaption>
      ) : null}
    </figure>
  )
}
