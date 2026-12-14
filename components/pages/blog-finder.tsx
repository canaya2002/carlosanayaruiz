'use client'

import { useRef, useState } from 'react'

/**
 * Filtro por clúster y búsqueda en cliente para el índice del blog.
 *
 * Mejora progresiva: el servidor pinta TODAS las entradas agrupadas por
 * clúster (lo que lee un crawler y una visita sin JS). Esto solo oculta con
 * `hidden` las que no coinciden; no re-renderiza la lista ni la duplica.
 * Busca en el texto visible de cada entrada (título, entradilla y fecha),
 * sin acentos ni mayúsculas.
 */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export function BlogFinder({
  clusters,
  total,
  list,
  en = false,
}: {
  en?: boolean
  clusters: { name: string; id: string; count: number }[]
  total: number
  /** Selector del contenedor que agrupa las secciones de clúster. */
  list: string
}) {
  const [q, setQ] = useState('')
  const [cluster, setCluster] = useState('all')
  const [shown, setShown] = useState(total)
  const index = useRef<{ el: HTMLElement; text: string; cluster: string }[] | null>(null)

  const apply = (nextQ: string, nextCluster: string) => {
    setQ(nextQ)
    setCluster(nextCluster)
    const root = document.querySelector(list)
    if (!root) return
    if (!index.current) {
      index.current = [...root.querySelectorAll<HTMLElement>('[data-post]')].map((el) => ({
        el,
        text: norm(el.textContent ?? ''),
        cluster: el.dataset.cluster ?? '',
      }))
    }
    const words = norm(nextQ).split(/\s+/).filter(Boolean)
    let n = 0
    for (const item of index.current) {
      const ok =
        (nextCluster === 'all' || item.cluster === nextCluster) &&
        words.every((w) => item.text.includes(w))
      item.el.hidden = !ok
      if (ok) n++
    }
    for (const sec of root.querySelectorAll<HTMLElement>('[data-cluster-section]')) {
      sec.hidden = !sec.querySelector('[data-post]:not([hidden])')
    }
    // Las bandas de «revisión gratis» entre clústeres sobran mientras se filtra.
    const filtering = nextCluster !== 'all' || words.length > 0
    for (const extra of root.querySelectorAll<HTMLElement>('[data-between]')) extra.hidden = filtering
    setShown(n)
  }

  return (
    <div className="bf" role="search">
      <label className="bf-search">
        <span className="bf-label">{en ? 'Search the blog' : 'Buscar en el blog'}</span>
        <input
          type="search"
          value={q}
          onChange={(e) => apply(e.target.value, cluster)}
          placeholder="RAG, Core Web Vitals, ransomware…"
          autoComplete="off"
          enterKeyHint="search"
        />
      </label>
      <div className="bf-chips" role="group" aria-label={en ? 'Filter by topic' : 'Filtrar por tema'}>
        <button type="button" className="wg-chip" aria-pressed={cluster === 'all'} onClick={() => apply(q, 'all')}>
          {en ? 'All' : 'Todos'} <span className="wg-n">{total}</span>
        </button>
        {clusters.map((c) => (
          <button
            key={c.id}
            type="button"
            className="wg-chip"
            aria-pressed={cluster === c.id}
            onClick={() => apply(q, c.id)}
          >
            {c.name} <span className="wg-n">{c.count}</span>
          </button>
        ))}
      </div>
      <p className="bf-status" aria-live="polite">
        {shown === total && cluster === 'all' && !q
          ? en ? `${total} articles published` : `${total} artículos publicados`
          : shown === 0
            ? en
              ? 'No article matches. Try another word or clear the filter.'
              : 'Ningún artículo coincide. Prueba con otra palabra o quita el filtro.'
            : en ? `${shown} of ${total} articles` : `${shown} de ${total} artículos`}
        {cluster !== 'all' || q ? (
          <button
            type="button"
            className="wg-reset"
            onClick={() => apply('', 'all')}
          >
            {en ? 'Clear filters' : 'Quitar filtros'}
          </button>
        ) : null}
      </p>
    </div>
  )
}
