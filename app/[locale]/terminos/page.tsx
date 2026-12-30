/**
 * ════════════════════════════════════════════════════════════════════════
 * NOTA PARA QUIEN MANTENGA ESTE ARCHIVO — a propósito es un comentario y no
 * texto visible.
 *
 * Estos términos son un PUNTO DE PARTIDA TÉCNICO, del tamaño de una
 * consultoría de una sola persona: cubren únicamente lo que este sitio de
 * verdad es —un sitio informativo, un blog y un formulario de contacto que
 * entrega por correo— y omiten a propósito el relleno
 * corporativo: no hay cláusula de arbitraje, ni cuentas de usuario, ni
 * suscripciones, ni política de reembolsos, ni condiciones de comercio
 * electrónico, porque nada de eso existe aquí. NO son asesoría legal y NO los
 * ha revisado un abogado. Que los revise un abogado mexicano antes de confiar
 * en ellos, en especial la redacción de la limitación de responsabilidad (que
 * conforme al derecho mexicano no puede excluir el dolo ni la culpa grave) y
 * la cláusula de jurisdicción si se esperan clientes fuera de México.
 *
 * ── LA CORRECCIÓN DEL 2026-08-24 ──
 * Dos cláusulas describían el compositor `mailto:` retirado, y la del
 * formulario era la peor del sitio en un sentido concreto: es una LIMITACIÓN
 * DE RESPONSABILIDAD, y trasladaba al visitante un riesgo que hoy es mío. «Que
 * el correo salga depende de tu dispositivo, de tu cliente de correo y de tu
 * proveedor» describía una cadena que ya no existe; la de verdad es Resend y
 * mi infraestructura, las dos bajo mi control. Una cláusula así, además de
 * falsa, no protege: un juez la lee contra quien la redactó.
 *
 * Lo que SÍ se conserva, porque sigue siendo honesto, es que no se promete la
 * entrega de un correo —puede tardar o caer en no deseado— y que hay un canal
 * alterno cuando la cadena falla.
 *
 * Vigente hoy: el formulario es una Server Action que entrega por Resend y
 * reenvía a un sistema de gestión propio; hay un boletín voluntario; y una
 * base de datos de respaldo está prevista y NO conectada. Si algo de eso
 * cambia, estos términos cambian en el mismo commit y LAST_UPDATED se mueve.
 *
 * Todo lo relativo a un proyecto pagado (alcance, tiempos, precio,
 * confidencialidad, titularidad de la propiedad intelectual) va en la
 * propuesta firmada, NO aquí. Si eso cambia, estos términos cambian con ello y
 * LAST_UPDATED se mueve.
 *
 * ── PRESENTACIÓN: «PAPEL AHUMADO» ──
 * Migrado el 2026-08-20, en paralelo con el aviso de privacidad y con la misma
 * estructura: se fueron la aurora, el grano, la cuadrícula, los paneles de
 * cristal, las tres tarjetas inclinables con su icono en un cuadro y los dos
 * botones del cierre. Queda una columna de lectura de ~66 ch, un índice de
 * anclas y reglas horizontales. El único movimiento es `.reveal-stagger` sobre
 * el resumen de tres bandas.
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
import { NAP, SITE_CONFIG } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateLegalPageGraph } from '@/lib/schema'
import { formatDate } from '@/lib/utils'
import { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

/** Fecha real de la última edición de fondo. También alimenta el JSON-LD. */
const LAST_UPDATED = '2026-12-30'

/** Dominio pelado, para el texto. Derivado para que un cambio de dominio
 *  actualice también el copy. */
const DOMAIN = SITE_CONFIG.url.replace(/^https?:\/\//, '')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'

  return generatePageMetadata({
    locale: locale as Locale,
    route: 'terminos',
    title: en ? 'Terms and Conditions of Use' : 'Términos y Condiciones de Uso',
    description: en
      ? 'Terms of use for this site: informational content, no guaranteed rankings, plus intellectual property, liability limits and Mexican governing law.'
      : 'Condiciones de uso del sitio: contenido informativo, sin garantía de posiciones en buscadores, propiedad intelectual y ley aplicable en México.',
  })
}

