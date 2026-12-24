'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { isDryRun, measurementAllowed } from '@/lib/measure-gate'

/**
 * GTM + GA4 con los mismos ids, dataLayer y arranque de siempre, y los dos
 * archivos externos con lazyOnload (fuera de la ventana del LCP/T`).
 *
 * Ronda 9: solo se montan si measurementAllowed() (lib/measure-gate.ts):
 * nada de GA4/GTM en robots (navigator.webdriver), con ?qa=1 en la pestaña,
 * ni fuera de carlosanayaruiz.com / www (previews de Vercel, localhost). Así
 * el QA y las previews ya no ensucian los datos que usan los anuncios.
 */
export function GoogleTags({ gtmId, gaId }: { gtmId: string; gaId: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    // Montaje solo en cliente a propósito: measurementAllowed() lee
    // navigator/location, que no existen en el servidor. El render extra
    // ocurre una sola vez tras hidratar y no es una cascada.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (measurementAllowed() && !isDryRun()) setOn(true)
  }, [])
  if (!on) return null
  return (
    <>
      <Script id="_next-gtm-init" strategy="afterInteractive">
        {`(function(w,l){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});})(window,'dataLayer');`}
      </Script>
      <Script id="_next-ga-init" strategy="afterInteractive">
        {`window['dataLayer']=window['dataLayer']||[];window.gtag=window.gtag||function(){window['dataLayer'].push(arguments);};window.gtag('js',new Date());window.gtag('config','${gaId}');`}
      </Script>
      <Script id="_next-gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} />
      <Script id="_next-ga" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
    </>
  )
}
