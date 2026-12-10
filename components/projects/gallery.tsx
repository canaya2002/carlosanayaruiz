'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { ProductMock, type MockVariant } from '@/components/visuals/product-mock'

export interface GalleryCard {
  id: string
  href: string
  hash?: boolean
  name: string
  city: string
  country: 'MEX' | 'USA' | 'OTHER'
  kind: 'demo' | 'cliente'
  summary: string
  mock: MockVariant
  tone: string
  locale: 'es' | 'en'
}

interface Labels {
  title: string
  lead: string
  all: string
  clients: string
  demos: string
  anywhere: string
  mexico: string
  usa: string
  demo: string
  client: string
  empty: string
}

export function ProjectGallery({
  cards,
  labels,
}: {
  cards: GalleryCard[]
  labels: Labels
}) {
  const [kind, setKind] = useState<'all' | 'cliente' | 'demo'>('all')
  const [country, setCountry] = useState<'all' | 'MEX' | 'USA'>('all')
  const shown = useMemo(
    () =>
      cards.filter(
        (card) =>
          (kind === 'all' || card.kind === kind) &&
          (country === 'all' || card.country === country)
      ),
    [cards, kind, country]
  )

  return (
    <div className="project-gallery">
      <h2>{labels.title}</h2>
      <p>{labels.lead}</p>
      <div className="gallery-filters" role="group" aria-label={labels.title}>
        {(
          [
            ['all', labels.all],
            ['cliente', labels.clients],
            ['demo', labels.demos],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={kind === id}
            onClick={() => setKind(id)}
          >
            {label}
          </button>
        ))}
        <span className="gallery-split" aria-hidden="true" />
        {(
          [
            ['all', labels.anywhere],
            ['MEX', labels.mexico],
            ['USA', labels.usa],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={country === id}
            onClick={() => setCountry(id)}
          >
            {label}
          </button>
        ))}
      </div>
      {shown.length === 0 ? <p className="gallery-empty">{labels.empty}</p> : null}
      <ul className="gallery-grid">
        {shown.map((card) => (
          <li key={card.id}>
            {card.hash ? (
              <a href={card.href}>
                <CardBody card={card} labels={labels} />
              </a>
            ) : (
              <Link href={{ pathname: '/proyectos/[slug]', params: { slug: card.href } }}>
                <CardBody card={card} labels={labels} />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function CardBody({ card, labels }: { card: GalleryCard; labels: Labels }) {
  return (
    <>
      <ProductMock variant={card.mock} tone={card.tone} locale={card.locale} />
      <span className="gallery-copy">
        <span className={card.kind === 'demo' ? 'badge demo' : 'badge'}>
          {card.kind === 'demo' ? labels.demo : labels.client}
        </span>
        <strong>{card.name}</strong>
        <em>
          {card.city}
          {card.country === 'USA' ? ' · USA' : card.country === 'MEX' ? ' · MX' : ''}
        </em>
        <p>{card.summary}</p>
      </span>
    </>
  )
}
