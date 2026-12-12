'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { GA_ID } from '@/lib/measure-ids'
import { sendGAEvent, sendGTMEvent } from '@next/third-parties/google'

/**
 * gtag `config` already sends the first page_view. This sends the ones
 * App Router client navigations would otherwise drop. The first effect
 * run is that initial view, so it is skipped.
 */
export function RouteViews() {
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const page_path = pathname || '/'
    const page_location = window.location.href
    sendGTMEvent({ event: 'page_view', page_path, page_location })
    sendGAEvent('event', 'page_view', {
      page_path,
      page_location,
      send_to: GA_ID,
    })
  }, [pathname])

  return null
}
