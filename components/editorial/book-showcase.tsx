'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BookCover } from './book-cover'
import { LaunchNotice } from './launch-notice'
import type { BookFormat, BookFormatId, StoreLink } from '@/data/books'

/**
 * Héroe de la ficha: un solo estado de formato gobierna la portada, el switch
 * eBook / Audiolibro, el precio y lo que ofrece el botón.
 */
export function BookShowcase({
  en,
  covers,
  alts,
  coverNote,
  formats,
  links,
  notice,
  children,
}: {
  en: boolean
  covers: { ebook: string; audiobook: string }
  alts: { ebook: string; audiobook: string }
  coverNote?: string
  formats: BookFormat[]
  links: Record<BookFormatId, StoreLink[]>
  notice: { origin: string; whatsapp: string; mailto: string; privacyHref: string }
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
        <BookCover
          src={audio ? covers.audiobook : covers.ebook}
          alt={audio ? alts.audiobook : alts.ebook}
          square={audio}
          priority
        />
        <div className="bk-switch" role="group" aria-label={en ? 'Cover shown' : 'Portada que se muestra'}>
          {(['ebook', 'audiobook'] as const).map((id) => {
            const active = (id === 'audiobook') === audio
            return (
              <button key={id} type="button" aria-pressed={active} onClick={() => setFormat(id)}>
                {active ? (
                  <motion.span
                    layoutId="bk-switch-mark"
                    className="bk-switch-mark"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                  />
                ) : null}
                <span>{id === 'ebook' ? 'eBook' : en ? 'Audiobook' : 'Audiolibro'}</span>
              </button>
            )
          })}
        </div>
        {coverNote ? <p className="bk-cover-note">{coverNote}</p> : null}
      </div>

      <div className="bk-buy">
        <fieldset className="bk-formats">
          <legend>{en ? 'Format' : 'Formato'}</legend>
          {formats.map((item) => (
            <label key={item.id} data-active={item.id === format || undefined}>
              <input
                type="radio"
                name="bk-format"
                value={item.id}
                checked={item.id === format}
                onChange={() => setFormat(item.id)}
              />
              <span className="bk-format-name">{item.name}</span>
              <span className="bk-format-price">
                {item.price ? `$${item.price} MXN` : en ? 'Price set by each store' : 'Precio en cada tienda'}
              </span>
            </label>
          ))}
        </fieldset>
        <p className="bk-format-note" aria-live="polite">{current.note}</p>

        {stores.length ? (
          <p className="bk-stores">
            {stores.map((store) => (
              <a key={store.url} className="bk-btn" href={store.url} target="_blank" rel="noopener noreferrer">
                {en ? 'Buy on' : 'Comprar en'} {store.label}
              </a>
            ))}
          </p>
        ) : (
          <div id="aviso">
            <p className="bk-launch">
              {en ? 'Launch: January 1, 2027, 10:00 a.m. Mexico City' : 'Lanzamiento: 1 de enero de 2027, 10:00 CDMX'}
            </p>
            <LaunchNotice topic="book" en={en} detail={current.name} {...notice} />
          </div>
        )}
      </div>
    </div>
  )
}
