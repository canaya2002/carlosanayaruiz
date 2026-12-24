'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { isDryRun, measurementAllowed } from '@/lib/measure-gate'
import { META_PIXEL_ID } from '@/lib/measure-ids'

/**
 * Meta Pixel CAR_Web_Pixel — same gate as GoogleTags/TikTokPixel: only on
 * carlosanayaruiz.com, not in robots/webdriver, not with ?qa=1, not in
 * dry-run mode.
 *
 * The base code creates window.fbq as a stub queue; subsequent fbqTrack()
 * calls push to it and are replayed once fbevents.js loads.
 *
 * next/script dedupes by id="meta-pixel", so this never loads twice
 * even if the layout remounts.
 */
export function MetaPixel() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (measurementAllowed() && !isDryRun()) setOn(true)
  }, [])
  if (!on) return null
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
    </Script>
  )
}
