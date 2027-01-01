/**
 * ════════════════════════════════════════════════════════════════════════
 * NOTA PARA QUIEN MANTENGA ESTE ARCHIVO — a propósito es un comentario y no
 * texto visible.
 *
 * Este aviso de privacidad es un PUNTO DE PARTIDA TÉCNICO. Cada afirmación de
 * hecho se derivó leyendo el código que de verdad toca datos personales:
 * components/sections/lead-form.tsx, app/[locale]/lead-action.ts,
 * lib/contact.ts, lib/forward.ts, lib/newsletter.ts, lib/broadcast.ts y la
 * política de seguridad de next.config.ts. NO es asesoría legal y NO lo ha
 * revisado un abogado. Que lo revise un abogado mexicano en materia de
 * protección de datos antes de confiar en él; en particular: los plazos de
 * respuesta a una solicitud ARCO (hábiles o naturales) y qué autoridad es hoy
 * la competente para recibir quejas.
 *
 * ── 2026-12-30 ──
 * Aviso reescrito a partir de la revisión legal. El domicilio para notificaciones
 * se publica únicamente en este aviso, junto con el correo de privacidad.
 *
 * ── 2027-01-01 ──
 * Encargados de prospección: Apollo (origen), Smartlead (envío B2B),
 * Zapmail (buzones de dominios secundarios) y MillionVerifier (validez).
 * La baja respondiendo «baja» suprime en todos los canales comerciales.
 *
 * REGLA DE MANTENIMIENTO: si cambia el flujo de datos, este archivo cambia en
 * el MISMO commit y se actualiza LAST_UPDATED.
 *
 * ── PRESENTACIÓN: «PAPEL AHUMADO» ──
 * Migrado el 2026-08-20. Se fueron la aurora, el grano, la cuadrícula, los
 * paneles de cristal, las tres tarjetas inclinables con su icono en un cuadro
 * y los dos botones del cierre. Lo que queda es lo que un documento legal
 * necesita: una columna de lectura de ~66 ch, un índice de anclas y reglas
 * horizontales. Ni una caja, ni un gradiente, y el único movimiento es
 * `.reveal-stagger` sobre el resumen de tres bandas — un aviso de privacidad
 * se lee, no se coreografía.
 * ════════════════════════════════════════════════════════════════════════
 */

import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { ScrollSpy } from '@/components/pages/reading'
import { Rail } from '@/components/instrument/rail'
import { NAP } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateLegalPageGraph } from '@/lib/schema'
import { formatDate } from '@/lib/utils'
import { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

/** Fecha real de la última edición de fondo. También alimenta el JSON-LD. */
const LAST_UPDATED = '2027-01-01'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'

  return generatePageMetadata({
    locale: locale as Locale,
    route: 'privacidad',
    title: en
      ? 'Privacy Notice & ARCO Rights'
      : 'Aviso de privacidad y derechos ARCO',
    /* Decía «sin base de datos» y «sin servidor de formularios»: las dos
       dejaron de ser ciertas cuando el formulario pasó a Resend y al puente.
       Y medía 169 caracteres, que Google recorta. */
    description: en
      ? 'Google Analytics, the TikTok Pixel and the Meta Pixel measure visits. What reaches my inbox, what is stored, the opt-in list, how long data is kept and your ARCO rights.'
      : 'Google Analytics, el Píxel de TikTok y el Píxel de Meta miden las visitas. Qué llega a mi buzón, qué se guarda, la lista voluntaria, cuánto se conserva y tus derechos ARCO.',
  })
}

/**
 * ════════════════════════════════════════════════════════════════
 * LA COLUMNA DE LECTURA
 *
 * El cuerpo de cada cláusula se escribe con etiquetas desnudas (<p>, <h3>,
 * <ul>, <code>), así que necesita una hoja de estilo de alcance local. NO se
 * usa `.prose-rich`: esa clase vive FUERA de capa —le gana a cualquier
 * utilidad de Tailwind, así que no se puede corregir desde aquí— y pinta las
 * viñetas con `var(--grad)`, que en este material resuelve a humo sobre
 * hollín: invisible. También mete el código en una cápsula con fondo y radio,
 * que es justo la caja que este rediseño quita.
 *
 * Aquí en cambio: medida de 66 ch, un solo ritmo vertical, viñeta con marcador
 * nativo teñido de ceniza y código en mono sin cápsula. Cero adorno.
 * ════════════════════════════════════════════════════════════════
 */
const DOC = [
  'max-w-[66ch] break-words text-ink-muted',
  '[&>*+*]:mt-5',
  '[&_h3]:mt-10 [&_h3]:text-d3 [&_h3]:text-ink',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5',
  /* El `ol` necesita su propia regla: el preflight de Tailwind le quita el
     marcador y la sangría, así que una lista numerada se renderizaría como
     párrafos sueltos — y en la cláusula que enumera los destinos del
     formulario el NÚMERO es el dato. El marcador va en mono como toda cifra
     de este sistema. */
  '[&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-6',
  '[&_ol>li]:marker:font-mono [&_ol>li]:marker:text-[0.9em]',
  '[&_li]:marker:text-ash',
  '[&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-ink',
].join(' ')

interface LegalSection {
  /**
   * Id del ancla. La tabla de contenido se arma del mismo arreglo, así que no
   * puede discrepar de las secciones que existen.
   */
  id: string
  title: string
  body: ReactNode
}

/** Los tres hechos que cambian todo lo demás, arriba y en una sola pantalla. */
interface Highlight {
  title: string
  text: string
}