/**
 * ════════════════════════════════════════════════════════════════
 * LA COLUMNA DE LECTURA — idéntica a la del aviso de privacidad
 *
 * NO se usa `.prose-rich`: esa clase vive FUERA de capa —le gana a cualquier
 * utilidad de Tailwind, así que no se puede corregir desde aquí— y pinta las
 * viñetas con `var(--grad)`, que en este material resuelve a humo sobre
 * hollín: invisible. Además encapsula el código en una píldora con fondo y
 * radio, que es justo la caja que este rediseño quita.
 *
 * Aquí: medida de 66 ch, un solo ritmo vertical, marcador nativo teñido de
 * ceniza y código en mono sin cápsula.
 * ════════════════════════════════════════════════════════════════
 */
const DOC = [
  'max-w-[66ch] break-words text-ink-muted',
  '[&>*+*]:mt-5',
  '[&_h3]:mt-10 [&_h3]:text-d3 [&_h3]:text-ink',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5',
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

interface Highlight {
  title: string
  text: string
}

export default async function TermsPage({ params }: Props) {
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

  /* Derivada de LAST_UPDATED: la fecha visible, la del <time dateTime> y la
     del JSON-LD tienen que ser una sola. Antes eran dos constantes. */
  const updatedLabel = formatDate(LAST_UPDATED, locale as Locale)

  const privacyLink = (
    <Link className="link-stylus" href="/privacidad">
      {t('privacyTitle')}
    </Link>
  )

  /** El numeral de cláusula. Un documento legal SÍ es una secuencia real: se
   *  cita por número, y el índice y el cuerpo tienen que coincidir. */
  const clause = (index: number) => String(index + 1).padStart(2, '0')

  /**
   * Las tres cláusulas que cambian lo que alguien espera de este sitio, arriba
   * y en una sola pantalla.
   *
   * ⚠ NO SON COPY NUEVO NI PROMESAS NUEVAS: cada una resume, en una línea, una
   * sección que está más abajo en este mismo documento —"sin garantía de
   * resultados", "consultar el sitio no crea una relación profesional" y "ley
   * aplicable"—. Si alguna de esas secciones cambia, esta ficha cambia con
   * ella; un resumen que contradiga el cuerpo es peor que no tener resumen.
   */
  const highlights: Highlight[] = en
    ? [
        {
          title: 'No ranking guarantees',
          text: 'Nothing published here promises positions, traffic or revenue. Any figure in a proposal is an estimate.',
        },
        {
          title: 'Reading does not hire me',
          text: 'Work exists only with a written proposal accepted by both sides. That document prevails over this page.',
        },
        {
          title: 'Mexican law applies',
          text: 'These terms are governed by the federal laws of the United Mexican States. Any dispute will be resolved before the competent courts of Mexico.',
        },
      ]
    : [
        {
          title: 'Sin garantía de posiciones',
          text: 'Nada de lo publicado aquí promete posiciones, tráfico ni ingresos. Cualquier cifra en una propuesta es una estimación.',
        },
        {
          title: 'Leerme no es contratarme',
          text: 'El trabajo existe solo con una propuesta escrita aceptada por ambas partes. Ese documento prevalece sobre esta página.',
        },
        {
          title: 'Ley aplicable: México',
          text: 'Estos términos se rigen por la legislación federal de los Estados Unidos Mexicanos. Cualquier controversia se resolverá ante los tribunales competentes de México.',
        },
      ]

  /**
   * Copy de documento largo, escrito aquí y no en messages/*.json por la misma
   * razón que el aviso de privacidad: es un documento, no cadenas de interfaz.
   */
  const sections: LegalSection[] = en
    ? [
        {
          id: 'scope',
          title: 'Scope and acceptance',
          body: (
            <>
              <p>
                These terms govern the use of <code>{DOMAIN}</code>, a site
                operated by <strong>Carlos Anaya Ruiz</strong>, a software
                consultancy in Mexico under the régimen of Persona Física con
                Actividad Empresarial. Carlos personally leads every project,
                backed by the directors of engineering, growth, and operations.
                Browsing the site, reading its content or using its
                contact form means you accept them; if you do not agree with
                something here, the reasonable course is not to use the site.
              </p>
              <p>
                I may update these terms. The last-updated date at the top of
                this page identifies the version in force, and continued use of
                the site after a change means accepting the published version.
              </p>
            </>
          ),
        },
        {
          id: 'no-guarantee',
          title: 'The content is informational, not a guarantee of results',
          body: (
            <>
              <p>
                The articles, guides, technical explanations and service
                descriptions published here describe SEO and engineering
                practice. They are general information, not tailored advice for
                your site, and they are not legal, tax or financial advice.
              </p>
              <p>
                <strong>
                  Nothing on this site is a guarantee of rankings, traffic,
                  conversions or revenue.
                </strong>{' '}
                Search visibility depends on factors nobody in this profession
                controls: the ranking systems of Google and other engines and
                their updates, your competitors, your domain history, your
                content, and decisions taken by your own team. Any figure that
                appears in a commercial proposal is an estimate grounded in
                experience, never a promised outcome. Anyone who promises you a
                specific position on Google is selling you something they cannot
                deliver.
              </p>
              <p>
                Applying a technique described here to a live site is your
                decision and your responsibility. Test changes before deploying
                them, and keep a way back.
              </p>
              <p>
                The free CFDI XML reader checks file structure and arithmetic
                consistency in your browser. It is not a SAT validation, not a
                tax opinion, and not a filing. Do not treat its export as a
                substitute for your accountant or for the SAT portal.
              </p>
            </>
          ),
        },
        {
          id: 'no-engagement',
          title: 'Reading the site does not create a professional relationship',
          body: (
            <>
              <p>
                Using the contact form, writing to me or exchanging a few emails
                does not by itself create a consulting engagement or any
                obligation to provide services.
              </p>
              <p>
                Work exists only when there is a written proposal accepted by
                both parties. That document defines scope, deliverables,
                timeline, price, confidentiality and ownership of what is
                produced, and it prevails over anything stated on this site,
                including these terms, for everything related to that
                engagement.
              </p>
            </>
          ),
        },
        {
          id: 'contact-form',
          title: 'How the contact form works, and what it does not promise',
          body: (
            <>
              <p>
                The form on the contact page does send your message. It travels
                to this site and from there to two independent destinations: my
                inbox, delivered by an external sending provider, and a copy to
                the system where I track work enquiries. Both act on my
                instruction. What is collected, how long it is kept, who else
                takes part and how to exercise your rights is in the{' '}
                {privacyLink}.
              </p>
              <p>
                The acknowledgement appears on the same screen. If the message
                got through, the form says so; if reception is not connected or
                something fails, it says that too and gives you the direct email
                address, which does not depend on the same chain.
              </p>
              <p>
                What I do not promise is the delivery of an email: it can be
                delayed or land in your spam folder, and that is not in my
                hands. If you get no reply within a reasonable time, write to me
                directly at {emailLink}.
              </p>
              <p>
                The five fields exist to give structure: so the first message
                already carries the URL, what changed and since when.
              </p>
            </>
          ),
        },
        {
          id: 'acceptable-use',
          title: 'Acceptable use',
          body: (
            <>
              <p>
                You are welcome to read, quote, link to and share what is
                published here. What is not acceptable:
              </p>
              <ul>
                <li>
                  Automated mass extraction or request volumes that degrade
                  service for other visitors.
                </li>
                <li>
                  Attempting to bypass the validation of the contact form or any
                  technical limit of the site.
                </li>
                <li>
                  Using the form or my address to send spam, malware, misleading
                  or unlawful content, or to impersonate another person.
                </li>
                <li>
                  Republishing the content wholesale as your own, or reselling
                  it.
                </li>
              </ul>
              <p>
                Access from a client or address that abuses the infrastructure
                may be blocked.
              </p>
            </>
          ),
        },
        {
          id: 'client-ip',
          title: 'Who owns the delivered work',
          body: (
            <>
              <p>
                When a project is paid in full, the intellectual property in
                the work delivered for that project — source code, design, and
                documents produced for the client — is assigned to the client.
                Until that payment, it stays with the consultancy.
              </p>
              <p>
                Components that already existed before the project, and
                third-party libraries, stay with their owners. The client
                receives a licence to use those pre-existing components as
                part of the delivered system. The proposal or contract names
                them. The site itself, this text, and the consultancy’s own
                tools are not part of that assignment.
              </p>
            </>
          ),
        },
        {
          id: 'continuity',
          title: 'Operational continuity',
          body: (
            <p>
              Carlos personally leads every project. Engineering, growth, and
              operations each have a director, so delivery does not depend on
              a single calendar. Repositories, accesses, and the written scope
              of a paid project are handed over with the delivery, on the
              terms of the proposal.
            </p>
          ),
        },
        {
          id: 'ip',
          title: 'Intellectual property',
          body: (
            <>
              <p>
                The text, structure, information architecture, visual design and
                source code of this site belong to Carlos Anaya Ruiz, except
                where a third party is credited.
              </p>
              <p>
                Third-party names and marks mentioned here — Google, Next.js,
                Vercel, Power BI and others — belong to their respective
                owners and are used descriptively, to say what the work
                involves. Their appearance implies no endorsement, sponsorship
                or partnership.
              </p>
              <p>
                You may quote short excerpts with attribution and a link to the
                original URL. Reproducing, translating or republishing complete
                pages requires written permission, which is usually granted if
                you ask — write to {emailLink}. Code snippets shown in the
                content are illustrative examples: you may use them in your own
                projects at your own risk and without any warranty.
              </p>
            </>
          ),
        },
        {
          id: 'links',
          title: 'External links',
          body: (
            <p>
              This site links to third-party documentation, tools and profiles
              for reference. I do not control their content, availability,
              pricing or privacy practices, and a link is not an endorsement.
              Once you follow one, the terms and privacy policy of that
              destination apply, not these.
            </p>
          ),
        },
        {
          id: 'availability',
          title: 'Availability and changes to the site',
          body: (
            <>
              <p>
                The site is maintained with care but offered as is, with no
                uptime commitment: hosting, connectivity or a deploy can
                interrupt it.
              </p>
              <p>
                Content may be corrected, expanded, moved or removed at any time
                — technical writing that is not revised becomes wrong. When a
                URL changes, a permanent redirect is put in place where
                reasonable, so links you have shared keep working.
              </p>
            </>
          ),
        },
        {
          id: 'liability',
          title: 'Limitation of liability',
          body: (
            <>
              <p>
                To the maximum extent permitted by applicable law, I am not
                liable for indirect, incidental or consequential damages — lost
                traffic, lost revenue, lost data or business interruption —
                arising from the use of this site or from applying its content
                without professional analysis of your specific case.
              </p>
              <p>
                This does not limit liability that cannot be limited under
                Mexican law, including wilful misconduct or gross negligence.
                Liability arising from a contracted service is governed by the
                corresponding proposal or contract, not by this document.
              </p>
            </>
          ),
        },
        {
          id: 'personal-data',
          title: 'Personal data',
          body: (
            <>
              <p>
                Carlos Anaya Ruiz, located in Mexico City, Mexico, is responsible
                for your personal data. The contact form sends your message to
                my inbox and to my case-management system. What data is
                processed, including professional contact data obtained from
                third-party sources for commercial prospecting, how long it is
                kept, and how to exercise your ARCO rights or withdraw your
                consent is described in the {privacyLink}, which forms part of
                these terms.
              </p>
              <p>
                The site uses Google Analytics 4 and Google Tag Manager to measure
                visits, and transfers browsing data to Meta Platforms and TikTok
                through the Meta Pixel and the TikTok Pixel for measurement and
                advertising. Vercel Analytics and Vercel Speed Insights measure
                visits and performance in aggregate. Advertising transfers to Meta and TikTok activate only with your
                express acceptance, by clicking «Accept» in the cookie notice.
                Analytics runs with implied consent when you continue browsing
                after the cookie notice is displayed, or when you accept.
                «Disable tracking» permanently disables analytics and advertising
                tracking until you explicitly enable it again. You can accept or
                disable tracking in the cookie notice or under «Cookie
                preferences» in the footer, block cookies in your browser, or
                write to carlos@carlosanayaweb.com to object.
              </p>
            </>
          ),
        },
        {
          id: 'governing-law',
          title: 'Governing law and jurisdiction',
          body: (
            <p>
              These terms are governed by the federal laws of the United
              Mexican States. Any dispute will be resolved before the competent
              courts of Mexico.
            </p>
          ),
        },
      ]
    : [
        {
          id: 'alcance',
          title: 'Alcance y aceptación',
          body: (
            <>
              <p>
                Estos términos rigen el uso de <code>{DOMAIN}</code>, sitio
                operado por <strong>Carlos Anaya Ruiz</strong>, consultoría
                que trabaja en México como Persona Física con Actividad
                Empresarial. Carlos dirige personalmente cada proyecto, con
                el respaldo de los directores de ingeniería, crecimiento y
                operación. Navegar el sitio, leer su contenido o usar
                su formulario de contacto implica aceptarlos; si algo aquí no te
                parece, lo razonable es no usar el sitio.
              </p>
              <p>
                Puedo actualizar estos términos. La fecha de última
                actualización que aparece arriba identifica la versión vigente,
                y seguir usando el sitio después de un cambio implica aceptar la
                versión publicada.
              </p>
            </>
          ),
        },
        {
          id: 'sin-garantia',
          title: 'El contenido es informativo, no una garantía de resultados',
          body: (
            <>
              <p>
                Los artículos, guías, explicaciones técnicas y descripciones de
                servicio publicados aquí describen práctica de SEO e ingeniería.
                Son información general, no una recomendación hecha a la medida
                de tu sitio, y no constituyen asesoría legal, fiscal ni
                financiera.
              </p>
              <p>
                <strong>
                  Nada en este sitio es una garantía de posiciones, tráfico,
                  conversiones o ingresos.
                </strong>{' '}
                La visibilidad en buscadores depende de factores que nadie en
                esta profesión controla: los sistemas de ranking de Google y de
                otros buscadores y sus actualizaciones, tu competencia, el
                historial de tu dominio, tu contenido y las decisiones de tu
                propio equipo. Cualquier cifra que aparezca en una propuesta
                comercial es una estimación basada en experiencia, nunca un
                compromiso de resultado. Quien te prometa una posición concreta
                en Google te está vendiendo algo que no puede entregar.
              </p>
              <p>
                Aplicar una técnica descrita aquí en un sitio en producción es
                tu decisión y tu responsabilidad. Prueba los cambios antes de
                desplegarlos y deja siempre un camino de regreso.
              </p>
              <p>
                El lector gratuito de XML CFDI revisa estructura y consistencia
                aritmética en tu navegador. No es una validación ante el SAT,
                no es una opinión fiscal y no es una declaración. Su exportación
                no sustituye a tu contador ni al portal del SAT.
              </p>
            </>
          ),
        },
        {
          id: 'sin-relacion',
          title: 'Consultar el sitio no crea una relación profesional',
          body: (
            <>
              <p>
                Usar el formulario de contacto, escribirme o intercambiar unos
                correos no crea por sí mismo una relación de consultoría ni
                obligación alguna de prestar servicios.
              </p>
              <p>
                El trabajo existe únicamente cuando hay una propuesta escrita
                aceptada por ambas partes. Ese documento define alcance,
                entregables, tiempos, precio, confidencialidad y titularidad de
                lo que se produce, y prevalece sobre cualquier cosa dicha en
                este sitio —incluidos estos términos— en todo lo relativo a ese
                proyecto.
              </p>
            </>
          ),
        },
        {
          id: 'formulario',
          title: 'Cómo funciona el formulario y qué no promete',
          body: (
            <>
              <p>
                El formulario de la página de contacto sí envía tu mensaje.
                Viaja a este sitio y de ahí sale a dos destinos independientes:
                mi correo, que entrega un proveedor de envío externo, y una
                copia al sistema donde llevo los mensajes de trabajo. Los dos
                actúan por instrucción mía. Qué se recoge, cuánto se conserva,
                quién más participa y cómo ejercer tus derechos está en el{' '}
                {privacyLink}.
              </p>
              <p>
                El acuse aparece en la misma pantalla. Si el mensaje quedó, el
                formulario lo dice; si la recepción no está conectada o algo
                falla, también lo dice y te deja el correo directo, que no depende
                de la misma cadena.
              </p>
              <p>
                Lo que no prometo es la entrega de un correo: puede tardar o
                caer en tu carpeta de no deseado, y eso no está en mis manos. Si
                no tienes respuesta en un plazo razonable, escríbeme directo a{' '}
                {emailLink}.
              </p>
              <p>
                Los cinco campos existen para dar estructura: para que el primer
                mensaje ya traiga la URL, qué cambió y desde cuándo.
              </p>
            </>
          ),
        },
        {
          id: 'uso-aceptable',
          title: 'Uso aceptable',
          body: (
            <>
              <p>
                Puedes leer, citar, enlazar y compartir lo que se publica aquí.
                Lo que no es aceptable:
              </p>
              <ul>
                <li>
                  Extracción masiva automatizada o volúmenes de solicitudes que
                  degraden el servicio para otras personas.
                </li>
                <li>
                  Intentar evadir la validación del formulario de contacto o
                  cualquier límite técnico del sitio.
                </li>
                <li>
                  Usar el formulario o mi correo para enviar spam, malware,
                  contenido engañoso o ilícito, o para suplantar a otra persona.
                </li>
                <li>
                  Republicar el contenido íntegro como propio o revenderlo.
                </li>
              </ul>
              <p>
                El acceso desde un cliente o una dirección que abuse de la
                infraestructura puede ser bloqueado.
              </p>
            </>
          ),
        },
        {
          id: 'propiedad-cliente',
          title: 'De quién es el trabajo entregado',
          body: (
            <>
              <p>
                Al liquidar el proyecto, la propiedad intelectual de lo
                entregado para ese proyecto —código, diseño y documentos
                producidos para el cliente— queda a nombre del cliente. Hasta
                ese pago, queda en la consultoría.
              </p>
              <p>
                Los componentes que ya existían antes del proyecto, y las
                librerías de terceros, siguen siendo de sus titulares. El
                cliente recibe una licencia para usar esos componentes previos
                como parte del sistema entregado. La propuesta o el contrato
                los nombra. Este sitio, este texto y las herramientas propias
                de la consultoría no entran en esa cesión.
              </p>
            </>
          ),
        },
        {
          id: 'continuidad',
          title: 'Continuidad operativa',
          body: (
            <p>
              Carlos dirige personalmente cada proyecto. Ingeniería,
              crecimiento y operación tienen cada uno un director, así que la
              entrega no depende de una sola agenda. Los repositorios, los
              accesos y el alcance escrito de un proyecto pagado se entregan
              con el sistema, en los términos de la propuesta.
            </p>
          ),
        },
        {
          id: 'propiedad-intelectual',
          title: 'Propiedad intelectual',
          body: (
            <>
              <p>
                Los textos, la estructura, la arquitectura de información, el
                diseño visual y el código fuente de este sitio pertenecen a
                Carlos Anaya Ruiz, salvo donde se acredite a un tercero.
              </p>
              <p>
                Los nombres y marcas de terceros mencionados aquí —Google,
                Next.js, Vercel, Power BI y otros— pertenecen a sus
                respectivos titulares y se usan de forma descriptiva, para
                explicar en qué consiste el trabajo. Su aparición no implica
                aval, patrocinio ni asociación.
              </p>
              <p>
                Puedes citar fragmentos breves con atribución y un enlace a la
                URL original. Reproducir, traducir o republicar páginas
                completas requiere permiso escrito, que normalmente doy si lo
                pides: escríbeme a {emailLink}. Los fragmentos de código que
                aparecen en el contenido son ejemplos ilustrativos: puedes
                usarlos en tus proyectos bajo tu propio riesgo y sin garantía
                alguna.
              </p>
            </>
          ),
        },
        {
          id: 'enlaces',
          title: 'Enlaces externos',
          body: (
            <p>
              Este sitio enlaza a documentación, herramientas y perfiles de
              terceros como referencia. No controlo su contenido,
              disponibilidad, precio ni prácticas de privacidad, y un enlace no
              es un aval. Al seguirlo aplican los términos y el aviso de
              privacidad de ese destino, no estos.
            </p>
          ),
        },
        {
          id: 'disponibilidad',
          title: 'Disponibilidad y cambios del sitio',
          body: (
            <>
              <p>
                El sitio se mantiene con cuidado, pero se ofrece tal como está,
                sin compromiso de disponibilidad: el hosting, la conectividad o
                un despliegue pueden interrumpirlo.
              </p>
              <p>
                El contenido puede corregirse, ampliarse, moverse o retirarse en
                cualquier momento: la escritura técnica que no se revisa termina
                estando equivocada. Cuando una URL cambia, se deja una
                redirección permanente siempre que sea razonable, para que los
                enlaces que ya compartiste sigan funcionando.
              </p>
            </>
          ),
        },
        {
          id: 'responsabilidad',
          title: 'Limitación de responsabilidad',
          body: (
            <>
              <p>
                En la máxima medida permitida por la ley aplicable, no soy
                responsable de daños indirectos, incidentales o consecuenciales
                —pérdida de tráfico, de ingresos, de datos o interrupción del
                negocio— derivados del uso de este sitio o de aplicar su
                contenido sin un análisis profesional de tu caso concreto.
              </p>
              <p>
                Esto no limita la responsabilidad que no puede limitarse
                conforme a la legislación mexicana, incluidos el dolo y la culpa
                grave. La responsabilidad derivada de un servicio contratado se
                rige por la propuesta o el contrato correspondiente, no por este
                documento.
              </p>
            </>
          ),
        },
        {
          id: 'datos-personales',
          title: 'Datos personales',
          body: (
            <>
              <p>
                Carlos Anaya Ruiz, con domicilio en Ciudad de México, México, es
                responsable de tus datos personales. El formulario de contacto
                envía tu mensaje a mi correo y a mi sistema de gestión. Los datos
                que se tratan, incluidos los datos de contacto profesionales
                obtenidos de fuentes de terceros para prospección comercial, el
                tiempo de conservación y la forma de ejercer tus derechos ARCO o
                revocar tu consentimiento se describen en el {privacyLink}, que
                forma parte de estos términos.
              </p>
              <p>
                El sitio usa Google Analytics 4 y Google Tag Manager para medir
                visitas, y transfiere datos de navegación a Meta Platforms y a
                TikTok mediante el Píxel de Meta y el Píxel de TikTok para
                medición y publicidad. Vercel Analytics y Vercel Speed Insights
                miden visitas y rendimiento de forma agregada. Las transferencias publicitarias a Meta y TikTok solo se activan con tu
                aceptación expresa, al pulsar «Aceptar» en el aviso de cookies.
                La analítica funciona con consentimiento tácito cuando continúas
                navegando después de mostrarse el aviso de cookies, o cuando aceptas.
                «Desactivar rastreo» desactiva de forma permanente la analítica y
                el rastreo publicitario hasta que vuelvas a activarlo expresamente.
                Puedes aceptarlo o desactivarlo en el aviso de cookies o en
                «Preferencias de cookies» del pie de página, bloquear las cookies
                en tu navegador, o escribir a carlos@carlosanayaweb.com para
                oponerte.
              </p>
            </>
          ),
        },
        {
          id: 'ley-aplicable',
          title: 'Ley aplicable y jurisdicción',
          body: (
            <p>
              Estos términos se rigen por la legislación federal de los Estados
              Unidos Mexicanos. Cualquier controversia se resolverá ante los
              tribunales competentes de México.
            </p>
          ),
        },
      ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateLegalPageGraph(locale, 'terms', {
              // Idéntico al h1 y al lead renderizados, y a la miga de pan
              // visible de abajo.
              name: t('termsTitle'),
              description: t('termsLead'),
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
                  {t('termsTitle')}
                </h1>

                <p className="mt-10 max-w-[46ch] font-human text-lead text-ink-muted">
                  {t('termsLead')}
                </p>

                <p className="stamp mt-8">
                  {t('lastUpdated')} ·{' '}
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
              Las tres cláusulas que más cambian lo que alguien espera. Antes
              eran tres tarjetas de cristal inclinables con un icono en un
              cuadro redondeado; ahora son tres filas de registro, que es lo
              que siempre fueron: una lista de tres afirmaciones. */}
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
                ? 'Need something clarified before we work together?'
                : '¿Necesitas aclarar algo antes de trabajar juntos?'}
            </h2>
            <p className="mt-6 max-w-[52ch] text-ink-muted">
              {en
                ? 'Scope, deadlines and price live in a written proposal, not on this page. Tell me what you need and I will put it in writing.'
                : 'El alcance, los tiempos y el precio van en una propuesta escrita, no en esta página. Cuéntame qué necesitas y lo pongo por escrito.'}
            </p>
            <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              <a className="link-stylus" href={mailto}>
                {NAP.email} →
              </a>
              <Link className="link-stylus" href="/privacidad">
                {t('privacyTitle')} →
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
