'use client'

import './agenda-studio.css'

import { useState } from 'react'
import Image from 'next/image'
import { CalEmbedShell } from './cal-embed-shell'
import { ShortPrivacy } from '@/components/layout/short-privacy'
import { LiveCdmxBadge } from './live-cdmx-badge'
import { getAgendaFaqs } from './agenda-faq-data'
import { WHATSAPP_URL, SEO_IMAGES } from '@/lib/constants'
import type { Locale } from '@/data/types'

/* ─── Track data ─────────────────────────────────────────────────────── */

interface Track {
  id: string
  es: string
  en: string
  deliverables: { es: string; en: string }[]
}

const TRACKS: Track[] = [
  {
    id: 'portal',
    es: 'Portal / ERP a la medida',
    en: 'Custom Portal / ERP',
    deliverables: [
      { es: 'Mapa de flujos y roles de usuario', en: 'User flow and role mapping' },
      { es: 'Arquitectura de módulos y base de datos', en: 'Module and database architecture' },
      { es: 'Alcance cerrado de la primera versión', en: 'Closed scope for the first version' },
    ],
  },
  {
    id: 'ai',
    es: 'Automatización + IA aplicada',
    en: 'Automation + Applied AI',
    deliverables: [
      { es: 'Identificación del cuello de botella automatizable', en: 'Identifying the automatable bottleneck' },
      { es: 'Stack de IA y agente propuesto', en: 'Proposed AI stack and agent' },
      { es: 'Hoja de ruta para la primera versión funcional', en: 'Roadmap for the first working version' },
    ],
  },
  {
    id: 'cfdi',
    es: 'Integración CFDI / APIs / SAP',
    en: 'API / ERP / Billing Integrations',
    deliverables: [
      { es: 'Diagnóstico de endpoints y flujos de datos', en: 'Endpoints and data flow diagnosis' },
      { es: 'Mapa de integración y manejo de errores', en: 'Integration map and error handling' },
      { es: 'Estrategia de rollout sin interrupción del servicio', en: 'Rollout strategy with no service interruption' },
    ],
  },
  {
    id: 'dashboard',
    es: 'Dashboard ejecutivo en tiempo real',
    en: 'Real-Time Executive Dashboard',
    deliverables: [
      { es: 'Inventario de fuentes de datos y KPIs', en: 'Data source and KPI inventory' },
      { es: 'Arquitectura de ingesta y actualización', en: 'Ingestion and update architecture' },
      { es: 'Maqueta de vistas para decisión ejecutiva', en: 'Views mockup for executive decision-making' },
    ],
  },
]

const TRUST_PILLS = [
  { es: '40 proyectos', en: '40 projects' },
  { es: '25 empresas', en: '25 companies' },
  { es: 'USD 150K', en: 'USD 150K' },
  { es: '25,000+ comunidad', en: '25,000+ tech community' },
  { es: 'PMP · Scrum Master', en: 'PMP · Scrum Master' },
  { es: 'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato', en: 'The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract' },
]

const POLICY_CARDS = [
  {
    es: 'Firma con equipo multidisciplinario en México',
    en: 'Real team, not a nameless agency',
  },
  {
    es: 'Project Manager desde el primer día',
    en: 'Senior Project Manager from day one',
  },
  {
    es: 'Ejecutivo de Cuenta dedicado — 100% humano sin chatbots',
    en: 'Dedicated Account Executive — no chatbots',
  },
  {
    es: 'Estándar corporativo para PyMEs y empresas grandes',
    en: 'Corporate standard for SMEs and large companies',
  },
]

/* ─── WhatsApp SVG ───────────────────────────────────────────────────── */

function WaIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/* ─── Component ─────────────────────────────────────────────────────── */

interface AgendaStudioProps {
  locale: Locale
}

