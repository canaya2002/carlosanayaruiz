'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import {
  REAL_CASES,
  CASE_CATEGORIES,
  type RealCase,
  type CaseCategory,
} from '@/data/real-cases'
import { TiltCard } from '@/components/ui/tilt-card'

function CaseFigure({ item, en }: { item: RealCase; en: boolean }) {
  if (item.image) {
    const url = item.href ? new URL(item.href).hostname : undefined
    return (
      <figure className="case-browser" data-url={url}>
        <div className="case-browser-bar" aria-hidden="true">
          <span className="case-browser-dots">
            <span />
          </span>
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

function CaseModal({
  item,
  en,
  onClose,
}: {
  item: RealCase
  en: boolean
  onClose: () => void
}) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  const name = en ? item.name.en : item.name.es

  return (
    <div
      className="trust-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={name}
    >
      <div className="trust-modal">
        <button
          className="trust-modal-close"
          onClick={onClose}
          aria-label={en ? 'Close' : 'Cerrar'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="trust-modal-body">
          <p className="trust-modal-label">
            {en ? item.statusLabel.en : item.statusLabel.es}
          </p>
          <h2 className="trust-modal-title">
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {name}
                <span aria-hidden="true"> ↗</span>
              </a>
            ) : (
              name
            )}
          </h2>

          <div className="trust-modal-section">
            <h3>{en ? 'Challenge' : 'Reto'}</h3>
            <p>{en ? item.challenge.en : item.challenge.es}</p>
          </div>

          <div className="trust-modal-section">
            <h3>{en ? 'Solution' : 'Solución'}</h3>
            <p>{en ? item.solution.en : item.solution.es}</p>
          </div>

          <div className="trust-modal-section">
            <h3>{en ? 'Modules' : 'Módulos'}</h3>
            <ul className="trust-modal-modules">
              {item.modules.map((m) => (
                <li key={m.es}>{en ? m.en : m.es}</li>
              ))}
            </ul>
          </div>

          {item.metrics && item.metrics.length > 0 && (
            <div className="trust-modal-section">
              <h3>{en ? 'Verified metrics' : 'Métricas verificadas'}</h3>
              <ul className="trust-modal-metrics">
                {item.metrics.map((metric) => (
                  <li key={metric.value}>
                    <strong>{metric.value}</strong>{' '}
                    {en ? metric.label.en : metric.label.es}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="trust-modal-section">
            <h3>Stack</h3>
            <p className="trust-modal-tags">
              {item.stack.map((s) => (
                <span key={s} className="trust-modal-tag">
                  {s}
                </span>
              ))}
            </p>
          </div>

          {item.transparency && (
            <p className="trust-modal-note">
              {en ? item.transparency.en : item.transparency.es}
            </p>
          )}

          <div className="trust-modal-footer">
            <Link href="/agenda" className="trust-modal-cta">
              {en
                ? 'Book a diagnostic for a similar project'
                : 'Agendar diagnóstico para un proyecto similar'}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function RealCaseCard({
  item,
  en,
  onClick,
}: {
  item: RealCase
  en: boolean
  onClick?: () => void
}) {
  const name = en ? item.name.en : item.name.es
  return (
    <TiltCard as="article" maxTilt={4} className="case-card trust-case" id={`caso-${item.id}`}>
      <button
        className="case-trigger"
        data-case-trigger={item.id}
        onClick={onClick}
        type="button"
        aria-label={`${en ? 'Explore case' : 'Explorar caso'}: ${name}`}
      >
        <CaseFigure item={item} en={en} />
        <div className="case-trigger-body">
          <p className="case-meta">
            <span>{en ? item.statusLabel.en : item.statusLabel.es}</span>
          </p>
          <h3>{name}</h3>
          <p className="case-trigger-summary">
            {en ? item.cardSummary.en : item.cardSummary.es}
          </p>
          <span className="case-trigger-cta" aria-hidden="true">
            {en ? 'Explore case' : 'Explorar caso'}
            <span> →</span>
          </span>
        </div>
      </button>
    </TiltCard>
  )
}

export function RealCaseGrid({ en }: { en: boolean }) {
  const [filter, setFilter] = useState<CaseCategory | 'all'>('all')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered =
    filter === 'all'
      ? REAL_CASES
      : REAL_CASES.filter((c) => c.category === filter)

  const openCase = openId
    ? REAL_CASES.find((c) => c.id === openId) ?? null
    : null

  const handleClose = useCallback(() => setOpenId(null), [])

  return (
    <>
      <div className="case-filter-bar" role="tablist" aria-label={en ? 'Filter by category' : 'Filtrar por categoría'}>
        {CASE_CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={filter === cat.key}
            className="case-filter-pill"
            data-active={filter === cat.key ? '' : undefined}
            onClick={() => setFilter(cat.key)}
            type="button"
          >
            {en ? cat.label.en : cat.label.es}
          </button>
        ))}
      </div>
      <div className="case-grid case-grid-full">
        {filtered.map((item) => (
          <RealCaseCard
            key={item.id}
            item={item}
            en={en}
            onClick={() => setOpenId(item.id)}
          />
        ))}
      </div>
      {openCase &&
        typeof document !== 'undefined' &&
        createPortal(
          <CaseModal item={openCase} en={en} onClose={handleClose} />,
          document.body
        )}
    </>
  )
}
