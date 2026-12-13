import Script from 'next/script'

/**
 * GTM + GA4, con los mismos ids, el mismo `dataLayer` y el mismo arranque
 * que `<GoogleTagManager>` y `<GoogleAnalytics>` de `@next/third-parties`.
 * Lo único que cambia es CUÁNDO llegan los dos archivos externos.
 *
 * - El arranque en línea (`gtm.start`, `gtag('js')`, `gtag('config')`) corre
 *   en cuanto la página hidrata, igual que antes: la cola queda armada y
 *   ningún evento se pierde.
 * - `gtm.js` (~119 KB) y `gtag/js` (~200 KB) van con `lazyOnload`: después
 *   del evento `load`, en tiempo ocioso. Antes salían a los 58 ms con
 *   prioridad alta y competían por la red con la hoja de estilos, la fuente
 *   y la imagen del LCP. Medido con Lighthouse móvil: eran el 40% de los
 *   bytes de la carga y la tarea larga de gtag (~120 ms) caía dentro de la
 *   ventana de TBT.
 *
 * El `page_view` inicial sale cuando gtag.js procesa la cola, o sea unos
 * cientos de ms más tarde que antes. El hit es el mismo.
 */
export function GoogleTags({ gtmId, gaId }: { gtmId: string; gaId: string }) {
  return (
    <>
      <Script id="_next-gtm-init" strategy="afterInteractive">
        {`(function(w,l){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});})(window,'dataLayer');`}
      </Script>
      <Script id="_next-ga-init" strategy="afterInteractive">
        {`window['dataLayer']=window['dataLayer']||[];function gtag(){window['dataLayer'].push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
      <Script
        id="_next-gtm"
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
      />
      <Script
        id="_next-ga"
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
    </>
  )
}
