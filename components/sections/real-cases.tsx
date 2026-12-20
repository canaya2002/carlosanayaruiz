'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { REAL_CASES, type RealCase } from '@/data/real-cases'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react'
import { CaseLiveDemo } from './case-live-demos'

const AUTO_MS = 7500
const SPRING = { stiffness: 400, damping: 30 }
const TILT_SPRING = { stiffness: 150, damping: 20 }
const TILT_IN = [-0.5, 0.5]
const TILT_RX = [4, -4]
const TILT_RY = [-6, 6]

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
              <h3>{en ? 'Verified metrics' : 'Metricas verificadas'}</h3>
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
          <span />
          <span />
          <span />
        </div>
        <div className="browser-bar">
          {item.href ? (
            <span className="browser-url">
              {item.href.replace('https://', '')}
            </span>
          ) : (
            <span className="browser-url">
              {en ? item.name.en : item.name.es}
            </span>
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
  const glareRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useRef(false)

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rawRotateX = useTransform(tiltY, TILT_IN, TILT_RX)
  const rawRotateY = useTransform(tiltX, TILT_IN, TILT_RY)
  const rotateX = useSpring(rawRotateX, TILT_SPRING)
  const rotateY = useSpring(rawRotateY, TILT_SPRING)

  const modalCase = modalId
    ? REAL_CASES.find((c) => c.id === modalId) ?? null
    : null
  const handleClose = useCallback(() => setModalId(null), [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    reducedMotion.current =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(
          entry.isIntersecting && document.visibilityState === 'visible'
        )
      },
      { rootMargin: '150px' }
    )
    observer.observe(el)
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        setIsVisible(false)
      } else {
        const rect = el.getBoundingClientRect()
        setIsVisible(
          rect.bottom >= -150 && rect.top <= window.innerHeight + 150
        )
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

  useEffect(() => {
    if (!isVisible || paused || !!modalId || reducedMotion.current) {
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
  const deliverables = item.modules.slice(0, 4)

  const hoverPause = useCallback(() => setPaused(true), [])
  const hoverResume = useCallback(() => setPaused(false), [])

  const animationShouldRun = isVisible && !paused && !modalId
  const progressPlayState = animationShouldRun ? 'running' : 'paused'

  const handleTiltMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion.current || 'ontouchstart' in window) return
      const rect = e.currentTarget.getBoundingClientRect()
      tiltX.set((e.clientX - rect.left) / rect.width - 0.5)
      tiltY.set((e.clientY - rect.top) / rect.height - 0.5)
      if (glareRef.current) {
        const px = ((e.clientX - rect.left) / rect.width) * 100
        const py = ((e.clientY - rect.top) / rect.height) * 100
        glareRef.current.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.25), transparent 60%)`
        glareRef.current.style.opacity = '1'
      }
    },
    [tiltX, tiltY]
  )

  const handleTiltLeave = useCallback(() => {
    tiltX.set(0)
    tiltY.set(0)
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }, [tiltX, tiltY])

  const sectionVars = useMemo(() => accentVars(item.accent), [item.accent])

  return (
    <div className="v5-cases-section" ref={sectionRef} style={sectionVars}>
      {/* Aurora atmosphere */}
      <div className="v5-atmo" aria-hidden="true">
        <div
          className="v5-orb v5-orb-a"
          style={{ background: item.accent }}
        />
        <div
          className="v5-orb v5-orb-b"
          style={{ background: item.accent, opacity: 0.18 }}
        />
        <div
          className="v5-orb v5-orb-c"
          style={{ background: item.accent, opacity: 0.14 }}
        />
      </div>

      {/* Architectural grid */}
      <div className="v5-grid" aria-hidden="true" />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: 'clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 3vw, 2rem)',
        }}
      >
        {/* Tab pills */}
        <div
          className="v5-tabs"
          role="tablist"
          aria-label={en ? 'Projects' : 'Proyectos'}
        >
          {REAL_CASES.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={i === activeIdx}
              className="v5-tab"
              data-active={i === activeIdx ? '' : undefined}
              onClick={() => selectIdx(i)}
              type="button"
            >
              {en ? c.name.en : c.name.es}
              {i === activeIdx && (
                <motion.span
                  className="v5-tab-glow"
                  layoutId="v5-tab-glow"
                  style={{ background: item.accent }}
                  transition={{ type: 'spring', ...SPRING }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Stage with shimmer border */}
        <div
          className="v5-stage"
          onMouseEnter={hoverPause}
          onMouseLeave={hoverResume}
          onFocus={hoverPause}
          onBlur={hoverResume}
        >
          <div className="v5-shimmer" aria-hidden="true" />
          <div className="v5-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={`case-${item.id}`}
                className="v5-content"
                initial={{ opacity: 0, x: 20, scale: 0.985 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.98 }}
                transition={{
                  duration: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Left: visual */}
                <div className="v5-left">
                  <div className="v5-switch">
                    <button
                      type="button"
                      className="v5-sw-btn"
                      data-active={viewMode === 'real' ? '' : undefined}
                      onClick={() => setViewMode('real')}
                    >
                      {en ? 'Live site' : 'Vista real'}
                      {viewMode === 'real' && (
                        <motion.span
                          className="v5-sw-pill"
                          layoutId="v5-sw-pill"
                          transition={{ type: 'spring', ...SPRING }}
                        />
                      )}
                    </button>
                    <button
                      type="button"
                      className="v5-sw-btn"
                      data-active={viewMode === 'demo' ? '' : undefined}
                      onClick={() => setViewMode('demo')}
                    >
                      {en ? 'Interactive demo' : 'Demo interactiva'}
                      {viewMode === 'demo' && (
                        <motion.span
                          className="v5-sw-pill"
                          layoutId="v5-sw-pill"
                          transition={{ type: 'spring', ...SPRING }}
                        />
                      )}
                    </button>
                  </div>

                  {viewMode === 'real' ? (
                    <motion.div
                      className="v5-frame"
                      style={{
                        rotateX,
                        rotateY,
                        transformPerspective: 800,
                      }}
                      onMouseMove={handleTiltMove}
                      onMouseLeave={handleTiltLeave}
                    >
                      <BrowserFrame item={item} en={en} />
                      <div ref={glareRef} className="v5-glare" />
                    </motion.div>
                  ) : (
                    <CaseLiveDemo
                      caseId={item.id}
                      en={en}
                      isVisible={isVisible && !modalId}
                    />
                  )}

                  {/* Metric dock BELOW the viewport — fixed overlap */}
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="v5-dock">
                      {item.metrics.slice(0, 4).map((m, i) => (
                        <motion.div
                          key={`${item.id}-${m.value}`}
                          className="v5-chip"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 26,
                            delay: 0.2 + i * 0.08,
                          }}
                        >
                          <strong>{m.value}</strong>
                          <span>{en ? m.label.en : m.label.es}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: editorial */}
                <div className="v5-right">
                  <div className="v5-info-top">
                    <span className="v5-idx">
                      {String(activeIdx + 1).padStart(2, '0')} /{' '}
                      {String(count).padStart(2, '0')}
                    </span>
                    <span className="v5-status">
                      <span
                        className="v5-dot"
                        style={{ background: item.accent }}
                      />
                      {en ? item.statusLabel.en : item.statusLabel.es}
                    </span>
                  </div>

                  <h3 className="v5-title">{name}</h3>
                  <p className="v5-summary">
                    {en ? item.cardSummary.en : item.cardSummary.es}
                  </p>

                  {/* Deliverables micro-cards */}
                  <div className="v5-modules">
                    {deliverables.map((m, i) => (
                      <motion.div
                        key={m.es}
                        className="v5-mod"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 26,
                          delay: 0.15 + i * 0.06,
                        }}
                      >
                        <span
                          className="v5-mod-dot"
                          style={{ background: item.accent }}
                        />
                        <span>{en ? m.en : m.es}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Stack pills */}
                  <div className="v5-techs">
                    {item.stack.map((s, i) => (
                      <motion.span
                        key={s}
                        className="v5-tech"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 26,
                          delay: 0.25 + i * 0.04,
                        }}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>

                  {/* Scope block */}
                  <div className="v5-scope">
                    <span className="v5-scope-label">
                      {en ? 'Architecture' : 'Arquitectura'}
                    </span>
                    <div className="v5-scope-item">
                      <strong>{item.modules.length}</strong>
                      <span>{en ? 'modules' : 'módulos'}</span>
                    </div>
                    <div className="v5-scope-item">
                      <strong>{item.stack.length}</strong>
                      <span>{en ? 'technologies' : 'tecnologías'}</span>
                    </div>
                  </div>

                  {/* CTA button */}
                  <button
                    type="button"
                    className="v5-cta-btn"
                    onClick={() => setModalId(item.id)}
                  >
                    {en ? 'View full case' : 'Ver caso completo'}
                    <span className="v5-cta-arrow" aria-hidden="true">
                      →
                    </span>
                    <span className="v5-cta-shine" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Progress strip */}
        <div className="v5-progress">
          {REAL_CASES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className="v5-track"
              data-active={i === activeIdx ? '' : undefined}
              data-past={i < activeIdx ? '' : undefined}
              onClick={() => selectIdx(i)}
              aria-label={en ? c.name.en : c.name.es}
            >
              {i === activeIdx && (
                <span
                  key={`beam-${activeIdx}`}
                  className="v5-beam"
                  style={{
                    animationDuration: `${AUTO_MS}ms`,
                    animationPlayState: progressPlayState,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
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
