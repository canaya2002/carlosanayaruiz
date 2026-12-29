import type { BookQuote } from '@/data/books'

/**
 * Pasajes del libro. La tinta se asienta línea por línea con el scroll, solo
 * con CSS (`view()`): el texto queda entero en un nodo, y sin soporte o con
 * movimiento reducido se lee completo desde el principio.
 */
export function BookQuotes({ quotes, en }: { quotes: BookQuote[]; en: boolean }) {
  return (
    <div className="bk-quotes">
      {quotes.map((quote) => (
        <figure key={quote.id} className="bk-quote">
          <figcaption>
            {quote.mark ? <span className="bk-quote-mark" aria-hidden="true">{quote.mark}</span> : null}
            <span>{quote.place}</span>
          </figcaption>
          <blockquote>
            <p>
              <span className="bk-ink">{en ? `“${quote.text}”` : `«${quote.text}»`}</span>
            </p>
          </blockquote>
        </figure>
      ))}
    </div>
  )
}
