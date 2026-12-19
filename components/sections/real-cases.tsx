'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from '@/i18n/navigation'
import { REAL_CASES, type RealCase } from '@/data/real-cases'
import { motion, AnimatePresence } from 'motion/react'
import { CaseLiveDemo } from './case-live-demos'

const AUTO_MS = 8000

const CASE_VISUALS: Record<string, string> = {
  mesivia: '/visuals/cases/mesivia-studio.webp',
  obsivia: '/visuals/cases/obsivia-studio.webp',
  'ia-guard': '/visuals/cases/iaguard-studio.webp',
  astrova: '/visuals/cases/astrova-studio.webp',
  inmigracion: '/visuals/cases/legal-studio.webp',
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
          type="button"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="trust-modal-body">
          <p className="trust-modal-label">
            {en ? item.statusLabel.en : item.statusLabel.es}
          </p>
          <h2 className="trust-modal-title">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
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
  const [paused, setPaused] = useState(false)
  const [, setProgress] = useState(0)
  const count = REAL_CASES.length
  const rafRef = useRef(0)
  const startRef = useRef(0)

  const modalCase = modalId
    ? REAL_CASES.find((c) => c.id === modalId) ?? null
    : null
  const handleClose = useCallback(() => setModalId(null), [])

  const resetTimer = useCallback(() => {
    startRef.current = Date.now()
    setProgress(0)
  }, [])

  const selectIdx = useCallback(
    (i: number) => {
      setActiveIdx(i)
      resetTimer()
    },
    [resetTimer]
  )

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return

    if (!startRef.current) startRef.current = Date.now()

    let running = true
    const tick = () => {
      if (!running) return
      const elapsed = Date.now() - startRef.current
      const pct = Math.min(elapsed / AUTO_MS, 1)
      setProgress(pct)
      if (pct >= 1) {
        setActiveIdx((p) => (p + 1) % count)
        startRef.current = Date.now()
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      running = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [paused, count])

  const item = REAL_CASES[activeIdx]
  const name = en ? item.name.en : item.name.es
  const deliverables = item.modules.slice(0, 3)

  const goPrev = useCallback(() => {
    setActiveIdx((p) => (p - 1 + count) % count)
    resetTimer()
  }, [count, resetTimer])

  const goNext = useCallback(() => {
    setActiveIdx((p) => (p + 1) % count)
    resetTimer()
  }, [count, resetTimer])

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
            onClick={() => selectIdx(i)}
            type="button"
          >
            {en ? c.name.en : c.name.es}
            {i === activeIdx && (
              <motion.span
                className="showcase-tab-pill"
                layoutId="case-tab-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="showcase-stage">
        <AnimatePresence mode="wait">
          <motion.img
            key={`bg-${item.id}`}
            src={CASE_VISUALS[item.id] ?? ''}
            alt=""
            aria-hidden="true"
            className="showcase-stage-bg"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </AnimatePresence>
        <div className="showcase-stage-veil" aria-hidden="true" />

        <div className="showcase-view">
          <div className="showcase-demo">
            <CaseLiveDemo caseId={item.id} en={en} />
          </div>

          <div className="showcase-info">
            <span className="showcase-eyebrow">
              {en ? item.statusLabel.en : item.statusLabel.es}
            </span>
            <h3 className="showcase-name">{name}</h3>
            <p className="showcase-summary">
              {en ? item.cardSummary.en : item.cardSummary.es}
            </p>

            <ul className="showcase-deliverables">
              {deliverables.map((m) => (
                <li key={m.es} className="showcase-deliverable">
                  <span className="showcase-check-mark" aria-hidden="true" />
                  <span>{en ? m.en : m.es}</span>
                </li>
              ))}
            </ul>

            <div className="showcase-stack-row">
              {item.stack.map((s) => (
                <span key={s} className="showcase-tech">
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
      </div>

      <div className="showcase-nav">
        <button
          type="button"
          className="showcase-arrow"
          onClick={goPrev}
          aria-label={en ? 'Previous project' : 'Proyecto anterior'}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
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
              onClick={() => selectIdx(i)}
              aria-label={en ? c.name.en : c.name.es}
            />
          ))}
        </div>

        <button
          type="button"
          className="showcase-pause"
          onClick={() => {
            setPaused((p) => !p)
            if (paused) resetTimer()
          }}
          aria-label={paused ? (en ? 'Play' : 'Reanudar') : (en ? 'Pause' : 'Pausar')}
        >
          {paused ? (
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75A.75.75 0 007.25 3h-1.5zM12.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75a.75.75 0 00-.75-.75h-1.5z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="showcase-arrow"
          onClick={goNext}
          aria-label={en ? 'Next project' : 'Siguiente proyecto'}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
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
