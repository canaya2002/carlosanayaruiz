'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { Photo } from '@/components/visuals/photo'
import { MiniUi, photoFor, type WorkType } from '@/components/pages/work-visual'

export type { WorkType }

/**
 * La galería de /proyectos. Cada tarjeta es una FOTO real de ambiente
 * (Pexels, ver public/photos/CREDITS.md) elegida por el tipo de solución y,
 * cuando el giro se reconoce, por la industria; encima, una mini-interfaz
 * pequeña y nítida rotulada «Ejemplo ilustrativo». Nada de barras grises
 * repetidas.
 *
 * Los filtros filtran en el cliente, pero el HTML servido trae TODAS las
 * tarjetas (estado inicial «todos»): un buscador y una visita sin JS leen lo
 * mismo. Botones con `aria-pressed`, el recuento en una región `aria-live`.
 */


export interface WorkCard {
  id: string
  href: string
  hash?: boolean
  name: string
  city: string
  country: 'MEX' | 'USA' | 'OTHER'
  kind: 'demo' | 'cliente'
  type: WorkType
  /** Texto con el giro (sector o nombre): elige la foto de industria. */
  hint: string
  summary: string
}

export interface WorkLabels {
  title: string
  lead: string
  kindGroup: string
  typeGroup: string
  countryGroup: string
  all: string
  clients: string
  demos: string
  types: Record<WorkType, string>
  anywhere: string
  mexico: string
  usa: string
  demo: string
  client: string
  empty: string
  /** «Mostrando {n} de {total}». */
  showing: string
  reset: string
  illustrative: string
  photo: string
  open: string
}

type KindF = 'all' | 'cliente' | 'demo'
type TypeF = 'all' | WorkType
type CountryF = 'all' | 'MEX' | 'USA'

export function WorkGallery({ cards, labels, en }: { cards: WorkCard[]; labels: WorkLabels; en: boolean }) {
  const [kind, setKind] = useState<KindF>('all')
  const [type, setType] = useState<TypeF>('all')
  const [country, setCountry] = useState<CountryF>('all')

  const match = (c: WorkCard, k: KindF, t: TypeF, co: CountryF) =>
    (k === 'all' || c.kind === k) && (t === 'all' || c.type === t) && (co === 'all' || c.country === co)

  const shown = useMemo(() => cards.filter((c) => match(c, kind, type, country)), [cards, kind, type, country])
  const count = (k: KindF, t: TypeF, co: CountryF) => cards.filter((c) => match(c, k, t, co)).length
  const dirty = kind !== 'all' || type !== 'all' || country !== 'all'

  const types = (['portal', 'tablero', 'flujo', 'web'] as const).filter((t) => cards.some((c) => c.type === t))

  return (
    <div className="wg">
      <div className="wg-head">
        <h2 id="galeria-title">{labels.title}</h2>
        <p>{labels.lead}</p>
      </div>

      <div className="wg-filters">
        <FilterRow label={labels.kindGroup}>
          {(
            [
              ['all', labels.all],
              ['cliente', labels.clients],
              ['demo', labels.demos],
            ] as const
          ).map(([id, label]) => (
            <Chip key={id} on={kind === id} n={count(id, type, country)} onClick={() => setKind(id)}>
              {label}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={labels.typeGroup}>
          <Chip on={type === 'all'} n={count(kind, 'all', country)} onClick={() => setType('all')}>
            {labels.all}
          </Chip>
          {types.map((t) => (
            <Chip key={t} on={type === t} n={count(kind, t, country)} onClick={() => setType(t)}>
              {labels.types[t]}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={labels.countryGroup}>
          {(
            [
              ['all', labels.anywhere],
              ['MEX', labels.mexico],
              ['USA', labels.usa],
            ] as const
          ).map(([id, label]) => (
            <Chip key={id} on={country === id} n={count(kind, type, id)} onClick={() => setCountry(id)}>
              {label}
            </Chip>
          ))}
        </FilterRow>
        <p className="wg-status" aria-live="polite">
          <span>{labels.showing.replace('{n}', String(shown.length)).replace('{total}', String(cards.length))}</span>
          {dirty ? (
            <button
              type="button"
              className="wg-reset"
              onClick={() => {
                setKind('all')
                setType('all')
                setCountry('all')
              }}
            >
              {labels.reset}
            </button>
          ) : null}
        </p>
      </div>

      {shown.length === 0 ? <p className="wg-empty">{labels.empty}</p> : null}
      <ul className="wg-grid">
        {shown.map((card) => (
          <li key={card.id} className="wg-item">
            {card.hash ? (
              <a className="wg-card" href={card.href} data-tilt="">
                <CardBody card={card} labels={labels} en={en} />
              </a>
            ) : (
              <Link
                className="wg-card"
                data-tilt=""
                href={{ pathname: '/proyectos/[slug]', params: { slug: card.href } }}
              >
                <CardBody card={card} labels={labels} en={en} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="wg-row" role="group" aria-label={label}>
      <span className="wg-row-label" aria-hidden="true">
        {label}
      </span>
      <div className="wg-chips">{children}</div>
    </div>
  )
}

function Chip({ on, n, onClick, children }: { on: boolean; n: number; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="wg-chip" aria-pressed={on} disabled={n === 0 && !on} onClick={onClick}>
      {children}
      <span className="wg-n">{n}</span>
    </button>
  )
}

function CardBody({ card, labels, en }: { card: WorkCard; labels: WorkLabels; en: boolean }) {
  return (
    <>
      <span className="wg-media">
        <Photo
          k={photoFor(card.id, card.type, card.hint)}
          en={en}
          decorative
          quality={60}
          sizes="(min-width: 1100px) 400px, (min-width: 720px) 48vw, 94vw"
        />
        <MiniUi type={card.type} en={en} />
        <span className="wg-photo-tag">{card.kind === 'demo' ? labels.illustrative : labels.photo}</span>
      </span>
      <span className="wg-copy">
        <span className="wg-meta">
          <span className={card.kind === 'demo' ? 'wg-kind is-demo' : 'wg-kind'}>
            {card.kind === 'demo' ? labels.demo : labels.client}
          </span>
          <span>
            {card.city}
            {card.country === 'USA' ? ' · USA' : card.country === 'MEX' ? ' · MX' : ''}
          </span>
        </span>
        <strong className="wg-title">{card.name}</strong>
        <span className="wg-summary">{card.summary}</span>
        <span className="wg-open" aria-hidden="true">
          {labels.open} <span className="wg-arrow">→</span>
        </span>
      </span>
    </>
  )
}
