import Image from 'next/image'
import { REAL_CASES, type RealCase } from '@/data/real-cases'

function CaseFigure({ item, en }: { item: RealCase; en: boolean }) {
  if (item.image) {
    const url = item.href
      ? new URL(item.href).hostname
      : undefined
    return (
      <figure className="case-browser" data-url={url}>
        <div className="case-browser-bar" aria-hidden="true">
          <span className="case-browser-dots"><span /></span>
          {url && <span className="case-browser-url">{url}</span>}
        </div>
        <Image
          src={item.image.src}
          alt={en ? item.image.alt.en : item.image.alt.es}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 1100px) 560px, 96vw"
        />
      </figure>
    )
  }

  return (
    <ul
      className="trust-metrics"
      aria-label={en ? 'Approved figures' : 'Cifras aprobadas'}
    >
      {item.metrics?.map((metric) => (
        <li key={metric.value + metric.label.es}>
          <strong>{metric.value}</strong>
          <span>{en ? metric.label.en : metric.label.es}</span>
        </li>
      ))}
    </ul>
  )
}

export function RealCaseCard({
  item,
  en,
}: {
  item: RealCase
  en: boolean
}) {
  const name = en ? item.name.en : item.name.es
  return (
    <article className="case-card trust-case" id={`caso-${item.id}`}>
      <CaseFigure item={item} en={en} />
      <p className="case-meta">
        <span>{en ? item.statusLabel.en : item.statusLabel.es}</span>
      </p>
      <h3>
        {item.href ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        ) : (
          name
        )}
      </h3>
      <p>{en ? item.summary.en : item.summary.es}</p>
    </article>
  )
}

export function RealCaseGrid({ en }: { en: boolean }) {
  return (
    <div className="case-grid case-grid-full">
      {REAL_CASES.map((item) => (
        <RealCaseCard key={item.id} item={item} en={en} />
      ))}
    </div>
  )
}
