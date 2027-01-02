'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { TEAM, type TeamMember } from '@/data/team'
import { motion, AnimatePresence } from 'motion/react'

const PHASES: Record<string, { es: string; en: string }> = {
  'carlos-anaya-ruiz': {
    es: 'Arquitectura y Entrega',
    en: 'Architecture & Delivery',
  },
  'juan-pablo-mendoza-alcazar': {
    es: 'Ingeniería e IA',
    en: 'Engineering & AI',
  },
  'ximena-fernanda-valdes-robles': {
    es: 'Crecimiento y Producto',
    en: 'Growth & Product',
  },
  'jorge-alejandro-cardenas-villasenor': {
    es: 'Consultoría y Operación',
    en: 'Consulting & Operations',
  },
}

const CARLOS_CREDS = {
  es: ['PMP', 'Scrum Master', '+40 proyectos', 'Desde mayo 2024'],
  en: ['PMP', 'Scrum Master', '+40 projects', 'Since May 2024'],
}

const PILLARS = [
  {
    es: 'Respaldo del equipo',
    en: 'Team backup',
    descEs: 'Cuatro personas en la entrega, no una sola agenda.',
    descEn: 'Four people on the delivery, not a single calendar.',
  },
  {
    es: 'Entregas documentadas',
    en: 'Documented deliveries',
    descEs: 'Cada avance por escrito, cada decisión con contexto.',
    descEn: 'Every milestone in writing, every decision with context.',
  },
  {
    es: 'Propiedad intelectual según contrato',
    en: 'Intellectual property under contract',
    descEs: 'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato.',
    descEn: 'The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract.',
  },
] as const

