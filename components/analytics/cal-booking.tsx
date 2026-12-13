'use client'

import { useEffect } from 'react'
import { track } from '@/lib/measure'

function isBooking(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const data = value as { type?: string; action?: string }
  const name = data.type || data.action || ''
  return name === 'bookingSuccessful' || name === 'bookingSuccessfulV2'
}

/**
 * The agenda page is a Cal.com iframe that posts its booking events to this
 * window. One booking records once.
 */
export function CalBooking() {
  useEffect(() => {
    let sent = false
    const fire = () => {
      if (sent) return
      sent = true
      track('book_call', { method: 'cal' })
      window.setTimeout(() => {
        sent = false
      }, 2000)
    }
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://cal.com' && event.origin !== 'https://app.cal.com') return
      if (isBooking(event.data)) fire()
    }
    window.addEventListener('cal-booking-successful', fire)
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('cal-booking-successful', fire)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  // No embed.js: the agenda is a plain `?embed=true` iframe that already
  // posts `bookingSuccessful` to this window. Loading embed.js on top of it
  // made the script try to route those messages to an embed it never
  // created («Unhandled Action [object Object]», eleven times per visit).
  return null
}
