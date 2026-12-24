'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { ttqTrack } from '@/lib/tiktok'

const AGENDA_PATHS = new Set(['/es/agenda', '/en/agenda'])

function isAgendaHref(href: string): boolean {
  try {
    const url = new URL(href, window.location.origin)
    const p = url.pathname.replace(/\/$/, '')
    return p === '/agenda' || p === '/es/agenda' || p === '/en/agenda'
  } catch {
    return false
  }
}

function isCalLink(href: string): boolean {
  return href.includes('cal.com')
}

function isWhatsApp(href: string): boolean {
  return /wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href)
}

/**
 * TikTok Pixel events — delegated listener so GA4 code paths are untouched.
 *
 * ViewContent { content_name: 'agenda' } — fires once per arrival at an
 * agenda page (initial load + SPA navigation to it).
 *
 * ClickButton { content_name: 'cta_agenda' } — all links to /agenda paths
 * (any locale, any query string), data-agenda-cta links and cal.com links.
 * ConversionClicks skips data-agenda-cta; this listener does NOT.
 *
 * Contact { content_name: 'whatsapp' } — clicks to WhatsApp links.
 */
export function TikTokEvents() {
  const pathname = usePathname()
  const prevPathname = useRef<string | null>(null)

  useEffect(() => {
    if (AGENDA_PATHS.has(pathname) && pathname !== prevPathname.current) {
      ttqTrack('ViewContent', { content_name: 'agenda' })
    }
    prevPathname.current = pathname
  }, [pathname])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      if (
        isAgendaHref(href) ||
        anchor.hasAttribute('data-agenda-cta') ||
        isCalLink(href)
      ) {
        ttqTrack('ClickButton', { content_name: 'cta_agenda' })
      } else if (isWhatsApp(href)) {
        ttqTrack('Contact', { content_name: 'whatsapp' })
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
