'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { isDryRun, measurementAllowed } from '@/lib/measure-gate'
import { TIKTOK_PIXEL_ID } from '@/lib/measure-ids'

/**
 * TikTok Web Pixel — same gate as GoogleTags: only on carlosanayaruiz.com,
 * not in robots/webdriver, not with ?qa=1, not in dry-run mode.
 *
 * The base code creates window.ttq as a stub queue; subsequent ttqTrack()
 * calls push to it and are replayed once events.js loads.
 *
 * next/script dedupes by id="tiktok-pixel", so this never loads twice
 * even if the layout remounts.
 */
export function TikTokPixel() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (measurementAllowed() && !isDryRun()) setOn(true)
  }, [])
  if (!on) return null
  return (
    <Script id="tiktok-pixel" strategy="afterInteractive">
      {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load('${TIKTOK_PIXEL_ID}');ttq.page()}(window,document,'ttq');`}
    </Script>
  )
}
