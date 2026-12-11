import { ENGAGEMENTS, cityName } from '@/data/engagements'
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

interface PinItem {
  city: string
  country: 'MEX' | 'USA'
  demo: boolean
  href: string
  text: string
}

interface Pin {
  id: string
  x: number
  y: number
  items: PinItem[]
}

const CENTRAL = ['Ciudad de México', 'Puebla', 'Querétaro', 'León'] as const

/** Zoom of the four central cities. The main pins stay on the real
 *  coordinates; this only separates labels that would stack at 390px. */
function CentralInset({ pins, en }: { pins: Pin[]; en: boolean }) {
  const subset = CENTRAL.map((id) => pins.find((pin) => pin.id === id)).filter(
    (pin): pin is Pin => Boolean(pin)
  )
  if (subset.length < 2) return null
  const xs = subset.map((pin) => pin.x)
  const ys = subset.map((pin) => pin.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const dx = Math.max(maxX - minX, 1)
  const dy = Math.max(maxY - minY, 1)

  return (
    <div className="map-inset">
      <p>{en ? 'Central Mexico, enlarged' : 'Centro de México, ampliado'}</p>
      <div className="map-inset-frame">
        {subset.map((pin) => {
          const demo = pin.items.some((item) => item.demo)
          const client = pin.items.some((item) => !item.demo)
          const href = pin.items.find((item) => !item.demo)?.href ?? pin.items[0].href
          const along = (pin.x - minX) / dx
          const left = 16 + along * 68
          const top = 18 + ((pin.y - minY) / dy) * 58
          const flip = along > 0.5
          return (
            <a
              key={pin.id}
              href={href}
              className={
                flip
                  ? 'map-inset-pin flip'
                  : demo && !client
                    ? 'map-inset-pin demo'
                    : 'map-inset-pin'
              }
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <span className="map-hit-dot" />
              <span>{cityName(pin.id, en ? 'en' : 'es')}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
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
    if (row.country !== 'MX' && row.country !== 'US') continue
    if (!CITY_AT[row.city]) {
      outside.add(row.city)
      continue
    }
    real.set(row.city, (real.get(row.city) ?? 0) + 1)
  }

  const byCity = new Map<string, Pin>()
  for (const [city, count] of real) {
    const [lat, lon] = CITY_AT[city]
    const { x, y } = projectCity(lat, lon)
    byCity.set(city, {
      id: city,
      x,
      y,
      items: [
        {
          city,
          country: 'MEX',
          demo: false,
          href: '#encargos',
          text: en
            ? `${count} client ${count === 1 ? 'engagement' : 'engagements'}`
            : `${count} ${count === 1 ? 'encargo' : 'encargos'}`,
        },
      ],
    })
  }
  for (const demo of getDemos(locale)) {
    if (!demo.coords || !demo.city) continue
    const { x, y } = projectCity(demo.coords[0], demo.coords[1])
    const existing = byCity.get(demo.city)
    const item: PinItem = {
      city: demo.city,
      country: demo.country,
      demo: true,
      href: `/${locale}${locale === 'en' ? '/projects/' : '/proyectos/'}${demo.slug}`,
      text: demo.name,
    }
    if (existing) {
      existing.items.push(item)
    } else {
      byCity.set(demo.city, { id: demo.city, x, y, items: [item] })
    }
  }

  // One pin per city, on that city's coordinates. Nearby cities stay
  // separate: a 48-unit merge was putting Querétaro on Guadalajara and
  // Puebla on Ciudad de México. Same-city client and demo already share
  // the pin built above.
  const pins = [...byCity.values()]

  const home = pins.find((pin) => pin.items.some((item) => item.city === 'Ciudad de México'))
  const arcs = home
    ? pins.filter((pin) => pin.id !== home.id).map((pin) => arc(home, pin))
    : []

  const legend = pins.flatMap((pin) => pin.items)
  const groups = [
    {
      id: 'MEX',
      title: en ? 'Mexico' : 'México',
      items: legend.filter((item) => item.country === 'MEX'),
    },
    {
      id: 'USA',
      title: en ? 'United States' : 'Estados Unidos',
      items: legend.filter((item) => item.country === 'USA'),
    },
  ]

  return (
    <figure className="region-map">
      <div className="region-map-frame">
        <svg
          viewBox={`0 0 ${REGION_MAP.width} ${REGION_MAP.height}`}
          preserveAspectRatio="xMidYMid meet"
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
        </svg>
        <div className="map-hits">
          {pins.map((pin) => {
            const demo = pin.items.some((item) => item.demo)
            const client = pin.items.some((item) => !item.demo)
            const href = pin.items.find((item) => !item.demo)?.href ?? pin.items[0].href
            const label = pin.items
              .map((item) => `${cityName(item.city, en ? 'en' : 'es')}: ${item.text}`)
              .join(', ')
            return (
              <a
                key={pin.id}
                href={href}
                className={demo && !client ? 'map-hit demo' : 'map-hit'}
                style={{
                  left: `${(pin.x / REGION_MAP.width) * 100}%`,
                  top: `${(pin.y / REGION_MAP.height) * 100}%`,
                }}
                aria-label={label}
              >
                <span className="map-hit-dot" />
                <span className="map-hit-tip">
                  {pin.items.map((item) => (
                    <span key={`${item.city}-${item.text}`}>
                      {cityName(item.city, en ? 'en' : 'es')}
                      {item.demo ? ' · Demo' : ''}
                    </span>
                  ))}
                </span>
              </a>
            )
          })}
        </div>
      </div>
      <CentralInset pins={pins} en={en} />
      <div className="map-legend">
        {groups.map((group) => (
          <section key={group.id}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={`${item.city}-${item.text}`}>
                  <a href={item.href}>
                    <i className={item.demo ? 'demo' : 'real'} />
                    <span>{cityName(item.city, en ? 'en' : 'es')}</span>
                    <em>{item.demo ? 'Demo' : en ? 'Client' : 'Cliente'}</em>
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
            ? `Outside this frame: ${[...outside].map((city) => cityName(city, 'en')).join(', ')}.`
            : `Fuera de este encuadre: ${[...outside].join(', ')}.`}
        </figcaption>
      ) : null}
    </figure>
  )
}