function TeamModal({
  person,
  en,
  onClose,
}: {
  person: TeamMember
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

  const isCarlos = person.slug === 'carlos-anaya-ruiz'

  return (
    <motion.div
      className="trust-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={person.name}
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
          <div className="team-modal-header">
            <Image
              src={person.image}
              alt={person.name}
              width={person.width}
              height={person.height}
              sizes="120px"
              className="team-modal-photo"
            />
            <div>
              <p className="trust-modal-label">
                {en ? person.role.en : person.role.es}
              </p>
              <h2 className="trust-modal-title">{person.name}</h2>
              <p className="team-modal-meta">
                {en ? person.since.en : person.since.es}
                <span aria-hidden="true"> · </span>
                {en ? person.place.en : person.place.es}
              </p>
            </div>
          </div>

          <div className="trust-modal-section">
            <p>{en ? person.bio.en : person.bio.es}</p>
          </div>

          {person.formation && (
            <div className="trust-modal-section">
              <h3>{en ? 'Education' : 'Formacion'}</h3>
              <p>{en ? person.formation.en : person.formation.es}</p>
            </div>
          )}

          {person.certs && person.certs.length > 0 && (
            <div className="trust-modal-section">
              <h3>{en ? 'Certifications' : 'Certificaciones'}</h3>
              <p className="trust-modal-tags">
                {person.certs.map((c) => (
                  <span key={c} className="trust-modal-tag">
                    {c}
                  </span>
                ))}
              </p>
            </div>
          )}

          {person.recognitions && person.recognitions.length > 0 && (
            <div className="trust-modal-section">
              <h3>{en ? 'Recognitions' : 'Reconocimientos'}</h3>
              <ul className="trust-modal-modules">
                {person.recognitions.map((r) => (
                  <li key={r.title}>
                    <strong>{r.title}</strong>
                    <span className="team-modal-recog-detail">
                      {en ? r.detail.en : r.detail.es}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!isCarlos &&
            person.background &&
            person.background.length > 0 && (
              <div className="trust-modal-section">
                <h3>{en ? 'Background' : 'Trayectoria'}</h3>
                <p className="trust-modal-tags">
                  {person.background.map((b) => (
                    <span key={b} className="trust-modal-tag">
                      {b}
                    </span>
                  ))}
                </p>
              </div>
            )}

          <div className="trust-modal-section">
            <h3>{en ? 'Specialties' : 'Especialidades'}</h3>
            <p className="trust-modal-tags">
              {person.specialties.map((s) => (
                <span key={s} className="trust-modal-tag">
                  {s}
                </span>
              ))}
            </p>
          </div>

          {person.domain && person.domain.length > 0 && (
            <div className="trust-modal-section">
              <h3>{en ? 'Domain' : 'Dominio'}</h3>
              <p className="trust-modal-tags">
                {person.domain.map((d) => (
                  <span key={d} className="trust-modal-tag">
                    {d}
                  </span>
                ))}
              </p>
            </div>
          )}

          <div className="trust-modal-footer">
            <Link prefetch={false} href="/agenda" className="trust-modal-cta">
              {en ? 'Talk to the team' : 'Hablar con el equipo'}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function PillarGraphicTeam() {
  return (
    <svg className="team-pillar-graphic" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="36" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="36" cy="36" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="16" x2="12" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="24" y1="16" x2="36" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <line x1="16" y1="36" x2="32" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle className="team-pulse-dot" cx="24" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}

function PillarGraphicDocs() {
  return (
    <svg className="team-pillar-graphic" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="10" y="6" width="28" height="36" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line className="team-doc-line team-doc-line-1" x1="16" y1="16" x2="32" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line className="team-doc-line team-doc-line-2" x1="16" y1="22" x2="28" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <line className="team-doc-line team-doc-line-3" x1="16" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <polyline
        points="16,34 20,38 30,28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="team-doc-check"
      />
    </svg>
  )
}

function PillarGraphicOwnership() {
  return (
    <svg className="team-pillar-graphic" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="18" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="17" y="24" width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="29" x2="24" y2="34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle className="team-lock-glow" cx="24" cy="31" r="2" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

const PILLAR_GRAPHICS = [PillarGraphicTeam, PillarGraphicDocs, PillarGraphicOwnership]

export function TeamBand({ en }: { en: boolean }) {
  const [activeSlug, setActiveSlug] = useState('carlos-anaya-ruiz')
  const [modalSlug, setModalSlug] = useState<string | null>(null)
  const [photosReady, setPhotosReady] = useState(false)
  useEffect(() => {
    const reveal = () => setPhotosReady(true)
    if (window.matchMedia('(min-width: 760px)').matches || document.readyState === 'complete') {
      reveal()
      return
    }
    window.addEventListener('load', reveal, { once: true })
    return () => window.removeEventListener('load', reveal)
  }, [])
  const modalPerson = modalSlug
    ? TEAM.find((m) => m.slug === modalSlug) ?? null
    : null
  const handleClose = useCallback(() => setModalSlug(null), [])

  return (
    <section
      className="saas-section team-band"
      id="equipo"
      aria-labelledby="equipo-title"
    >
      <div className="team-stage">
        <p className="team-kicker">{en ? 'The team' : 'El equipo'}</p>
        <h2 id="equipo-title">
          {en
            ? 'Carlos leads every project. The directors keep it moving.'
            : 'Carlos lidera cada proyecto. Sus directores lo sostienen.'}
        </h2>
        <p className="team-lead">
          {en
            ? 'Carlos personally leads every engagement, backed by engineering, growth, and operations. The work does not sit on a single calendar: each director owns a part of the delivery, so the project continues.'
            : 'Carlos dirige personalmente cada proyecto, respaldado por ingeniería, crecimiento y operación. El trabajo no depende de una sola agenda: cada director tiene una parte de la entrega, y el proyecto sigue.'}
        </p>

        <div className="team-gallery">
          {TEAM.map((person) => {
            const isActive = person.slug === activeSlug
            const isCarlos = person.slug === 'carlos-anaya-ruiz'
            const phase = PHASES[person.slug]

            return (
              <div
                key={person.slug}
                className="team-card"
                data-team-card={person.slug}
                data-expanded={isActive ? 'true' : 'false'}
              >
                <button
                  className="team-card-trigger"
                  type="button"
                  onClick={() => setActiveSlug(person.slug)}
                  aria-expanded={isActive}
                >
                  {photosReady ? (
                    <Image
                      src={person.image}
                      alt={person.name}
                      width={person.width}
                      height={person.height}
                      sizes="(min-width: 1024px) 280px, (min-width: 560px) 46vw, 92vw"
                      className="team-card-img"
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="team-card-img"
                      style={{ aspectRatio: `${person.width} / ${person.height}` }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="team-card-overlay">
                    <span className="team-card-role">
                      {en ? person.role.en : person.role.es}
                    </span>
                    <h3>{person.name}</h3>
                  </div>
                  <span
                    className="team-card-toggle"
                    aria-hidden="true"
                    data-open={isActive ? '' : undefined}
                  />
                </button>

                <div className="team-card-panel">
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={person.slug}
                        initial={{ opacity: 0, filter: 'blur(6px)', x: 12 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
                        exit={{ opacity: 0, filter: 'blur(6px)', x: -12 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="team-card-panel-inner"
                      >
                        <div className="team-card-eyebrow">
                          <span className="team-card-dot" />
                          {en ? person.role.en : person.role.es}
                        </div>

                        <p className="team-card-display-name">{person.name}</p>

                        <p className="team-card-bio">
                          {en ? person.bio.en : person.bio.es}
                        </p>

                        <div className="team-spec-table">
                          <div className="team-spec-row">
                            <span className="team-spec-label">
                              {en ? 'BACKGROUND' : 'TRAYECTORIA'}
                            </span>
                            <span className="team-spec-value">
                              {isCarlos
                                ? (en ? CARLOS_CREDS.en : CARLOS_CREDS.es).join(' · ')
                                : (person.background ?? []).join(' · ')}
                            </span>
                          </div>
                          {phase && (
                            <div className="team-spec-row">
                              <span className="team-spec-label">
                                {en ? 'OWNERSHIP' : 'RESPONSABILIDAD'}
                              </span>
                              <span className="team-spec-value">
                                {en ? phase.en : phase.es}
                                {' · '}
                                {person.specialties.slice(0, 3).join(' · ')}
                              </span>
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          className="team-card-cta"
                          onClick={(e) => {
                            e.stopPropagation()
                            setModalSlug(person.slug)
                          }}
                        >
                          {en
                            ? 'View full CV and background'
                            : 'Ver CV y trayectoria completa'}
                          <span className="team-cta-arrow" aria-hidden="true">→</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )
          })}
        </div>

        <ul
          className="team-pillars"
          aria-label={
            en ? 'Operational continuity' : 'Continuidad operativa'
          }
        >
          {PILLARS.map((p, i) => {
            const Graphic = PILLAR_GRAPHICS[i]
            return (
              <li className="team-pillar" key={p.es}>
                <span className="team-pillar-graphic-wrap" aria-hidden="true">
                  <Graphic />
                </span>
                <div>
                  <strong>{en ? p.en : p.es}</strong>
                  <span>{en ? p.descEn : p.descEs}</span>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="section-more" style={{ marginTop: '1.2rem' }}>
          <Link href="/sobre-mi" className="team-link">
            {en ? 'More about the team' : 'Mas del equipo'}
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalPerson && (
              <TeamModal
                person={modalPerson}
                en={en}
                onClose={handleClose}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
