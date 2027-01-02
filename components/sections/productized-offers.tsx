import '@/app/navy.css'
import { Link } from '@/i18n/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import {
  MILESTONE_GUARANTEE,
  NEARSHORE_PACKAGES,
  PACKAGES,
  QUOTE_OPTIONS,
  priceById,
  priceLabel,
} from '@/data/offers'
import type { Locale } from '@/data/types'

/** Los ocho paquetes, en filas. El monto sale de PRICES o no aparece. */
export function ProductizedOffers({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section id={en ? 'packages' : 'paquetes'} className="nv nv-section" aria-labelledby="packages-title">
      <div className="nv-wrap">
        <div className="nv-head">
          <h2 id="packages-title" className="nv-h2">
            {en ? 'Packages with a defined scope' : 'Paquetes con alcance definido'}
          </h2>
          <p className="nv-lead">
            {en
              ? 'Eight ways to start. Where no starting price is listed, you get a fixed price in writing before work begins.'
              : 'Ocho formas de empezar. Donde no hay precio de entrada publicado, recibes un precio cerrado por escrito antes de comenzar.'}
          </p>
        </div>
        <ul className="nv-rows">
          {PACKAGES.map((item) => {
            const copy = item[locale]
            return (
              <li key={item.id} className="nv-offer">
                <h3 className="nv-h3">
                  <Link prefetch={false} href={item.href}>
                    {copy.name}
                  </Link>
                </h3>
                <p>{copy.detail}</p>
                <p className="nv-offer-meta">
                  <strong>{copy.time}</strong>
                  <span>
                    {item.price
                      ? priceLabel(priceById(item.price), locale)
                      : en
                        ? 'Fixed price in writing'
                        : 'Precio cerrado por escrito'}
                  </span>
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Esencial, Escala y Corporativo, con la garantía por hitos. */
export function QuoteOptions({ locale, location }: { locale: Locale; location: string }) {
  const en = locale === 'en'
  const guarantee = MILESTONE_GUARANTEE[locale]
  return (
    <section className="nv nv-section nv-tint" aria-labelledby="options-title">
      <div className="nv-wrap nv-split">
        <div>
          <h2 id="options-title" className="nv-h2">
            {en ? 'Every quote comes in three options' : 'Cada cotización llega en tres opciones'}
          </h2>
          <h3 className="nv-h3 nv-gap">{guarantee.title}</h3>
          <p className="nv-body">{guarantee.body}</p>
          <p className="nv-actions">
            <AgendaCta className="btn-primary" location={location}>
              {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
          </p>
          <p className="nv-fine">
            {en ? 'You will speak with one of our Project Managers.' : 'Te atiende uno de nuestros Project Managers.'}
          </p>
        </div>
        <dl className="nv-options">
          {QUOTE_OPTIONS.map((option) => (
            <div key={option.id}>
              <dt>{option[locale].name}</dt>
              <dd>
                <strong>{option[locale].fit}</strong>
                <span>{option[locale].scope}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Paquetes en USD. Solo en inglés: es la oferta para Estados Unidos. */
export function NearshoreOffers({ location }: { location: string }) {
  return (
    <section id="nearshore" className="nv nv-section nv-dark" aria-labelledby="nearshore-title">
      <div className="nv-wrap nv-split">
        <div>
          <h2 id="nearshore-title" className="nv-h2">
            Nearshore packages, quoted in USD
          </h2>
          <p className="nv-lead">
            A senior Python and AI team in Mexico City, on UTC−6 all year. That matches Texas and Chicago in winter and
            sits one hour behind in summer.
          </p>
          <p className="nv-actions">
            <AgendaCta className="btn-primary" location={location}>
              Book 15 minutes
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
          </p>
          <p className="nv-fine">You will speak with one of our Project Managers, in English.</p>
        </div>
        <ul className="nv-rows">
          {NEARSHORE_PACKAGES.map((item) => (
            <li key={item.id}>
              <h3 className="nv-h3">{item.name}</h3>
              <p>{item.detail}</p>
              <p className="nv-offer-meta">
                <strong>{item.deliverable}</strong>
                <span>Fixed price in USD, in writing</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
