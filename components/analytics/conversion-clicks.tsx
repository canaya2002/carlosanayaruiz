'use client'


import { useEffect } from 'react'
import { track } from '@/lib/measure'

/**
 * Mailto links and Cal.com link-outs already exist. This only listens.
 * It does not add a WhatsApp or phone link. `click_whatsapp` fires only
 * if a link with that href is actually clicked.
 */
export function ConversionClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      if (href.startsWith('mailto:')) {
        track('click_email', { link_url: href })
        return
      }
      if (href.includes('cal.com')) {
        track('click_agenda', { link_url: href })
        return
      }
      if (/wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href)) {
        track('click_whatsapp', {
          link_url: href.split('?')[0],
          page: window.location.pathname,
          placement: anchor.getAttribute('data-wa-placement') || 'link',
        })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
