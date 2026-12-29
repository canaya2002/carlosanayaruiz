'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Book3D } from './book-3d'
import { LaunchNotice } from './launch-notice'
import type { BookFormat, BookFormatId, StoreLink } from '@/data/books'

/**
 * Héroe de la ficha: un solo estado de formato gobierna el objeto 3D, el
 * precio y lo que ofrece el botón.
 */
export function BookShowcase({
  en,
  covers,
  alts,
  spine,
  coverNote,
  formats,
  links,
  notice,
  meta,
  children,
}: {
  en: boolean
  covers: { ebook: string; audiobook: string }
  alts: { ebook: string; audiobook: string }
  spine: string
  coverNote?: string
  formats: BookFormat[]
  links: Record<BookFormatId, StoreLink[]>
  notice: { origin: string; whatsapp: string; mailto: string; privacyHref: string }
  /** Datos de la edición, pintados en el servidor. */
  meta: ReactNode
  /** Titular y entradilla, pintados en el servidor. */
  children: ReactNode
}) {
  const [format, setFormat] = useState<BookFormatId>('ebook')
  const reduced = useReducedMotion()
  const audio = format === 'audiobook'
  const current = formats.find((f) => f.id === format) ?? formats[0]
  const stores = links[format]

  return (
    <div className="bk-hero">
      <div className="bk-hero-copy">{children}</div>

      <div className="bk-hero-object">
        <Book3D
          src={audio ? covers.audiobook : covers.ebook}
          alt={audio ? alts.audiobook : alts.ebook}
          spine={spine}
          square={audio}
          opening
          priority
        />
        <fieldset className="bk-pick">
          <legend className="sr-only">{en ? 'Format' : 'Formato'}</legend>
          {formats.map((item) => (
            <label key={item.id}>
              <input
                type="radio"
                name="bk-format"
                value={item.id}
                checked={item.id === format}
                onChange={() => setFormat(item.id)}
              />
              {item.id === format ? (
                <motion.span
                  layoutId="bk-pick-mark"
                  className="bk-pick-mark"
                  transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 0.7, 0.2, 1] }}
                />
              ) : null}
              <span>{item.name}</span>
            </label>
          ))}
        </fieldset>
        {coverNote ? <p className="bk-cover-note">{coverNote}</p> : null}
      </div>

      <div className="bk-buy" id="aviso">
        <div className="bk-offer" aria-live="polite">
          <p className="bk-price">
            {current.price ? `$${current.price} MXN` : en ? 'Price set by each store' : 'Precio en cada tienda'}
          </p>
          <p className="bk-offer-note">{current.note}</p>
        </div>

        {stores.length ? (
          <p className="bk-stores">
            {stores.map((store) => (
              <a key={store.url} className="bk-btn" href={store.url} target="_blank" rel="noopener noreferrer">
                {en ? 'Buy on' : 'Comprar en'} {store.label}
              </a>
            ))}
          </p>
        ) : (
          <LaunchNotice topic="book" en={en} detail={current.name} {...notice} />
        )}
      </div>

      {meta}
    </div>
  )
}
