'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { fbqTrack } from '@/lib/meta'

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
 * Meta Pixel events — one delegated listener, so GA4 and TikTok code paths
 * are untouched. Mirrors TikTokEvents.
 *
 * PageView — the base snippet sends the first one; App Router client
 * navigations would otherwise drop theirs, so each later pathname change
 * sends PageView.
 *
 * Schedule — links to /agenda paths (any locale, any query string),
 * data-agenda-cta buttons (AgendaCta, link-in-bio agenda CTA) and cal.com
 * links.
 *
 * Contact + Lead { content_name: 'whatsapp' } — clicks to WhatsApp links.
 */
export function MetaEvents() {
  const pathname = usePathname()
  const prevPathname = useRef<string | null>(null)

  useEffect(() => {
    if (prevPathname.current !== null && pathname !== prevPathname.current) {
      fbqTrack('PageView')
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
        fbqTrack('Schedule', { content_name: 'agenda_cta' })
      } else if (isWhatsApp(href)) {
        const page_path = window.location.pathname
        fbqTrack('Contact', { content_name: 'whatsapp', page_path })
        fbqTrack('Lead', { content_name: 'whatsapp' })
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
