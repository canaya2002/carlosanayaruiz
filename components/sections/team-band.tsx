'use client'

import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { TEAM, type TeamMember } from '@/data/team'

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
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    es: 'Entregas documentadas',
    en: 'Documented deliveries',
    descEs: 'Cada avance por escrito, cada decisión con contexto.',
    descEn: 'Every milestone in writing, every decision with context.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    es: '100 % propiedad del cliente',
    en: '100% client ownership',
    descEs: 'Al liquidar, la propiedad intelectual es tuya.',
    descEn: 'Once settled, the intellectual property is yours.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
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
    <div
      className="trust-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={person.name}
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
            <Link href="/agenda" className="trust-modal-cta">
              {en ? 'Talk to the team' : 'Hablar con el equipo'}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TeamBand({ en }: { en: boolean }) {
  const [activeSlug, setActiveSlug] = useState('carlos-anaya-ruiz')
  const [modalSlug, setModalSlug] = useState<string | null>(null)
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
            const creds = isCarlos
              ? en
                ? CARLOS_CREDS.en
                : CARLOS_CREDS.es
              : person.background ?? []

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
                  aria-label={`${en ? 'View' : 'Ver'}: ${person.name}`}
                  aria-expanded={isActive}
                >
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={person.width}
                    height={person.height}
                    sizes="(min-width: 1024px) 280px, (min-width: 560px) 46vw, 92vw"
                    className="team-card-img"
                  />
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
                  <div>
                    <div className="team-card-pill">
                      <span className="team-card-pill-dot" />
                      {en ? person.role.en : person.role.es}
                    </div>

                    <p className="team-card-bio">
                      {en ? person.bio.en : person.bio.es}
                    </p>

                    {phase && (
                      <div className="team-card-phase">
                        <span className="team-card-phase-label">
                          {en ? 'Project phase' : 'Fase del proyecto'}
                        </span>
                        <span className="team-card-phase-name">
                          {en ? phase.en : phase.es}
                        </span>
                      </div>
                    )}

                    {creds.length > 0 && (
                      <div className="team-card-creds">
                        {creds.map((c) => (
                          <span key={c} className="team-card-cred">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="team-card-tags">
                      {person.specialties.map((s, i) => (
                        <span
                          key={s}
                          className="team-tag"
                          style={
                            {
                              '--tag-i': i,
                            } as React.CSSProperties
                          }
                        >
                          {s}
                        </span>
                      ))}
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
                        ? 'View full CV & background'
                        : 'Ver CV y trayectoria completa'}
                      <span aria-hidden="true"> →</span>
                    </button>
                  </div>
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
          {PILLARS.map((p) => (
            <li className="team-pillar" key={p.es}>
              <span className="team-pillar-icon" aria-hidden="true">
                {p.icon}
              </span>
              <div>
                <strong>{en ? p.en : p.es}</strong>
                <span>{en ? p.descEn : p.descEs}</span>
              </div>
              <span className="team-pillar-pulse" aria-hidden="true" />
            </li>
          ))}
        </ul>

        <p className="section-more" style={{ marginTop: '1.2rem' }}>
          <Link href="/sobre-mi" className="team-link">
            {en ? 'More about the team' : 'Mas del equipo'}
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </div>

      {modalPerson &&
        typeof document !== 'undefined' &&
        createPortal(
          <TeamModal
            person={modalPerson}
            en={en}
            onClose={handleClose}
          />,
          document.body
        )}
    </section>
  )
}