export default async function PrivacyPage({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!hasLocale(routing.locales, rawLocale)) notFound()
  setRequestLocale(rawLocale)

  const locale = rawLocale as Locale
  const en = locale === 'en'

  const t = await getTranslations('legal')

  const mailto = `mailto:${NAP.email}`
  const emailLink = (
    <a className="link-stylus" href={mailto}>
      {NAP.email}
    </a>
  )

  /* Derivada de LAST_UPDATED a proposito: la fecha visible y la del
     JSON-LD tienen que ser la misma, y antes eran dos constantes que se
     desincronizaron cinco dias. Al editar el aviso se mueve UNA sola. */
  const updatedLabel = formatDate(LAST_UPDATED, locale as Locale)

  /** El numeral de cláusula. Un documento legal SÍ es una secuencia real: se
   *  cita por número, y el índice y el cuerpo tienen que coincidir. */
  const clause = (index: number) => String(index + 1).padStart(2, '0')

  const highlights: Highlight[] = en
    ? [
        { title: "Who is responsible for your data", text: "Carlos Anaya Ruiz, owner of the software consultancy «Carlos Anaya Ruiz», in Mexico City. Privacy contact: carlos@carlosanayaweb.com." },
        { title: "We use your data to assist you", text: "Your requests are kept in our inbox and in our case-management system so we can reply. We do not sell your personal data." },
        { title: "Cookies and pixels for measurement and advertising", text: "Advertising transfers to Meta and TikTok are activated only with your express acceptance, by clicking «Accept» in the cookie notice. Analytics through Google Analytics 4, Google Tag Manager, Vercel Analytics and Vercel Speed Insights runs with implied consent when you continue browsing after the cookie notice is displayed, or when you click «Accept», and you can disable it. You can disable tracking from the footer, configure your browser or write to the privacy contact." },
      ]
    : [
        { title: "Responsable de tus datos", text: "Carlos Anaya Ruiz, titular de la consultora de software «Carlos Anaya Ruiz», en Ciudad de México. Contacto de privacidad: carlos@carlosanayaweb.com." },
        { title: "Usamos tus datos para atenderte", text: "Tus solicitudes se guardan en nuestro correo y en nuestro sistema de gestión para responderte. No vendemos tus datos personales." },
        { title: "Cookies y píxeles de medición y publicidad", text: "Las transferencias publicitarias a Meta y TikTok solo se activan con tu aceptación expresa, al pulsar «Aceptar» en el aviso de cookies. La analítica mediante Google Analytics 4, Google Tag Manager, Vercel Analytics y Vercel Speed Insights funciona con consentimiento tácito cuando continúas navegando después de mostrarse el aviso de cookies, o cuando pulsas «Aceptar», y puedes desactivarla. Puedes desactivar el rastreo desde el pie de página, configurar tu navegador o escribir al contacto de privacidad." },
      ]

  /**
   * El cuerpo de un documento legal se escribe aquí y no en messages/*.json:
   * es un documento, no cadenas de interfaz, y el catálogo es compartido. Las
   * dos versiones son hermanas completas — un aviso de privacidad que solo
   * existe en un idioma no es un aviso de privacidad para el otro mercado.
   */
  const sections: LegalSection[] = en
    ? [
        {
          id: "controller",
          title: "Who is responsible for your data",
          body: (
            <>
              <p><strong>{"Carlos Anaya Ruiz"}</strong>{", an individual conducting business activity, owns the software consultancy «Carlos Anaya Ruiz» and is responsible for processing your personal data. Address for notices: Calle General Salvador Alvarado 72, Col. Escandón, Alcaldía Miguel Hidalgo, C.P. 11800, Ciudad de México, México. For any notice or privacy matter, write to "}{emailLink}{"."}</p>
              <p>{"This notice is issued under Mexico's Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP), published in the Official Gazette on March 20, 2025, as amended."}</p>
            </>
          ),
        },
        {
          id: "data",
          title: "Personal data we process",
          body: (
            <>
              <ul>
              <li><strong>{"Contact and quotes."}</strong>{" When you submit the contact form, we receive your name, email, topic, website URL (optional) and message. We also receive the page from which you submitted it, the language and the source of the visit: landing page, campaign parameters (UTM) and Google click identifier (gclid), if present. The message reaches our inbox through Resend and our own case-management system so we can follow it up."}</li>
              <li><strong>{"Newsletter."}</strong>{" Only your email address, when you voluntarily subscribe."}</li>
              <li><strong>{"Launch notices."}</strong>{" Your email address, the originating page, the language and, for the book, the format you chose."}</li>
              <li><strong>{"Scheduling."}</strong>{" The data you enter when booking a call through the Cal.com calendar."}</li>
              <li><strong>{"WhatsApp."}</strong>{" If you write to us on WhatsApp, we receive your phone number, profile name and conversation content, including any campaign data added to the prefilled message."}</li>
              <li><strong>{"Technical and browsing data."}</strong>{" IP address, user agent, requested URL, browser and device data, pages visited and interactions with the site and advertisements."}</li>
              <li><strong>{"Clients."}</strong>{" If you hire our services, the data needed to provide, charge for and invoice the service, including your tax information."}</li>
              <li><strong>{"Commercial prospecting."}</strong>{" Professional contact data obtained from other sources, as explained in "}<a className="link-stylus" href="#prospecting">{"Data obtained from third-party sources / commercial prospecting"}</a>{"."}</li>
              </ul>
              <p>{"We do not request sensitive personal data and ask you not to include it in your messages. If you send us sensitive data we do not need, you can ask us to delete it. We do not make automated decisions that produce legal effects or similarly affect you."}</p>
              <p>{"The site's CFDI XML reader opens invoices in your browser. Those XML files are not uploaded to this site, stored, or sent to the Mexican tax authority (SAT) or any other service."}</p>
            </>
          ),
        },
        {
          id: "prospecting",
          title: "Data obtained from third-party sources / commercial prospecting",
          body: (
            <>
              <p>{"To contact companies and professionals, we may obtain professional contact data that you did not provide directly: "}<strong>{"name, job title, company and work email"}</strong>{". This data comes from commercial B2B databases, such as "}<strong>{"Apollo"}</strong>{", and from public professional sources, such as company websites, directories and publicly accessible professional listings or profiles. In our first email we send you a link to this notice, in accordance with articles 14 to 17 of the LFPDPPP."}</p>
              <h3>{"Purpose and legal basis"}</h3>
              <p>{"We use this data to identify organizations that may benefit from our services, send business proposals and invitations to collaborate or partner, and follow up on those communications. We do not sell it or use it to subscribe you to the newsletter."}</p>
              <p>{"Processing is carried out under the LFPDPPP. Where the data appears in publicly accessible sources, article 9, section II applies. In other cases, processing requires your consent under article 7, which may be tacit where this notice has been made available to you and you do not object, unless the law requires express consent. You may refuse or object at any time."}</p>
              <h3>{"Email measurement"}</h3>
              <p>{"Prospecting emails may include pixels or web beacons and tracked links from the B2B email sending platform, Smartlead, to measure opens, clicks, deliveries, bounces and replies. You can limit the measurement of opens by disabling automatic image downloads in your email program. To stop these emails, request removal."}</p>
              <h3>{"How to opt out"}</h3>
              <p>{"Reply to any of our emails with the word "}<strong>{"«baja»"}</strong>{" or write to "}{emailLink}{". We will stop sending you commercial communications and suppress your data across every commercial channel: the prospecting database, sending sequences, secondary-domain mailboxes and email-verification lists. We will only keep your email address and the opt-out date on a suppression list, used solely to honor your decision and avoid contacting you again. Opting out does not affect your access to this site or our handling of a request you send us."}</p>
              <h3>{"ARCO rights over this data"}</h3>
              <p>{"You may access, rectify or cancel your data, or object to its processing. To do so, email "}{emailLink}{" with the subject ARCO and include:"}</p>
              <ul>
              <li>{"Your name and a means of receiving notices, such as your email address. Also indicate the work email at which you received our messages to help us locate your data."}</li>
              <li>{"Documents proving your identity or, where applicable, the authority and identity of your representative."}</li>
              <li>{"The right you wish to exercise and a clear description of the data, except for access requests."}</li>
              <li>{"For rectification, the correct data and any supporting documents you have, as well as any other information that helps locate your data."}</li>
              </ul>
              <p>{"We will communicate our decision within a maximum of "}<strong>{"20 business days"}</strong>{" from receipt of your request and, if the request is granted, make it effective within the following "}<strong>{"15 business days"}</strong>{". Both periods may be extended once for an equal period when circumstances justify it. Exercising these rights is free of charge."}</p>
              <h3>{"Withdrawal of consent"}</h3>
              <p>{"You may withdraw your consent at any time by replying "}<strong>{"«baja»"}</strong>{" or writing to "}{emailLink}{" with the subject «Revocación de consentimiento», stating your name and the email address at which we contacted you. Withdrawal does not apply retroactively. We will stop processing your data for prospecting and delete it, except for the minimal suppression record described above or data we must retain to meet a legal obligation."}</p>
            </>
          ),
        },
        {
          id: "purposes",
          title: "Purposes of processing",
          body: (
            <>
              <h3>{"Primary purposes"}</h3>
              <ul>
              <li>{"Handle your request, reply to you and follow up."}</li>
              <li>{"Prepare and send you service proposals."}</li>
              <li>{"Schedule and hold calls."}</li>
              <li>{"Provide, charge for and invoice contracted services, and keep a record of agreements."}</li>
              <li>{"Send you the launch notice you requested."}</li>
              <li>{"Keep the site working and secure and prevent abusive automated submissions."}</li>
              </ul>
              <h3>{"Communication, measurement and advertising purposes"}</h3>
              <ul>
              <li>{"Send you the weekly newsletter with blog articles, only if you subscribe. Its links include utm_source parameters to measure visits coming from the newsletter."}</li>
              <li>{"Measure visits, site usage and the results of our advertisements, and optimize advertising."}</li>
              <li>{"Send business proposals and collaboration invitations through the prospecting described in this notice."}</li>
              </ul>
              <p>{"You may refuse these purposes by writing to "}{emailLink}{", using the newsletter unsubscribe link or disabling tracking as explained under "}<a className="link-stylus" href="#cookies">{"Cookies and tracking technologies"}</a>{". Refusing does not affect how we handle your request."}</p>
            </>
          ),
        },
        {
          id: "consent",
          title: "Consent and withdrawal",
          body: (
            <>
              <p>{"By submitting the contact form or requesting a launch notice, you consent to our handling that request. The newsletter is voluntary and requires you to subscribe; writing to us does not subscribe you to it."}</p>
              <p>{"You may withdraw your consent at any time by writing to "}{emailLink}{" and specifying which processing you want to stop. Withdrawal does not apply retroactively. We will stop using your data for that purpose and delete it, unless we must retain it because of a legal obligation or to exercise or defend a right."}</p>
            </>
          ),
        },
        {
          id: "processors",
          title: "Processors and transfers",
          body: (
            <>
              <h3>{"Processors"}</h3>
              <p>{"The following providers receive data to provide a service on our behalf. This communication is a transmission to a processor."}</p>
              <ul>
              <li><strong>{"Vercel"}</strong>{": hosts the site and our own case-management system, and provides aggregate traffic and performance measurement through Vercel Analytics and Speed Insights."}</li>
              <li><strong>{"Resend"}</strong>{": delivers emails generated by the forms and sends the newsletter."}</li>
              <li><strong>{"Apollo"}</strong>{": source of professional B2B contact data used in commercial prospecting, as described in section 03. Apollo processes that data under its own "}<a className="link-stylus" href="https://www.apollo.io/privacy-policy" target="_blank" rel="noopener noreferrer">{"privacy policy"}</a>{"."}</li>
              <li><strong>{"Smartlead"}</strong>{": B2B commercial email sending platform. It sends prospecting messages and may measure opens, clicks, deliveries, bounces and replies. Smartlead processes that data under its own "}<a className="link-stylus" href="https://www.smartlead.ai/privacy-policy" target="_blank" rel="noopener noreferrer">{"privacy policy"}</a>{"."}</li>
              <li><strong>{"Zapmail"}</strong>{": mailboxes on secondary domains used to send those commercial emails. Zapmail processes that data under its own "}<a className="link-stylus" href="https://zapmail.ai/Privacy-Policy" target="_blank" rel="noopener noreferrer">{"privacy policy"}</a>{"."}</li>
              <li><strong>{"MillionVerifier"}</strong>{": verifies whether a work email address is valid before it is used in a prospecting sequence. MillionVerifier processes that data under its own "}<a className="link-stylus" href="https://www.millionverifier.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">{"privacy policy"}</a>{"."}</li>
              </ul>
              <h3>{"Transfers to Meta, TikTok and Google for advertising and measurement"}</h3>
              <p>{"Only with your express acceptance, we make advertising transfers of browsing and interaction data to "}<strong>{"Meta Platforms"}</strong>{" (Meta Pixel) and "}<strong>{"TikTok"}</strong>{" (TikTok Pixel) to measure conversions, attribute results to advertisements and optimize advertising. We also communicate data to "}<strong>{"Google"}</strong>{" through Google Analytics 4 and Google Tag Manager for measurement and analytics."}</p>
              <p>{"These companies may process the data under their own policies: "}<a className="link-stylus" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">{"Meta privacy"}</a>{", "}<a className="link-stylus" href="https://www.tiktok.com/legal/page/row/privacy-policy/en" target="_blank" rel="noopener noreferrer">{"TikTok privacy"}</a>{" and "}<a className="link-stylus" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{"Google privacy"}</a>{"."}</p>
              <p><strong>{"Express acceptance of advertising transfers."}</strong>{" Advertising transfers to Meta and TikTok are activated only when you expressly accept them by clicking «Accept» in the cookie notice. Scrolling, visiting another page or interacting with the site never activates the Meta or TikTok pixels. If you do not click «Accept», these pixels remain blocked on this and later visits. You can give your express acceptance later by opening «Cookie preferences» in the footer and clicking «Accept»."}</p>
              <p><strong>{"Implied consent for analytics."}</strong>{" On your first visit, all tracking tools remain blocked when you open the site. Google Analytics 4, Google Tag Manager, Vercel Analytics and Vercel Speed Insights are activated when you click «Accept» or, based on implied consent, when you continue browsing after the cookie notice is displayed: by visiting another page, scrolling with the mouse wheel or touchscreen, clicking, typing or submitting a form. Opening the privacy notice, using the controls within the cookie notice itself, or moving with the Tab key does not activate these tools. Continuing to browse only activates analytics; it does not authorize advertising transfers to Meta or TikTok."}</p>
              <p><strong>{"Refusal and withdrawal."}</strong>{" We remember your choice in your browser for later visits. If you do not want these tools to activate or wish to withdraw your consent, select «Disable tracking» in the cookie notice or under «Cookie preferences» in the footer, follow the instructions under "}<a className="link-stylus" href="#cookies">{"Cookies and tracking technologies"}</a>{", or write to "}{emailLink}{" stating that you object to these transfers. This permanently disables both analytics and the advertising pixels in this browser until you expressly enable them again with «Accept». Objecting does not limit your use of the site."}</p>
              <h3>{"Other services and international transfers"}</h3>
              <p>{"The scheduling page embeds "}<strong>{"Cal.com"}</strong>{", and "}<strong>{"WhatsApp"}</strong>{" buttons take you to that service. Both services process data under their own privacy policies."}</p>
              <p>{"The providers mentioned may operate outside Mexico, mainly in the United States. We may also communicate data when required by a competent authority or a legal obligation. We do not sell your personal data. You can request details about providers by writing to "}{emailLink}{"."}</p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and tracking technologies",
          body: (
            <>
              <p>{"This site uses cookies, pixels and web beacons, and browser storage. Google Analytics 4, Google Tag Manager, the Meta Pixel and the TikTok Pixel, as well as Vercel Analytics and Vercel Speed Insights, remain blocked when you open the site. The Meta Pixel and the TikTok Pixel transfer data for advertising and load only when you expressly accept by clicking «Accept» in the cookie notice; scrolling or continuing to browse never loads them. Analytics, through Google Analytics 4, Google Tag Manager, Vercel Analytics and Vercel Speed Insights, runs with implied consent: it loads if you click «Accept» or if, after the cookie notice is displayed, you continue browsing by visiting another page, scrolling or interacting with the site. You can disable analytics at any time. «Disable tracking» permanently blocks all of these tools, on this and later visits, until you expressly enable them again with «Accept». These technologies obtain personal data such as your IP address, browser and device information, the pages you visit, the source of your visit and the actions you take."}</p>
              <ul>
              <li><strong>{"Google Analytics 4"}</strong>{": measurement of visits, page views, clicks on WhatsApp, email and scheduling links, contact form submissions and bookings, to analyze site usage and campaign results."}</li>
              <li><strong>{"Google Tag Manager"}</strong>{": management and loading of Google measurement tags."}</li>
              <li><strong>{"Meta Pixel"}</strong>{": advertising transfer, only with express acceptance. Records visits, WhatsApp clicks, contact form submissions, scheduling clicks and bookings to measure conversions from Facebook and Instagram ads and optimize advertising."}</li>
              <li><strong>{"TikTok Pixel"}</strong>{": advertising transfer, only with express acceptance. Records visits, views of the scheduling page, scheduling and WhatsApp clicks and bookings to measure conversions from TikTok ads and optimize advertising."}</li>
              <li><strong>{"Vercel Analytics and Vercel Speed Insights"}</strong>{": aggregate measurement of visits and site performance."}</li>
              <li><strong><code>{"NEXT_LOCALE"}</code>{" cookie"}</strong>{": our own technical cookie that remembers your chosen language."}</li>
              <li><strong>{"Session storage ("}<code>{"sessionStorage"}</code>{")"}</strong>{": we store the landing page, UTM parameters and "}<code>{"gclid"}</code>{" identifier in "}<code>{"car_attr"}</code>{"; whether calculator use was already recorded in "}<code>{"calculator_use"}</code>{"; and an internal testing flag in "}<code>{"car_qa"}</code>{". This data is kept during the tab session."}</li>
              <li><strong>{"Cookie preference"}</strong>{": we store your cookie notice choice in your browser ("}<code>{"car_tracking_pref"}</code>{"), solely to remember that decision."}</li>
              <li><strong>{"Cal.com calendar"}</strong>{": when the embedded calendar loads, Cal.com receives connection data and may use its own cookies."}</li>
              </ul>
              <p>{"If JavaScript is disabled in your browser, the site does not load these tracking tools."}</p>
              <h3>{"How to disable or opt out of tracking"}</h3>
              <ul>
              <li><strong>{"On this site"}</strong>{": select «Disable tracking» in the cookie notice, or open «Cookie preferences» in the footer of any page and choose that option. Google Analytics 4, Google Tag Manager, the Meta Pixel, the TikTok Pixel, Vercel Analytics and Vercel Speed Insights will remain permanently blocked in this browser, even if you continue browsing or return later, and the site will delete the cookies from those tools that it can remove. You can re-enable tracking by opening «Cookie preferences» in the footer and clicking «Accept»."}</li>
              <li><strong>{"In your browser"}</strong>{": open settings, go to the privacy or cookies and site data section, and block or delete this site's cookies. In Chrome, go to Settings > Privacy and security; in Firefox, Settings > Privacy & Security; in Safari, Settings > Privacy; in Edge, Settings > Cookies and site permissions. You can also use extensions that block trackers."}</li>
              <li><strong>{"Google Analytics"}</strong>{": install the "}<a className="link-stylus" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">{"Google Analytics opt-out browser add-on"}</a>{"."}</li>
              <li><strong>{"Google Ads"}</strong>{": change your preferences in "}<a className="link-stylus" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">{"Google My Ad Center"}</a>{"."}</li>
              <li><strong>{"Meta"}</strong>{": review "}<a className="link-stylus" href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noopener noreferrer">{"Meta ad preferences"}</a>{"."}</li>
              <li><strong>{"TikTok"}</strong>{": see "}<a className="link-stylus" href="https://www.tiktok.com/legal/page/row/cookie-policy/en" target="_blank" rel="noopener noreferrer">{"TikTok's cookie policy"}</a>{" and, in the app, the ads settings to turn off personalized ads."}</li>
              <li><strong>{"By email"}</strong>{": write to "}{emailLink}{" to object to the use of your data for advertising measurement or request its deletion."}</li>
              </ul>
            </>
          ),
        },
        {
          id: "retention",
          title: "Data retention",
          body: (
            <>
              <ul>
              <li>{"Inquiries that did not lead to a contract: up to 24 months after the last exchange, or sooner if you request deletion."}</li>
              <li>{"Clients, contracts and receipts: for as long as necessary to meet contractual, tax, commercial and accounting obligations."}</li>
              <li>{"Commercial prospecting data: for as long as necessary for the proposals and invitations described, or until you opt out or request cancellation."}</li>
              <li>{"Newsletter: while you remain subscribed. When you unsubscribe, we remove your address from the list."}</li>
              <li>{"Suppression list: for as long as necessary to honor your opt-out."}</li>
              </ul>
              <p>{"When the period ends, we block and delete the data. Third-party measurement data is retained according to each provider's retention periods."}</p>
            </>
          ),
        },
        {
          id: "security",
          title: "Security measures",
          body: (
            <>
              <p>{"All traffic is encrypted with HTTPS/TLS, enforced by HSTS. Credentials for the email provider and the case-management system remain on the server. A Content Security Policy restricts where the site can load code from, and a security header prevents other sites from embedding these pages."}</p>
              <p>{"No system is infallible. If a breach significantly affects your rights, we will immediately inform you by email of what we know and the measures we are taking."}</p>
            </>
          ),
        },
        {
          id: "arco",
          title: "ARCO rights and limiting use",
          body: (
            <>
              <ul>
              <li><strong>{"Access"}</strong>{": know what data we hold about you and how we use it."}</li>
              <li><strong>{"Rectification"}</strong>{": correct inaccurate or incomplete data."}</li>
              <li><strong>{"Cancellation"}</strong>{": request deletion of your data."}</li>
              <li><strong>{"Objection"}</strong>{": request that we stop using your data for a specific purpose."}</li>
              </ul>
              <p>{"To exercise any of these rights, you or your representative must send "}{emailLink}{" a request containing:"}</p>
              <ol>
              <li>{"The data subject's name and address or any other means of receiving notices."}</li>
              <li>{"Documents proving the identity of the data subject or, where applicable, the authority and identity of their representative."}</li>
              <li>{"A clear and precise description of the personal data involved, except for access requests."}</li>
              <li>{"The right being exercised; for rectification, the requested corrections and supporting documents."}</li>
              <li>{"Any other information that helps locate the data, such as the email address you used to contact us."}</li>
              </ol>
              <p>{"We will respond within a maximum of "}<strong>{"20 business days"}</strong>{" from receipt of the request. If granted, we will make it effective within the "}<strong>{"15 business days"}</strong>{" following the date we communicate our response. These periods may be extended once for an equal period if circumstances justify it, and we will explain why. The procedure is free. If you disagree with the response, you may contact Mexico's Ministry of Anticorruption and Good Governance (Secretaría Anticorrupción y Buen Gobierno)."}</p>
              <p>{"You may also write to the same email address to specify which use or disclosure you want to limit, without canceling all your data. For the newsletter, use the unsubscribe link in any email."}</p>
            </>
          ),
        },
        {
          id: "minors",
          title: "Minors",
          body: (
            <>
              <p>{"This site is intended for companies and professionals. We do not knowingly collect data from minors. If you are a parent or guardian and believe a minor sent us their data, write to "}{emailLink}{" and we will delete it."}</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this notice",
          body: (
            <>
              <p>{"We will publish any change at "}<a className="link-stylus" href="https://www.carlosanayaruiz.com/en/privacy">{"www.carlosanayaruiz.com/en/privacy"}</a>{" and in the "}<a className="link-stylus" href="https://www.carlosanayaruiz.com/es/privacidad">{"Spanish version"}</a>{", together with the update date. If a change involves a new purpose that requires your consent, we will notify you by email or, if we do not have your email address, through a visible notice on the site, and obtain the applicable consent before applying it. If the two versions differ, the Spanish version prevails."}</p>
            </>
          ),
        },
      ]
    : [
        {
          id: "responsable",
          title: "Responsable de tus datos",
          body: (
            <>
              <p><strong>{"Carlos Anaya Ruiz"}</strong>{", persona física con actividad empresarial, titular de la consultora de software «Carlos Anaya Ruiz», es el responsable del tratamiento de tus datos personales. Domicilio para oír y recibir notificaciones: Calle General Salvador Alvarado 72, Col. Escandón, Alcaldía Miguel Hidalgo, C.P. 11800, Ciudad de México, México. Para cualquier notificación o asunto de privacidad, escribe a "}{emailLink}{"."}</p>
              <p>{"Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), publicada en el Diario Oficial de la Federación el 20 de marzo de 2025, con sus reformas vigentes."}</p>
            </>
          ),
        },
        {
          id: "datos",
          title: "Datos personales que tratamos",
          body: (
            <>
              <ul>
              <li><strong>{"Contacto y cotización."}</strong>{" Al enviar el formulario de contacto recibimos tu nombre, correo, tema, la URL de tu sitio (opcional) y tu mensaje. También recibimos la página desde la que lo enviaste, el idioma y el origen de la visita: página de entrada, parámetros de campaña (UTM) e identificador de clic de Google (gclid), si existen. El mensaje llega a nuestro correo mediante Resend y a nuestro sistema de gestión para darle seguimiento."}</li>
              <li><strong>{"Boletín."}</strong>{" Solo tu correo electrónico, cuando te suscribes voluntariamente."}</li>
              <li><strong>{"Avisos de lanzamiento."}</strong>{" Tu correo, la página de origen, el idioma y, en el caso del libro, el formato elegido."}</li>
              <li><strong>{"Agenda."}</strong>{" Los datos que captures al reservar una llamada en el calendario de Cal.com."}</li>
              <li><strong>{"WhatsApp."}</strong>{" Si nos escribes por WhatsApp, recibimos tu número telefónico, tu nombre de perfil y el contenido de la conversación, incluidos los datos de campaña que se agreguen al mensaje prellenado."}</li>
              <li><strong>{"Datos técnicos y de navegación."}</strong>{" Dirección IP, agente de usuario, URL solicitada, datos del navegador y del dispositivo, páginas visitadas e interacciones con el sitio y con los anuncios."}</li>
              <li><strong>{"Clientes."}</strong>{" Si contratas nuestros servicios, los datos necesarios para prestar, cobrar y facturar el servicio, incluidos tus datos fiscales."}</li>
              <li><strong>{"Prospección comercial."}</strong>{" Datos de contacto profesionales obtenidos de otras fuentes, como se explica en la sección "}<a className="link-stylus" href="#prospeccion">{"Datos obtenidos de fuentes de terceros / prospección comercial"}</a>{"."}</li>
              </ul>
              <p>{"No solicitamos datos personales sensibles y te pedimos no incluirlos en tus mensajes. Si nos envías datos sensibles que no necesitamos, puedes solicitarnos su eliminación. No tomamos decisiones automatizadas que produzcan efectos jurídicos o te afecten de manera similar."}</p>
              <p>{"El lector de XML CFDI del sitio abre las facturas en tu navegador. Esos XML no se suben a este sitio, no se guardan y no se envían al SAT ni a ningún otro servicio."}</p>
            </>
          ),
        },
        {
          id: "prospeccion",
          title: "Datos obtenidos de fuentes de terceros / prospección comercial",
          body: (
            <>
              <p>{"Para contactar a empresas y profesionales podemos obtener datos de contacto profesionales que no nos proporcionaste directamente: "}<strong>{"nombre, puesto, empresa y correo electrónico laboral"}</strong>{". Provienen de bases de datos comerciales B2B, como "}<strong>{"Apollo"}</strong>{", y de fuentes profesionales públicas, como sitios web de empresas, directorios y fichas o perfiles profesionales de acceso público. En el primer correo te enviamos el enlace a este aviso, conforme a los artículos 14 a 17 de la LFPDPPP."}</p>
              <h3>{"Finalidad y fundamento"}</h3>
              <p>{"Usamos estos datos para identificar organizaciones a las que puedan servir nuestros servicios, enviar propuestas comerciales e invitaciones de colaboración o alianza, y dar seguimiento a esas comunicaciones. No los vendemos ni los usamos para inscribirte en el boletín."}</p>
              <p>{"El tratamiento se realiza conforme a la LFPDPPP. Cuando los datos figuran en fuentes de acceso público, se aplica el artículo 9, fracción II. En los demás casos, el tratamiento requiere tu consentimiento conforme al artículo 7, que puede ser tácito cuando se te ha puesto a disposición este aviso y no manifiestas tu voluntad en contrario, salvo que la ley exija consentimiento expreso. Puedes negarte u oponerte en cualquier momento."}</p>
              <h3>{"Medición de correos"}</h3>
              <p>{"Los correos de prospección pueden incluir píxeles o balizas web y enlaces con seguimiento de la plataforma de envío de correo comercial B2B, Smartlead, para medir aperturas, clics, entregas, rebotes y respuestas. Puedes limitar la medición de aperturas desactivando la descarga automática de imágenes en tu programa de correo. Para detener estos correos, solicita la baja."}</p>
              <h3>{"Cómo darte de baja"}</h3>
              <p>{"Responde a cualquiera de nuestros correos con la palabra "}<strong>{"«baja»"}</strong>{" o escribe a "}{emailLink}{". Dejaremos de enviarte comunicaciones comerciales y suprimiremos tus datos en todos los canales comerciales: la base de prospección, las secuencias de envío, los buzones de dominios secundarios y las listas de verificación de correos. Únicamente conservaremos tu correo y la fecha de la baja en una lista de exclusión, que se usa solo para respetar tu decisión y no volver a contactarte. Darte de baja no afecta el acceso a este sitio ni la atención de una solicitud que tú nos envíes."}</p>
              <h3>{"Derechos ARCO sobre estos datos"}</h3>
              <p>{"Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento. Para ello, envía un correo a "}{emailLink}{" con el asunto ARCO e incluye:"}</p>
              <ul>
              <li>{"Tu nombre y un medio para recibir notificaciones, como tu correo electrónico. Indica también el correo laboral en el que recibiste nuestros mensajes para facilitar la búsqueda."}</li>
              <li>{"Documentos que acrediten tu identidad o, en su caso, la personalidad e identidad de tu representante."}</li>
              <li>{"El derecho que deseas ejercer y la descripción clara de los datos, salvo cuando solicites acceso."}</li>
              <li>{"Si solicitas rectificación, los datos correctos y, si los tienes, los documentos que la sustenten, así como cualquier otro elemento que facilite localizar tus datos."}</li>
              </ul>
              <p>{"Te comunicaremos nuestra respuesta en un máximo de "}<strong>{"20 días hábiles"}</strong>{" contados desde la recepción de la solicitud y, si procede, la haremos efectiva dentro de los "}<strong>{"15 días hábiles"}</strong>{" siguientes a la comunicación de la respuesta. Ambos plazos pueden ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen. El ejercicio de estos derechos es gratuito."}</p>
              <h3>{"Revocación del consentimiento"}</h3>
              <p>{"Puedes revocar tu consentimiento en cualquier momento respondiendo "}<strong>{"«baja»"}</strong>{" o escribiendo a "}{emailLink}{" con el asunto «Revocación de consentimiento», indicando tu nombre y el correo al que te contactamos. La revocación no tiene efectos retroactivos. Dejaremos de tratar tus datos para prospección y los suprimiremos, salvo la constancia mínima de exclusión descrita arriba o los datos que debamos conservar por obligación legal."}</p>
            </>
          ),
        },
        {
          id: "finalidades",
          title: "Finalidades del tratamiento",
          body: (
            <>
              <h3>{"Finalidades primarias"}</h3>
              <ul>
              <li>{"Atender tu solicitud, responderte y darle seguimiento."}</li>
              <li>{"Preparar y enviarte propuestas de servicio."}</li>
              <li>{"Agendar y realizar llamadas."}</li>
              <li>{"Prestar, cobrar y facturar los servicios contratados, y conservar constancia de los acuerdos."}</li>
              <li>{"Enviarte el aviso de lanzamiento que solicitaste."}</li>
              <li>{"Mantener el funcionamiento y la seguridad del sitio y evitar envíos automatizados abusivos."}</li>
              </ul>
              <h3>{"Finalidades de comunicación, medición y publicidad"}</h3>
              <ul>
              <li>{"Enviarte el boletín semanal con los artículos del blog, únicamente si te suscribes. Sus enlaces incluyen parámetros utm_source para medir las visitas que llegan desde el boletín."}</li>
              <li>{"Medir visitas, el uso del sitio y el resultado de nuestros anuncios, y optimizar la publicidad."}</li>
              <li>{"Enviar propuestas comerciales e invitaciones de colaboración mediante la prospección descrita en este aviso."}</li>
              </ul>
              <p>{"Puedes negarte a estas finalidades escribiendo a "}{emailLink}{", usando el enlace de baja del boletín o desactivando el rastreo como se explica en "}<a className="link-stylus" href="#cookies">{"Cookies y tecnologías de rastreo"}</a>{". Negarte no afecta la atención de tu solicitud."}</p>
            </>
          ),
        },
        {
          id: "consentimiento",
          title: "Consentimiento y revocación",
          body: (
            <>
              <p>{"Al enviar el formulario de contacto o solicitar un aviso de lanzamiento, das tu consentimiento para atender esa solicitud. El boletín es voluntario y requiere que te suscribas; escribirnos no te da de alta en él."}</p>
              <p>{"Puedes revocar tu consentimiento en cualquier momento escribiendo a "}{emailLink}{" e indicando qué tratamiento deseas detener. La revocación no tiene efectos retroactivos. Dejaremos de usar tus datos para esa finalidad y los eliminaremos, salvo que debamos conservarlos por una obligación legal o para ejercer o defender un derecho."}</p>
            </>
          ),
        },
        {
          id: "terceros",
          title: "Encargados y transferencias",
          body: (
            <>
              <h3>{"Encargados"}</h3>
              <p>{"Los siguientes proveedores reciben datos para prestar un servicio por nuestra cuenta. Esa comunicación es una remisión a un encargado."}</p>
              <ul>
              <li><strong>{"Vercel"}</strong>{": hospeda el sitio y nuestro sistema de gestión, y provee medición agregada de tráfico y rendimiento mediante Vercel Analytics y Speed Insights."}</li>
              <li><strong>{"Resend"}</strong>{": entrega los correos generados por los formularios y envía el boletín."}</li>
              <li><strong>{"Apollo"}</strong>{": origen de datos de contacto profesionales B2B usados en la prospección comercial, como se describe en la sección 03. Apollo trata esos datos conforme a su propia "}<a className="link-stylus" href="https://www.apollo.io/privacy-policy" target="_blank" rel="noopener noreferrer">{"política de privacidad"}</a>{"."}</li>
              <li><strong>{"Smartlead"}</strong>{": plataforma de envío de correo comercial B2B. Envía los mensajes de prospección y puede medir aperturas, clics, entregas, rebotes y respuestas. Smartlead trata esos datos conforme a su propia "}<a className="link-stylus" href="https://www.smartlead.ai/privacy-policy" target="_blank" rel="noopener noreferrer">{"política de privacidad"}</a>{"."}</li>
              <li><strong>{"Zapmail"}</strong>{": buzones de correo de dominios secundarios con los que se envían esos correos comerciales. Zapmail trata esos datos conforme a su propia "}<a className="link-stylus" href="https://zapmail.ai/Privacy-Policy" target="_blank" rel="noopener noreferrer">{"política de privacidad"}</a>{"."}</li>
              <li><strong>{"MillionVerifier"}</strong>{": verifica si un correo laboral es válido antes de usarlo en una secuencia de prospección. MillionVerifier trata esos datos conforme a su propia "}<a className="link-stylus" href="https://www.millionverifier.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer">{"política de privacidad"}</a>{"."}</li>
              </ul>
              <h3>{"Transferencias a Meta, TikTok y Google para publicidad y medición"}</h3>
              <p>{"Solo con tu aceptación expresa, realizamos transferencias publicitarias de datos de navegación e interacción a "}<strong>{"Meta Platforms"}</strong>{" (Píxel de Meta) y a "}<strong>{"TikTok"}</strong>{" (Píxel de TikTok) para medir conversiones, atribuir resultados a anuncios y optimizar la publicidad. También comunicamos datos a "}<strong>{"Google"}</strong>{" mediante Google Analytics 4 y Google Tag Manager para medición y análisis."}</p>
              <p>{"Estas empresas pueden tratar los datos conforme a sus propias políticas: "}<a className="link-stylus" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">{"privacidad de Meta"}</a>{", "}<a className="link-stylus" href="https://www.tiktok.com/legal/page/row/privacy-policy/es" target="_blank" rel="noopener noreferrer">{"privacidad de TikTok"}</a>{" y "}<a className="link-stylus" href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener noreferrer">{"privacidad de Google"}</a>{"."}</p>
              <p><strong>{"Aceptación expresa de las transferencias publicitarias."}</strong>{" Las transferencias publicitarias a Meta y TikTok solo se activan cuando las aceptas expresamente al pulsar «Aceptar» en el aviso de cookies. Desplazarte, visitar otra página o interactuar con el sitio nunca activa los píxeles de Meta ni de TikTok. Si no pulsas «Aceptar», estos píxeles permanecen bloqueados en esta visita y en las posteriores. Puedes dar tu aceptación expresa más adelante abriendo «Preferencias de cookies» en el pie de página y pulsando «Aceptar»."}</p>
              <p><strong>{"Consentimiento tácito para la analítica."}</strong>{" En tu primera visita, todas las herramientas de rastreo permanecen bloqueadas al abrir el sitio. Google Analytics 4, Google Tag Manager, Vercel Analytics y Vercel Speed Insights se activan cuando pulsas «Aceptar» o, con consentimiento tácito, cuando continúas navegando después de mostrarse el aviso de cookies: al visitar otra página, desplazarte con la rueda del ratón o con la pantalla táctil, hacer clic, escribir o enviar un formulario. Abrir el aviso de privacidad, usar los controles del propio aviso de cookies o moverte con la tecla Tab no activa estas herramientas. Continuar navegando solo activa la analítica; no autoriza las transferencias publicitarias a Meta ni a TikTok."}</p>
              <p><strong>{"Negativa y revocación."}</strong>{" Recordamos tu elección en tu navegador para visitas posteriores. Si no quieres que estas herramientas se activen o deseas revocar tu consentimiento, selecciona «Desactivar rastreo» en el aviso de cookies o en «Preferencias de cookies» del pie de página, sigue las instrucciones de "}<a className="link-stylus" href="#cookies">{"Cookies y tecnologías de rastreo"}</a>{", o escribe a "}{emailLink}{" indicando que te opones a estas transferencias. Esto desactiva de forma permanente tanto la analítica como los píxeles publicitarios en este navegador, hasta que vuelvas a activarlos expresamente con «Aceptar». Oponerte no limita el uso del sitio."}</p>
              <h3>{"Otros servicios y transferencias internacionales"}</h3>
              <p>{"La página de agenda incrusta "}<strong>{"Cal.com"}</strong>{", y los botones de "}<strong>{"WhatsApp"}</strong>{" te llevan a ese servicio. Ambos servicios tratan los datos conforme a sus propias políticas de privacidad."}</p>
              <p>{"Los proveedores mencionados pueden operar fuera de México, principalmente en Estados Unidos. También podemos comunicar datos cuando lo exija una autoridad competente o una obligación legal. No vendemos tus datos personales. Puedes pedir el detalle de los proveedores escribiendo a "}{emailLink}{"."}</p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies y tecnologías de rastreo",
          body: (
            <>
              <p>{"Este sitio usa cookies, píxeles y balizas web, y almacenamiento del navegador. Google Analytics 4, Google Tag Manager, el Píxel de Meta y el Píxel de TikTok, así como Vercel Analytics y Vercel Speed Insights, permanecen bloqueados al abrir el sitio. El Píxel de Meta y el Píxel de TikTok transfieren datos para publicidad y solo se cargan cuando aceptas expresamente al pulsar «Aceptar» en el aviso de cookies; desplazarte o seguir navegando nunca los carga. La analítica, mediante Google Analytics 4, Google Tag Manager, Vercel Analytics y Vercel Speed Insights, funciona con consentimiento tácito: se carga si pulsas «Aceptar» o si, después de mostrarse el aviso de cookies, sigues navegando al visitar otra página, desplazarte o interactuar con el sitio. Puedes desactivar la analítica en cualquier momento. «Desactivar rastreo» bloquea de forma permanente todas estas herramientas, en esta visita y en las posteriores, hasta que vuelvas a activarlas expresamente con «Aceptar». Con estas tecnologías se obtienen datos personales como tu dirección IP, información del navegador y del dispositivo, las páginas que visitas, el origen de la visita y las acciones que realizas."}</p>
              <ul>
              <li><strong>{"Google Analytics 4"}</strong>{": medición de visitas, páginas vistas, clics en enlaces de WhatsApp, correo y agenda, envíos del formulario de contacto y reservas, para analizar el uso del sitio y el resultado de las campañas."}</li>
              <li><strong>{"Google Tag Manager"}</strong>{": administración y carga de etiquetas de medición de Google."}</li>
              <li><strong>{"Píxel de Meta"}</strong>{": transferencia publicitaria, solo con aceptación expresa. Registra visitas, clics a WhatsApp, envíos del formulario de contacto, clics en la agenda y reservas para medir conversiones de anuncios de Facebook e Instagram y optimizar la publicidad."}</li>
              <li><strong>{"Píxel de TikTok"}</strong>{": transferencia publicitaria, solo con aceptación expresa. Registra visitas, vistas de la página de agenda, clics en agenda y WhatsApp y reservas para medir conversiones de anuncios de TikTok y optimizar la publicidad."}</li>
              <li><strong>{"Vercel Analytics y Vercel Speed Insights"}</strong>{": medición agregada de visitas y del rendimiento del sitio."}</li>
              <li><strong>{"Cookie "}<code>{"NEXT_LOCALE"}</code></strong>{": cookie técnica propia que recuerda el idioma elegido."}</li>
              <li><strong>{"Almacenamiento de sesión ("}<code>{"sessionStorage"}</code>{")"}</strong>{": guardamos en "}<code>{"car_attr"}</code>{" la página de entrada, los parámetros UTM y el identificador "}<code>{"gclid"}</code>{"; en "}<code>{"calculator_use"}</code>{", si ya se registró el uso de la calculadora; y en "}<code>{"car_qa"}</code>{", una marca para pruebas internas. Estos datos se conservan durante la sesión de la pestaña."}</li>
              <li><strong>{"Preferencia de cookies"}</strong>{": guardamos en tu navegador tu elección sobre el aviso de cookies ("}<code>{"car_tracking_pref"}</code>{"), únicamente para recordar esa decisión."}</li>
              <li><strong>{"Calendario de Cal.com"}</strong>{": al cargar el calendario incrustado, Cal.com recibe los datos de conexión y puede usar sus propias cookies."}</li>
              </ul>
              <p>{"Si tu navegador tiene JavaScript desactivado, el sitio no carga estas herramientas de rastreo."}</p>
              <h3>{"Cómo desactivar o rechazar el rastreo"}</h3>
              <ul>
              <li><strong>{"En este sitio"}</strong>{": pulsa «Desactivar rastreo» en el aviso de cookies o abre «Preferencias de cookies» en el pie de cualquier página y selecciona esa opción. Google Analytics 4, Google Tag Manager, el Píxel de Meta, el Píxel de TikTok, Vercel Analytics y Vercel Speed Insights quedarán bloqueados de forma permanente en este navegador, incluso si sigues navegando o vuelves después, y se eliminarán las cookies de esas herramientas que el sitio puede borrar. Puedes volver a activarlo abriendo «Preferencias de cookies» en el pie de página y pulsando «Aceptar»."}</li>
              <li><strong>{"En tu navegador"}</strong>{": abre la configuración, entra a la sección de privacidad o de cookies y datos de sitios, y bloquea o elimina las cookies de este sitio. En Chrome está en Configuración > Privacidad y seguridad; en Firefox, en Ajustes > Privacidad y seguridad; en Safari, en Configuración o Ajustes > Privacidad; en Edge, en Configuración > Cookies y permisos del sitio. También puedes usar extensiones que bloqueen rastreadores."}</li>
              <li><strong>{"Google Analytics"}</strong>{": instala el "}<a className="link-stylus" href="https://tools.google.com/dlpage/gaoptout?hl=es-419" target="_blank" rel="noopener noreferrer">{"complemento de inhabilitación de Google Analytics"}</a>{"."}</li>
              <li><strong>{"Google Ads"}</strong>{": cambia tus preferencias en "}<a className="link-stylus" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">{"Mi centro de anuncios de Google"}</a>{"."}</li>
              <li><strong>{"Meta"}</strong>{": revisa las "}<a className="link-stylus" href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noopener noreferrer">{"preferencias de anuncios de Meta"}</a>{"."}</li>
              <li><strong>{"TikTok"}</strong>{": consulta la "}<a className="link-stylus" href="https://www.tiktok.com/legal/page/row/cookie-policy/es" target="_blank" rel="noopener noreferrer">{"política de cookies de TikTok"}</a>{" y, en la aplicación, la configuración de anuncios para desactivar los anuncios personalizados."}</li>
              <li><strong>{"Por correo"}</strong>{": escribe a "}{emailLink}{" para oponerte al uso de tus datos para medición publicitaria o solicitar su eliminación."}</li>
              </ul>
            </>
          ),
        },
        {
          id: "conservacion",
          title: "Conservación de los datos",
          body: (
            <>
              <ul>
              <li>{"Consultas que no derivaron en contratación: como máximo 24 meses después del último intercambio, y antes si solicitas su eliminación."}</li>
              <li>{"Clientes, contratos y comprobantes: el tiempo necesario para cumplir obligaciones contractuales, fiscales, comerciales y contables."}</li>
              <li>{"Datos de prospección comercial: mientras sean necesarios para las propuestas e invitaciones descritas, o hasta que solicites la baja o la cancelación."}</li>
              <li>{"Boletín: mientras sigas suscrito. Al darte de baja retiramos tu dirección de la lista."}</li>
              <li>{"Lista de exclusión: el tiempo necesario para respetar tu baja."}</li>
              </ul>
              <p>{"Cumplido el plazo, bloqueamos y eliminamos los datos. Los datos de medición de terceros se conservan conforme a los plazos de cada proveedor."}</p>
            </>
          ),
        },
        {
          id: "seguridad",
          title: "Medidas de seguridad",
          body: (
            <>
              <p>{"Todo el tráfico viaja cifrado con HTTPS/TLS, forzado con HSTS. Las credenciales del proveedor de correo y del sistema de gestión permanecen en el servidor. Una política de seguridad de contenido (Content Security Policy) restringe el origen del código que puede cargar el sitio, y la cabecera de seguridad impide que otros sitios incrusten estas páginas."}</p>
              <p>{"Ningún sistema es infalible. Si ocurre una vulneración que afecte de forma significativa tus derechos, te informaremos de inmediato por correo con lo que sepamos y las medidas que estemos tomando."}</p>
            </>
          ),
        },
        {
          id: "arco",
          title: "Derechos ARCO y limitación del uso",
          body: (
            <>
              <ul>
              <li><strong>{"Acceso"}</strong>{": conocer qué datos tuyos tenemos y para qué los usamos."}</li>
              <li><strong>{"Rectificación"}</strong>{": corregir datos inexactos o incompletos."}</li>
              <li><strong>{"Cancelación"}</strong>{": solicitar la eliminación de tus datos."}</li>
              <li><strong>{"Oposición"}</strong>{": solicitar que dejemos de usar tus datos para una finalidad concreta."}</li>
              </ul>
              <p>{"Para ejercer cualquiera de estos derechos, tú o tu representante deben enviar a "}{emailLink}{" una solicitud que incluya:"}</p>
              <ol>
              <li>{"El nombre del titular y su domicilio o cualquier otro medio para recibir notificaciones."}</li>
              <li>{"Los documentos que acrediten la identidad del titular o, en su caso, la personalidad e identidad de su representante."}</li>
              <li>{"La descripción clara y precisa de los datos personales involucrados, salvo en solicitudes de acceso."}</li>
              <li>{"El derecho que se ejerce; en rectificación, las correcciones solicitadas y los documentos que las sustenten."}</li>
              <li>{"Cualquier otro elemento que facilite localizar los datos, como el correo con el que nos contactaste."}</li>
              </ol>
              <p>{"Responderemos en un máximo de "}<strong>{"20 días hábiles"}</strong>{" desde la recepción de la solicitud. Si procede, la haremos efectiva dentro de los "}<strong>{"15 días hábiles"}</strong>{" siguientes a la fecha en que comuniquemos la respuesta. Los plazos pueden ampliarse una sola vez por un periodo igual si las circunstancias lo justifican, con aviso del motivo. El trámite es gratuito. Si no estás conforme con la respuesta, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno."}</p>
              <p>{"También puedes escribir a ese mismo correo para indicar qué uso o divulgación deseas limitar, sin cancelar todos tus datos. Para el boletín, usa el enlace de baja de cualquier envío."}</p>
            </>
          ),
        },
        {
          id: "menores",
          title: "Personas menores de edad",
          body: (
            <>
              <p>{"Este sitio se dirige a empresas y profesionales. No recabamos deliberadamente datos de personas menores de edad. Si eres madre, padre o tutor y crees que una persona menor nos envió sus datos, escribe a "}{emailLink}{" y los eliminaremos."}</p>
            </>
          ),
        },
        {
          id: "cambios",
          title: "Cambios a este aviso",
          body: (
            <>
              <p>{"Publicaremos cualquier cambio en "}<a className="link-stylus" href="https://www.carlosanayaruiz.com/es/privacidad">{"www.carlosanayaruiz.com/es/privacidad"}</a>{" y en su "}<a className="link-stylus" href="https://www.carlosanayaruiz.com/en/privacy">{"versión en inglés"}</a>{", con su fecha de actualización. Si el cambio implica una nueva finalidad que requiera tu consentimiento, te lo comunicaremos por correo electrónico o, cuando no tengamos tu correo, mediante un aviso visible en el sitio, y recabaremos el consentimiento que corresponda antes de aplicarla. En caso de discrepancia entre ambas versiones, prevalece la versión en español."}</p>
            </>
          ),
        },
      ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateLegalPageGraph(locale, 'privacy', {
              // Idéntico al h1 y al lead renderizados, y a la miga de pan
              // visible de abajo.
              name: t('privacyTitle'),
              description: t('privacyLead'),
              datePublished: LAST_UPDATED,
              dateModified: LAST_UPDATED,
            })
          ),
        }}
      />

      <div
        className="grid"
        style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}
      >
        <Rail />

        <div className="min-w-0">
          {/* ═══ CABECERA ════════════════════════════════════════
              Sin aguja y sin marcas: el instrumento en vivo es de la home.
              Aquí el eje de la izquierda solo da continuidad de material. */}
          <section className="hero-in px-(--gutter) pt-16 pb-16 sm:px-10">
            {/* ── LA HOJA TIENE DOS MÁRGENES ── */}
            <div className="ledger">
              <div className="min-w-0">
                <p className="stamp">Legal</p>

                <h1 className="mt-6 max-w-[13ch] text-hero text-ink">
                  {t('privacyTitle')}
                </h1>

                <p className="mt-10 max-w-[46ch] font-human text-lead text-ink-muted">
                  {t('privacyLead')}
                </p>

                <p className="stamp mt-8">
                  {en ? 'Last updated' : 'Última actualización'}:{' '}
                  <time dateTime={LAST_UPDATED} data-numeric="">
                    {updatedLabel}
                  </time>
                </p>
              </div>

              {/* ── EL MARGEN DE ANOTACIÓN ──
                  Sin índice: el documento ya trae el suyo, pegajoso, en su
                  propia sección. Dos índices en una pantalla son el mismo
                  dato dos veces. Esto es la FICHA — cláusulas, fecha y
                  responsable— que es lo que se mira antes de decidir si se
                  lee. */}
              <aside className="margin margin-sticky">
                <div className="margin-row">
                  <span className="margin-key">
                    {en ? 'clauses' : 'cláusulas'}
                  </span>
                  <span className="margin-read">{sections.length}</span>
                  <span className="margin-val">
                    {en
                      ? 'numbered, cited by number.'
                      : 'numeradas, y se citan por número.'}
                  </span>
                </div>

                <div className="margin-row">
                  <span className="margin-key">
                    {en ? 'in force since' : 'vigente desde'}
                  </span>
                  <span className="margin-val !text-ink">
                    <time dateTime={LAST_UPDATED} data-numeric="">
                      {updatedLabel}
                    </time>
                  </span>
                </div>

                <div className="margin-row">
                  <span className="margin-key">
                    {en ? 'accountable' : 'responsable'}
                  </span>
                  <span className="margin-val !text-ink">{NAP.name}</span>
                  <span className="margin-val">{NAP.email}</span>
                </div>
              </aside>
            </div>
          </section>

          {/* ═══ RESUMEN ═════════════════════════════════════════
              Los tres hechos que cambian todo lo demás. Antes eran tres
              tarjetas de cristal inclinables con un icono en un cuadro
              redondeado; ahora son tres filas de registro, que es lo que
              siempre fueron: una lista de tres afirmaciones. */}
          <section className="border-t border-hairline px-(--gutter) pb-20 pt-11 sm:px-10">
            <p className="stamp">{en ? 'Summary' : 'Resumen'}</p>

            <ul className="reveal-stagger mt-8">
              {highlights.map((item) => (
                <li key={item.title} className="band">
                  <p className="text-d3 text-ink">{item.title}</p>
                  <p className="mt-2 max-w-[56ch] text-ink-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* ═══ DOCUMENTO ═══════════════════════════════════════
              Índice de anclas a la izquierda —fijo en escritorio, un
              documento legal se navega antes de leerse— y una sola columna
              de 66 ch a la derecha. Las cláusulas se separan con la regla
              horizontal del sistema; no hay panel que las contenga.

              El numeral SÍ se queda: en un documento legal la secuencia es
              real y se cita por número, así que el índice y el cuerpo tienen
              que coincidir. */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <div className="grid gap-14 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
              <nav
                id="indice-legal"
                aria-label={en ? 'Contents' : 'Contenido'}
                className="r5-toc min-w-0 lg:sticky lg:top-24 lg:self-start"
              >
                <ScrollSpy nav="#indice-legal" />
                <p className="stamp">{en ? 'Contents' : 'Contenido'}</p>
                <ol className="mt-5">
                  {sections.map((section, index) => (
                    <li key={section.id} className="border-t border-hairline">
                      <a
                        href={`#${section.id}`}
                        className="flex gap-3 py-2.5 text-sm text-ink-muted transition-transform duration-150 hover:translate-x-1 hover:text-ink"
                      >
                        <span
                          data-numeric=""
                          className="mt-[0.2em] shrink-0 font-mono text-[length:var(--text-grad)] tracking-[0.09em] text-ink-subtle"
                        >
                          {clause(index)}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="min-w-0">
                {sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="mt-14 scroll-mt-28 border-t border-hairline pt-12 first:mt-0 first:border-t-0 first:pt-0"
                  >
                    <p className="stamp" data-numeric="">
                      § {clause(index)}
                    </p>
                    <h2 className="mt-3 max-w-[24ch] text-d2 text-ink">
                      {section.title}
                    </h2>
                    <div className={`${DOC} mt-6`}>{section.body}</div>
                  </section>
                ))}
              </div>
            </div>
          </section>

          {/* ═══ CIERRE ══════════════════════════════════════════ */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <h2 className="max-w-[20ch] text-d1 text-ink">
              {en
                ? 'Questions about how your data is handled?'
                : '¿Dudas sobre cómo se tratan tus datos?'}
            </h2>
            <p className="mt-6 max-w-[52ch] text-ink-muted">
              {en
                ? 'Ask directly. The same address handles ARCO requests and anything else in this notice.'
                : 'Pregúntame directamente. La misma dirección atiende solicitudes ARCO y cualquier otro punto de este aviso.'}
            </p>
            <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              <a className="link-stylus" href={mailto}>
                {NAP.email} →
              </a>
              <Link className="link-stylus" href="/terminos">
                {t('termsTitle')} →
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
