import { priceById, priceLabel, type PriceId } from '@/data/offers'
import type { Service } from '@/data/services'

/**
 * La hoja de alcance bajo el visual del héroe de cada servicio.
 *
 * Reemplaza al renglón «6 · renglones en el alcance, escritos abajo» + «no
 * aplica», que contaba los entregables sin decir ninguno. Aquí van tres
 * bandas y TODO sale de datos que ya existen en el repo — nada se escribe a
 * mano:
 *
 * 1. La primera versión sin costo: `PRICES.first` (`data/offers.ts`).
 * 2. El alcance cerrado: el precio del servicio (si tiene) y `includes`.
 * 3. Lo que no aplica: la primera frase de cada `notFor`, con enlace a la
 *    sección donde se lee completo.
 */
export function ScopeSheet({
  service,
  priceId,
  withSupport = false,
  en,
}: {
  service: Service
  priceId?: PriceId
  /** Añade el soporte mensual publicado (`PRICES.support`) al alcance. */
  withSupport?: boolean
  en: boolean
}) {
  const locale = en ? 'en' : 'es'
  const first = priceById('first')
  const firstFacts = first[locale].detail
    .replace(/\.$/, '')
    .split(/,\s*/)
    .filter(Boolean)
  const price = priceId ? priceById(priceId) : null
  const support = withSupport ? priceById('support') : null
  const notFor = service.notFor.slice(0, 2).map(firstClause)

  return (
    <section
      className="scope"
      aria-label={en ? 'What the scope includes' : 'Qué incluye el alcance'}
    >
      <div className="scope-tier">
        <p className="scope-head">
          <span>{en ? 'First version' : 'Primera versión'}</span>
          <strong className="scope-price is-free">
            {priceLabel(first, locale)}
          </strong>
        </p>
        <ul className="scope-list">
          {firstFacts.map((fact) => (
            <li key={fact}>
              <Tick />
              {capitalize(fact)}
            </li>
          ))}
        </ul>
      </div>

      <div className="scope-tier">
        <p className="scope-head">
          <span>{en ? 'Closed scope' : 'Alcance cerrado'}</span>
          <strong className="scope-price">
            {price
              ? priceLabel(price, locale)
              : en
                ? 'Price in writing'
                : 'Precio por escrito'}
          </strong>
        </p>
        <ul className="scope-list">
          {service.includes.map((item) => (
            <li key={item}>
              <Tick />
              {item}
            </li>
          ))}
          {support ? (
            <li>
              <Tick />
              {support[locale].name}: {priceLabel(support, locale)}
            </li>
          ) : null}
        </ul>
      </div>

      {notFor.length ? (
        <div className="scope-tier is-out">
          <p className="scope-head">
            <span>{en ? 'Not a fit' : 'No aplica'}</span>
          </p>
          <ul className="scope-list">
            {notFor.map((item) => (
              <li key={item}>
                <Cross />
                {item}
              </li>
            ))}
          </ul>
          <a className="scope-more link-stylus" href="#no-aplica">
            {en ? 'Read why' : 'Leer por qué'}
          </a>
        </div>
      ) : null}
    </section>
  )
}

/** «No es para X: porque…» → «No es para X». Solo recorta, no reescribe. */
function firstClause(text: string): string {
  const cut = text.search(/[:.](\s|$)/)
  return cut > 0 ? text.slice(0, cut) : text
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function Tick() {
  return (
    <svg className="scope-mark" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  )
}

function Cross() {
  return (
    <svg className="scope-mark is-x" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  )
}
