'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link } from '@/i18n/navigation'
import {
  REAL_CASES,
  type RealCase,
} from '@/data/real-cases'
import { CaseLiveDemo } from './case-live-demos'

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
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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
            <h3>{en ? 'Solution' : 'Solucion'}</h3>
            <p>{en ? item.solution.en : item.solution.es}</p>
          </div>

          <div className="trust-modal-section">
            <h3>{en ? 'Modules' : 'Modulos'}</h3>
            <ul className="trust-modal-modules">
              {item.modules.map((m) => (
                <li key={m.es}>{en ? m.en : m.es}</li>
              ))}
            </ul>
          </div>

          {item.metrics && item.metrics.length > 0 && (
            <div className="trust-modal-section">
              <h3>
                {en ? 'Verified metrics' : 'Metricas verificadas'}
              </h3>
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
                : 'Agendar diagnostico para un proyecto similar'}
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
    <article className="showcase-quick-card" id={`caso-${item.id}`}>
      <button
        className="showcase-quick-trigger"
        onClick={onClick}
        type="button"
        aria-label={`${en ? 'Explore case' : 'Explorar caso'}: ${name}`}
      >
        <span className="showcase-quick-meta">
          {en ? item.statusLabel.en : item.statusLabel.es}
        </span>
        <h3>{name}</h3>
        <p>{en ? item.cardSummary.en : item.cardSummary.es}</p>
      </button>
    </article>
  )
}

export function RealCaseGrid({ en }: { en: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [modalId, setModalId] = useState<string | null>(null)
  const count = REAL_CASES.length

  const modalCase = modalId
    ? REAL_CASES.find((c) => c.id === modalId) ?? null
    : null
  const handleClose = useCallback(() => setModalId(null), [])

  const item = REAL_CASES[activeIdx]
  const name = en ? item.name.en : item.name.es

  const goPrev = useCallback(
    () => setActiveIdx((p) => (p - 1 + count) % count),
    [count]
  )
  const goNext = useCallback(
    () => setActiveIdx((p) => (p + 1) % count),
    [count]
  )

  return (
    <div className="showcase-wrap">
      <div
        className="showcase-tabs"
        role="tablist"
        aria-label={en ? 'Projects' : 'Proyectos'}
      >
        {REAL_CASES.map((c, i) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={i === activeIdx}
            className="showcase-tab"
            data-active={i === activeIdx ? '' : undefined}
            onClick={() => setActiveIdx(i)}
            type="button"
          >
            {en ? c.name.en : c.name.es}
          </button>
        ))}
        <span
          className="showcase-tab-rail"
          aria-hidden="true"
          style={
            {
              '--active': activeIdx,
              '--count': count,
            } as React.CSSProperties
          }
        />
      </div>

      <div className="showcase-view">
        <div className="showcase-demo">
          <CaseLiveDemo caseId={item.id} en={en} />
        </div>

        <div className="showcase-info">
          <span className="showcase-status">
            {en ? item.statusLabel.en : item.statusLabel.es}
          </span>
          <h3 className="showcase-name">{name}</h3>
          <p className="showcase-summary">
            {en ? item.cardSummary.en : item.cardSummary.es}
          </p>
          <div className="showcase-stack">
            {item.stack.map((s) => (
              <span key={s} className="showcase-chip">
                {s}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="showcase-cta"
            onClick={() => setModalId(item.id)}
          >
            {en ? 'View full case' : 'Ver caso completo'}
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </div>

      <div className="showcase-nav">
        <button
          type="button"
          className="showcase-arrow"
          onClick={goPrev}
          aria-label={en ? 'Previous project' : 'Proyecto anterior'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="showcase-dots">
          {REAL_CASES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className="showcase-dot"
              data-active={i === activeIdx ? '' : undefined}
              onClick={() => setActiveIdx(i)}
              aria-label={en ? c.name.en : c.name.es}
            />
          ))}
        </div>
        <button
          type="button"
          className="showcase-arrow"
          onClick={goNext}
          aria-label={en ? 'Next project' : 'Siguiente proyecto'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {modalCase &&
        typeof document !== 'undefined' &&
        createPortal(
          <CaseModal item={modalCase} en={en} onClose={handleClose} />,
          document.body
        )}
    </div>
  )
}
