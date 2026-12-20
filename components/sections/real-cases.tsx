'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { REAL_CASES, type RealCase } from '@/data/real-cases'
import { motion, AnimatePresence } from 'motion/react'
import { CaseLiveDemo } from './case-live-demos'

const AUTO_MS = 8000

function hexToRgb(hex: string) {
  const h = hex.replace('#', '')
  return `${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)}`
}

function accentVars(hex: string): React.CSSProperties {
  const rgb = hexToRgb(hex)
  return {
    '--case-accent': hex,
    '--case-accent-rgb': rgb,
    '--case-accent-light': `rgba(${rgb}, 0.65)`,
    '--case-accent-muted': `rgba(${rgb}, 0.25)`,
    '--case-glow': `rgba(${rgb}, 0.07)`,
    '--case-glow-b': `rgba(${rgb}, 0.04)`,
  } as React.CSSProperties
}

function useTilt(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if ('ontouchstart' in window) return

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      el.style.transform =
        `perspective(800px) rotateY(${x * 6}deg) rotateX(${y * -4}deg)`
    }

    const handleLeave = () => {
      el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)'
      const clear = () => { el.style.transition = '' }
      el.addEventListener('transitionend', clear, { once: true })
    }

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled])

  return ref
}

function MetricChips({
  metrics,
  en,
}: {
  metrics: RealCase['metrics']
  en: boolean
}) {
  if (!metrics || metrics.length === 0) return null
  const show = metrics.slice(0, 2)
  return (
    <div className="showcase-chips" aria-hidden="true">
      {show.map((m, i) => (
        <motion.div
          key={m.value}
          className="showcase-chip"
          data-pos={i}
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.95 }}
          transition={{
            type: 'spring',
            stiffness: 320,
            damping: 28,
            delay: 0.3 + i * 0.12,
          }}
        >
          <strong>{m.value}</strong>
          <span>{en ? m.label.en : m.label.es}</span>
        </motion.div>
      ))}
    </div>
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
    <motion.div
      className="trust-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="trust-modal"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
      >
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
      </motion.div>
    </motion.div>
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

function BrowserFrame({ item, en }: { item: RealCase; en: boolean }) {
  if (!item.image) return null
  const alt = en ? item.image.alt.en : item.image.alt.es
  return (
    <div className="browser-frame">
      <div className="browser-chrome">
        <div className="browser-dots" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="browser-bar">
          {item.href ? (
            <span className="browser-url">{item.href.replace('https://', '')}</span>
          ) : (
            <span className="browser-url">{en ? item.name.en : item.name.es}</span>
          )}
        </div>
      </div>
      <div className="browser-viewport">
        <Image
          src={item.image.src}
          alt={alt}
          width={item.image.width}
          height={item.image.height}
          sizes="(min-width: 768px) 540px, 90vw"
          loading="eager"
          unoptimized
        />
      </div>
    </div>
  )
}

export function RealCaseGrid({ en }: { en: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [viewMode, setViewMode] = useState<'real' | 'demo'>('real')
  const [modalId, setModalId] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const count = REAL_CASES.length
  const sectionRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tiltRef = useTilt(isVisible && viewMode === 'real')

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
    setViewMode('real')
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
    <div className="showcase-wrap" ref={sectionRef} style={accentVars(item.accent)}>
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
        style={accentVars(item.accent)}
        onMouseEnter={hoverPause}
        onMouseLeave={hoverResume}
        onFocus={hoverPause}
        onBlur={hoverResume}
      >
        <div className="showcase-stage-veil" aria-hidden="true" />

        <div className="showcase-view">
          <div className="showcase-demo" ref={tiltRef}>
            <div className="showcase-view-switch">
              <button
                type="button"
                className="view-sw"
                data-active={viewMode === 'real' ? '' : undefined}
                onClick={() => setViewMode('real')}
              >
                {en ? 'Live site' : 'Vista real'}
              </button>
              <button
                type="button"
                className="view-sw"
                data-active={viewMode === 'demo' ? '' : undefined}
                onClick={() => setViewMode('demo')}
              >
                {en ? 'Interactive demo' : 'Demo interactiva'}
              </button>
            </div>
            {viewMode === 'real' ? (
              <motion.div
                key={`real-${item.id}`}
                initial={{ opacity: 0, y: 10, scale: 0.985, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <BrowserFrame item={item} en={en} />
                <MetricChips metrics={item.metrics} en={en} />
              </motion.div>
            ) : (
              <motion.div
                key={`demo-${item.id}`}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <CaseLiveDemo
                  caseId={item.id}
                  en={en}
                  isVisible={isVisible && !modalId}
                />
              </motion.div>
            )}
          </div>

          <motion.div
            key={`info-${item.id}`}
            className="showcase-info"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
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
            </motion.div>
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

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalCase && (
              <CaseModal item={modalCase} en={en} onClose={handleClose} />
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