export function AgendaStudio({ locale }: AgendaStudioProps) {
  const en = locale === 'en'
  const [selectedTrack, setSelectedTrack] = useState<Track>(TRACKS[0])
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const prefillNote = en
    ? `Interest: ${selectedTrack.en}`
    : `Interés: ${selectedTrack.es}`

  const faqs = getAgendaFaqs(en)

  return (
    <div className="studio-root v6-page">

      {/* ══════════════════════════════════════════════════════════════
          TOP HEADER — avatar / headline / badge / WhatsApp
          ══════════════════════════════════════════════════════════════ */}
      <div className="studio-topbar">
        <div className="studio-topbar-identity">
          <Image
            src={SEO_IMAGES.hdAvatar}
            alt="Carlos Anaya Ruiz"
            width={48}
            height={48}
            className="studio-avatar"
            priority
          />
          <div className="studio-topbar-copy">
            <span className="studio-eyebrow">
              CEO &amp; {en ? 'FOUNDER' : 'FUNDADOR'} · PMP · SCRUM MASTER
            </span>
            <h1 className="studio-headline">
              {en
                ? 'Turn your process into working software in 5 business days'
                : 'Convierte tu proceso en software real en 5 días hábiles'}
            </h1>
          </div>
        </div>
        <div className="studio-topbar-actions">
          <LiveCdmxBadge en={en} />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="studio-wa-pill"
            aria-label={en ? 'Contact via WhatsApp' : 'Contactar por WhatsApp'}
          >
            <WaIcon size={14} />
            WhatsApp
          </a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          STUDIO GRID — 2 columns on desktop
          ══════════════════════════════════════════════════════════════ */}
      <div className="studio-grid" id="studio-cal-anchor">

        {/* LEFT — Paso 1: track selector + deliverables + trust */}
        <div className="studio-left">
          <p className="studio-step-label">
            <span className="studio-step-pill">{en ? 'Step 1' : 'Paso 1'}</span>
            <span className="studio-step-title">
              {en
                ? 'What do you want to build or automate?'
                : '¿Qué quieres construir o automatizar?'}
            </span>
          </p>

          <div
            className="studio-tracks"
            role="group"
            aria-label={en ? 'Project type' : 'Tipo de proyecto'}
          >
            {TRACKS.map((track) => {
              const active = selectedTrack.id === track.id
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`studio-track-card${active ? ' studio-track-active' : ''}`}
                  aria-pressed={active}
                >
                  {/* pr-10 ensures the label never overlaps the check badge */}
                  <span className="studio-track-label pr-10">
                    {en ? track.en : track.es}
                  </span>
                  {active && (
                    <span
                      className="studio-track-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Dynamic deliverables panel */}
          <div
            className="studio-deliverables"
            role="region"
            aria-label={en ? 'What we will cover' : 'Qué revisaremos'}
          >
            <div className="studio-deliverables-header">
              <span className="studio-deliverables-eyebrow">
                {en
                  ? "What we'll cover in your 15 min"
                  : 'Qué revisaremos en tus 15 min'}
              </span>
              <span className="studio-guarantee-badge">
                {en
                  ? 'Working first version in 5 business days · No cost'
                  : 'Primera versión funcional en 5 días hábiles · Sin costo'}
              </span>
            </div>
            <ul className="studio-deliverables-list" aria-label={en ? 'Deliverables' : 'Entregables'}>
              {selectedTrack.deliverables.map((d, i) => (
                <li key={i} className="studio-deliverable-item">
                  <span className="studio-deliverable-dot" aria-hidden="true" />
                  {en ? d.en : d.es}
                </li>
              ))}
            </ul>
          </div>

          {/* Trust pills */}
          <div
            className="studio-trust-strip"
            aria-label={en ? 'Trust metrics' : 'Métricas de confianza'}
          >
            {TRUST_PILLS.map((pill) => (
              <span key={pill.es} className="studio-trust-pill">
                {en ? pill.en : pill.es}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT — Paso 2: live Cal.com booker */}
        <div className="studio-right">
          <div className="studio-cal-header">
            <span className="studio-step-pill">{en ? 'Step 2' : 'Paso 2'}</span>
            <span className="studio-cal-title">
              {en ? 'Pick your slot live' : 'Elige tu horario en vivo'}
            </span>
            <span className="studio-cal-track-chip">
              {en ? selectedTrack.en : selectedTrack.es}
            </span>
          </div>
          <ShortPrivacy locale={locale} kind="agenda" className="mb-3 text-sm leading-relaxed text-ink-muted" />
          <CalEmbedShell
            locale={locale}
            prefillNote={prefillNote}
            className="studio-cal"
          />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MID-PAGE GUARANTEE + 4-POLICY STRIP
          ══════════════════════════════════════════════════════════════ */}
      <div className="studio-guarantee-section">
        <div className="studio-guarantee-banner">
          <span className="studio-guarantee-icon" aria-hidden="true">◈</span>
          <div className="studio-guarantee-copy">
            <span className="studio-guarantee-title">
              {en
                ? 'First working version in 5 business days'
                : 'Primera versión funcional en 5 días hábiles'}
            </span>
            <span className="studio-guarantee-sub">
              {en ? 'At no cost and no commitment.' : 'Sin costo y sin compromiso.'}
            </span>
          </div>
        </div>

        <div className="studio-policy-cards">
          {POLICY_CARDS.map((card, i) => (
            <div key={i} className="studio-policy-card">
              <span className="studio-policy-mark" aria-hidden="true">◈</span>
              <span className="studio-policy-text">{en ? card.en : card.es}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          BENTO: FAQ accordion + WhatsApp concierge
          ══════════════════════════════════════════════════════════════ */}
      <div className="studio-bento">

        {/* Left: FAQ accordion */}
        <div className="studio-bento-faq">
          <span className="studio-bento-eyebrow">
            {en ? 'Common questions' : 'Preguntas frecuentes'}
          </span>
          <div className="studio-faq-list" role="list">
            {faqs.map((item, i) => {
              const open = openFaq === i
              return (
                <div key={i} className="studio-faq-item" role="listitem">
                  <button
                    type="button"
                    className="studio-faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span>{item.question}</span>
                    <span
                      className={`studio-faq-chevron${open ? ' studio-faq-open' : ''}`}
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  </button>
                  {open && (
                    <p className="studio-faq-a">{item.answer}</p>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Right: WhatsApp concierge card */}
        <div className="studio-bento-wa">
          <span className="studio-bento-eyebrow">
            {en ? 'Prefer to message first?' : '¿Prefieres escribir primero?'}
          </span>
          <ul className="studio-wa-bullets">
            <li>
              {en
                ? 'What process do you want to automate or digitize?'
                : '¿Qué proceso quieres automatizar o digitalizar?'}
            </li>
            <li>
              {en
                ? 'What is the main bottleneck in your operation today?'
                : '¿Cuál es el cuello de botella principal de tu operación hoy?'}
            </li>
          </ul>
          <p className="studio-wa-response-note">
            {en
              ? 'Direct human response during CDMX business hours'
              : 'Respuesta humana directa en horario laboral CDMX'}
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="studio-wa-cta"
          >
            <WaIcon size={18} />
            {en ? 'Write on WhatsApp' : 'Escribir por WhatsApp'}
          </a>
          <p className="studio-wa-legal">
            {en
              ? 'The intellectual property in the development is transferred to the client upon full payment, in accordance with the contract · Registered sole proprietorship in Mexico'
              : 'La propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato · Persona Física con Actividad Empresarial en México'}
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE STICKY BOTTOM BAR (< lg)
          ══════════════════════════════════════════════════════════════ */}
      <div className="studio-mobile-sticky lg:hidden">
        <a href="#studio-cal-anchor" className="studio-mobile-cta">
          {en ? 'Book now ↓' : 'Agendar ahora ↓'}
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="studio-mobile-wa"
          aria-label="WhatsApp"
        >
          <WaIcon size={16} />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
