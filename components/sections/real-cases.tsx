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
            <Link prefetch={false} href="/agenda" className="trust-modal-cta">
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
  const [isVisible, setIsVisible] = useState(false)
  const count = REAL_CASES.length
  const sectionRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const modalCase = modalId
    ? REAL_CASES.find((c) => c.id === modalId) ?? null
    : null
  const handleClose = useCallback(() => setModalId(null), [])

  // IntersectionObserver + visibilitychange to track isVisible
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && document.visibilityState === 'visible')
      },
      { rootMargin: '150px' }
    )
    observer.observe(el)

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsVisible(false)
      } else {
        // Re-check intersection when tab becomes visible again
        const rect = el.getBoundingClientRect()
        const inView =
          rect.bottom >= -150 &&
          rect.top <= window.innerHeight + 150
        setIsVisible(inView)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  const selectIdx = useCallback((i: number) => {
    setActiveIdx(i)
  }, [])

  // Lightweight setInterval auto-advance — only when conditions are met
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!isVisible || paused || !!modalId || reducedMotion) {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    intervalRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count)
    }, AUTO_MS)

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isVisible, paused, modalId, count])

  const item = REAL_CASES[activeIdx]
  const name = en ? item.name.en : item.name.es
  const deliverables = item.modules.slice(0, 3)

  const hoverPause = useCallback(() => setPaused(true), [])
  const hoverResume = useCallback(() => setPaused(false), [])

  const animationShouldRun = isVisible && !paused && !modalId
  const progressPlayState = animationShouldRun ? 'running' : 'paused'

  return (
    <div className="showcase-wrap" ref={sectionRef}>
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

      <div
        className="showcase-stage"
        onMouseEnter={hoverPause}
        onMouseLeave={hoverResume}
        onFocus={hoverPause}
        onBlur={hoverResume}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={`bg-${item.id}`}
            src={CASE_VISUALS[item.id] ?? ''}
            alt=""
            aria-hidden="true"
            className="showcase-stage-bg"
            initial={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1.08, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(12px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </AnimatePresence>
        <div className="showcase-stage-veil" aria-hidden="true" />

        <div className="showcase-view">
          <div className="showcase-demo">
            <CaseLiveDemo
              caseId={item.id}
              en={en}
              isVisible={isVisible && !modalId}
            />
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

      <div className="showcase-progress-strip">
        {REAL_CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className="showcase-progress-track"
            data-active={i === activeIdx ? '' : undefined}
            data-past={i < activeIdx ? '' : undefined}
            onClick={() => selectIdx(i)}
            aria-label={en ? c.name.en : c.name.es}
          >
            {i === activeIdx && (
              <span
                key={`beam-${activeIdx}`}
                className="showcase-progress-beam"
                style={{
                  animationDuration: `${AUTO_MS}ms`,
                  animationPlayState: progressPlayState,
                }}
              />
            )}
          </button>
        ))}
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
