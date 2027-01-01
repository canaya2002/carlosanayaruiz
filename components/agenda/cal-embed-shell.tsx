'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { track } from '@/lib/measure'
import { ttqTrack } from '@/lib/tiktok'
import { fbqTrack } from '@/lib/meta'
import { WHATSAPP_URL } from '@/lib/constants'

const CAL_ORIGINS = new Set(['https://cal.com', 'https://app.cal.com'])

const CAL_UI = {
  cssVarsPerTheme: {
    light: { 'muted-foreground': '#333333' },
    dark: {},
  },
}

function isBooking(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const data = value as { type?: string; action?: string }
  const name = data.type ?? data.action ?? ''
  return name === 'bookingSuccessful' || name === 'bookingSuccessfulV2'
}

function needsTheme(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const type = (value as { type?: string }).type
  return (
    type === '__iframeReady' ||
    type === '__windowLoadComplete' ||
    type === 'navigatedToBooker'
  )
}

function sendTheme(target: MessageEventSource | null, origin: string) {
  if (!target || !('postMessage' in target)) return
  ;(target as Window).postMessage(
    { originator: 'CAL', method: 'ui', arg: CAL_UI },
    origin
  )
}

const UTM_ATTRS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

function withAttribution(frame: HTMLIFrameElement) {
  try {
    const here = new URLSearchParams(window.location.search)
    let saved: Record<string, string> = {}
    try {
      saved = JSON.parse(sessionStorage.getItem('car_attr') ?? '{}') as Record<string, string>
    } catch {}
    const url = new URL(frame.src)
    let changed = false
    for (const k of UTM_ATTRS) {
      const v = here.get(k) ?? saved[k]
      if (v && !url.searchParams.has(k)) {
        url.searchParams.set(k, v.slice(0, 80))
        changed = true
      }
    }
    if (changed) frame.src = url.toString()
  } catch {}
}

function buildCalSrc(locale: string, prefillNote?: string): string {
  const base =
    locale === 'en'
      ? 'https://cal.com/carlos-r-kmbjhd/diagnostico-proyecto?embed=true&theme=light&locale=en&layout=month_view'
      : 'https://cal.com/es/carlos-r-kmbjhd/diagnostico-proyecto?embed=true&theme=light&locale=es&timeFormat=24&layout=month_view'
  if (!prefillNote) return base
  return `${base}&notes=${encodeURIComponent(prefillNote)}`
}

export interface CalEmbedShellProps {
  locale: string
  prefillNote?: string
  headerLabel?: string
  headerBadge?: ReactNode
  className?: string
}

export function CalEmbedShell({
  locale,
  prefillNote,
  headerLabel,
  headerBadge,
  className = '',
}: CalEmbedShellProps) {
  const en = locale === 'en'
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [calSrc, setCalSrc] = useState(() => buildCalSrc(locale, prefillNote))

  useEffect(() => {
    const newSrc = buildCalSrc(locale, prefillNote)
    setCalSrc((prev) => {
      if (prev !== newSrc && iframeRef.current) {
        iframeRef.current.src = newSrc
        setLoaded(false)
      }
      return newSrc
    })
  }, [locale, prefillNote])

  useEffect(() => {
    let sent = false
    const fire = () => {
      if (sent) return
      sent = true
      track('book_call', { method: 'cal' })
      ttqTrack('Schedule', { content_name: 'cal_booking' })
      fbqTrack('Schedule', { content_name: 'cal_booking' })
      window.setTimeout(() => {
        sent = false
      }, 2000)
    }

    const onMessage = (event: MessageEvent) => {
      if (!CAL_ORIGINS.has(event.origin)) return
      if (isBooking(event.data)) fire()
      else if (needsTheme(event.data)) {
        try {
          sendTheme(event.source, event.origin)
        } catch {}
      }
    }

    window.addEventListener('cal-booking-successful', fire)
    window.addEventListener('message', onMessage)

    const frame = iframeRef.current
    const pushTheme = () => {
      if (!frame) return
      try {
        const origin = new URL(frame.src).origin
        sendTheme(frame.contentWindow, origin)
      } catch {}
    }

    if (frame) {
      pushTheme()
      frame.addEventListener('load', pushTheme)
      withAttribution(frame)
    }

    return () => {
      frame?.removeEventListener('load', pushTheme)
      window.removeEventListener('cal-booking-successful', fire)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  const externalUrl = en
    ? 'https://cal.com/carlos-r-kmbjhd/diagnostico-proyecto'
    : 'https://cal.com/es/carlos-r-kmbjhd/diagnostico-proyecto'

  const showHeader = headerLabel || headerBadge

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl ${className}`}
    >
      {showHeader && (
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-5 py-3 backdrop-blur-md">
          {headerLabel && (
            <span
              style={{ fontFamily: 'var(--face-mono, monospace)' }}
              className="min-w-0 truncate text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              {headerLabel}
            </span>
          )}
          {headerBadge && <span className="flex-shrink-0">{headerBadge}</span>}
        </div>
      )}

      {/* iframe + skeleton */}
      <div className="relative flex-1">
        {!loaded && (
          <div
            className="absolute inset-0 z-10 flex flex-col gap-4 bg-white p-5 motion-safe:animate-pulse"
            aria-hidden="true"
          >
            <div className="h-9 rounded-lg bg-slate-100" />
            <div className="grid flex-1 grid-cols-7 gap-1">
              {Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="h-9 rounded-md bg-slate-100" />
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2 pt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 rounded-lg bg-slate-100" />
              ))}
            </div>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={calSrc}
          className={`agenda-frame block h-[620px] w-full border-0 transition-opacity duration-300 sm:h-[640px] lg:h-[660px] ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ border: 0, background: '#ffffff' }}
          title={en ? 'Book a 15-minute call' : 'Agendar llamada de 15 minutos'}
          onLoad={() => setLoaded(true)}
        />
      </div>

      {/* Footer — always visible */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/80 px-5 py-3 text-xs text-slate-600">
        <span style={{ fontFamily: 'var(--face-mono, monospace)' }}>
          Google Meet · 15 min ·{' '}
          <span className="font-semibold text-emerald-700">
            {en ? 'No cost' : 'Sin costo'}
          </span>
        </span>
        <div className="flex flex-shrink-0 items-center gap-3">
          <a
            href={externalUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-indigo-600 no-underline transition-opacity hover:opacity-75"
          >
            {en ? 'Open in new tab' : 'Abrir en nueva pestaña'} ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700 no-underline transition-colors hover:bg-emerald-100"
            aria-label={en ? 'Contact via WhatsApp' : 'Contactar por WhatsApp'}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
