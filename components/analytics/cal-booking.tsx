'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { track } from '@/lib/measure'

function isBooking(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const data = value as { type?: string; action?: string }
  const name = data.type || data.action || ''
  return name === 'bookingSuccessful' || name === 'bookingSuccessfulV2'
}

/**
 * The agenda page is already a Cal.com iframe. `Cal('on')` is the embed
 * API; the iframe also posts the same action. One booking records once.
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

  return (
    <Script
      id="cal-embed"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function (C, A, L) {
          var p = function (a, ar) { a.q.push(ar); };
          var d = C.document;
          C.Cal = C.Cal || function () {
            var cal = C.Cal;
            var ar = arguments;
            if (!cal.loaded) {
              cal.ns = {};
              cal.q = cal.q || [];
              var s = d.createElement('script');
              s.src = A;
              d.head.appendChild(s);
              cal.loaded = true;
            }
            if (ar[0] === L) {
              var api = function () { p(api, arguments); };
              var namespace = ar[1];
              api.q = api.q || [];
              if (typeof namespace === 'string') {
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ['initNamespace', namespace]);
              } else p(cal, ar);
              return;
            }
            p(cal, ar);
          };
        })(window, 'https://app.cal.com/embed/embed.js', 'init');
        Cal('init', { origin: 'https://cal.com' });
        var book = function () { window.dispatchEvent(new Event('cal-booking-successful')); };
        Cal('on', { action: 'bookingSuccessful', callback: book });
        Cal('on', { action: 'bookingSuccessfulV2', callback: book });`,
      }}
    />
  )
}
