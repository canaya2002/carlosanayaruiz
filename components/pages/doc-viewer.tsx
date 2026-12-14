'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface Doc {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  el: HTMLAnchorElement
}

/**
 * Visor de documentos. Mejora progresiva sobre enlaces normales: cada
 * certificado es un `<a href="archivo.webp" data-doc>` que sin JS abre el
 * archivo. Con JS abre un `<dialog>` modal nativo (foco atrapado, Esc y
 * devolución del foco los pone el navegador) con anterior/siguiente por
 * botón, flechas del teclado y deslizamiento en touch.
 */
export function DocViewer({ labels }: { labels: { close: string; prev: string; next: string; of: string } }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [docs, setDocs] = useState<Doc[]>([])
  const [i, setI] = useState(0)
  const start = useRef<number | null>(null)

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLAnchorElement>('a[data-doc]')]
    const list = els.map((el) => ({
      el,
      src: el.getAttribute('href') ?? '',
      alt: el.dataset.alt ?? '',
      caption: el.dataset.caption ?? '',
      width: Number(el.dataset.w) || 1600,
      height: Number(el.dataset.h) || 1100,
    }))
    const handlers = els.map((el, idx) => {
      const h = (e: MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        setDocs(list)
        setI(idx)
        dialog.current?.showModal()
      }
      el.addEventListener('click', h)
      return h
    })
    return () => els.forEach((el, idx) => el.removeEventListener('click', handlers[idx]))
  }, [])

  const go = useCallback((d: number) => setI((n) => (n + d + docs.length) % docs.length), [docs.length])

  const doc = docs[i]
  return (
    <dialog
      ref={dialog}
      className="dv"
      aria-label={doc?.caption || labels.close}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        else if (e.key === 'ArrowLeft') go(-1)
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
      onPointerDown={(e) => {
        start.current = e.clientX
      }}
      onPointerUp={(e) => {
        if (start.current === null) return
        const dx = e.clientX - start.current
        start.current = null
        if (Math.abs(dx) > 50 && e.pointerType !== 'mouse') go(dx < 0 ? 1 : -1)
      }}
    >
      {doc ? (
        <div className="dv-body">
          <div className="dv-top">
            <p className="dv-count" aria-live="polite">
              {i + 1} {labels.of} {docs.length}
            </p>
            <button type="button" className="dv-btn" onClick={() => dialog.current?.close()} autoFocus>
              {labels.close} <span aria-hidden="true">×</span>
            </button>
          </div>
          <figure className="dv-figure">
            {/* eslint-disable-next-line @next/next/no-img-element -- el archivo ya es WebP optimizado; en el visor se lee a tamaño completo */}
            <img key={doc.src} src={doc.src} alt={doc.alt} width={doc.width} height={doc.height} decoding="async" />
            {doc.caption ? <figcaption>{doc.caption}</figcaption> : null}
          </figure>
          {docs.length > 1 ? (
            <div className="dv-nav">
              <button type="button" className="dv-btn" onClick={() => go(-1)}>
                <span aria-hidden="true">←</span> {labels.prev}
              </button>
              <button type="button" className="dv-btn" onClick={() => go(1)}>
                {labels.next} <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}
