import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Greeting } from '@/components/instrument/greeting'
import { Morph } from '@/components/instrument/morph'
import { Dial } from '@/components/instrument/dial'
import { Rail } from '@/components/instrument/rail'
import { Marks } from '@/components/instrument/marks'
import { Ribbon } from '@/components/instrument/ribbon'
import { BlogStrip } from '@/components/sections/blog-strip'
import { DocStrip } from '@/components/instrument/doc-strip'
import { getServices, servicePath } from '@/data/services'
import { getSkillCategories } from '@/data/skills'
import { getExperiences, type Experience } from '@/data/experience'
import { getSiteFaq } from '@/data/faq'
import { getEducation } from '@/data/education'
import { SEO_IMAGES, SOCIAL_LINKS } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateHomeGraph } from '@/lib/schema'
import { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'

  return generatePageMetadata({
    locale: locale as Locale,
    route: 'home',
    absoluteTitle: true,
    title: en
      ? 'Carlos Anaya Ruiz — Custom software for businesses in Mexico'
      : 'Carlos Anaya Ruiz — Desarrollo de software a la medida para pymes',
    description: en
      ? 'Freelance developer in Mexico City. Custom software, client portals, and automation for small and mid-size businesses. The first version is free, with no commitment.'
      : 'Desarrollador freelance en CDMX. Software a la medida, portales de clientes y automatización para pymes. La primera versión, sin costo ni compromiso.',
  })
}

/* ════════════════════════════════════════════════════════════════
   EL REGISTRO — utilidades de eje

   La trayectoria no es una rejilla de tarjetas: es un registro con eje
   real. Cada banda tiene el DESPLAZAMIENTO y la LONGITUD que le tocan por
   sus fechas verdaderas, así que los huecos entre trabajos aparecen solos.
   Un hueco no se rellena ni se disimula: es un dato, y en un instrumento
   los datos se muestran.
   ════════════════════════════════════════════════════════════════ */

/** `YearMonth` («2023-11») a meses absolutos, para poder restar. */
function toMonths(ym: string): number {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

function monthsBetween(from: string, to: string): number {
  return Math.max(1, toMonths(to) - toMonths(from))
}

/** El mes en curso, para cerrar los periodos que siguen abiertos. */
function currentYearMonth(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

interface Track {
  experience: Experience
  /** % desde el origen del eje */
  left: number
  /** % del ancho total del eje */
  width: number
  months: number
}

function buildTracks(experiences: Experience[]) {
  const today = currentYearMonth()
  const closed = experiences.map((e) => ({
    experience: e,
    start: e.startDate,
    end: e.endDate ?? today,
  }))

  const min = Math.min(...closed.map((c) => toMonths(c.start)))
  const max = Math.max(...closed.map((c) => toMonths(c.end)))
  const span = Math.max(1, max - min)

  const tracks: Track[] = closed
    .map((c) => ({
      experience: c.experience,
      left: ((toMonths(c.start) - min) / span) * 100,
      width: ((toMonths(c.end) - toMonths(c.start)) / span) * 100,
      months: monthsBetween(c.start, c.end),
    }))
    .sort((a, b) => a.left - b.left)

  const firstYear = Math.floor(min / 12)
  const lastYear = Math.floor(max / 12)
  const years = Array.from(
    { length: lastYear - firstYear + 1 },
    (_, i) => firstYear + i
  ).map((year) => ({
    year,
    left: ((year * 12 - min) / span) * 100,
  }))

  return { tracks, years, span }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('hero')
  const ts = await getTranslations('services')
  const tr = await getTranslations('trayectoria')
  const tc = await getTranslations('homeCta')
  /* Ya no se abre `about`: los dos párrafos que la portada tomaba de ahí
     eran /sobre-mi entero repetido, una de ellas la URL de mayor
     autoridad del dominio. Ahora «el operador» tiene su propia voz en
     `hero.operatorLead` y `hero.operatorNote`. */

  const lc = locale as Locale
  const en = lc === 'en'
  const services = getServices(lc)
  const experiences = getExperiences(lc)
  const faq = getSiteFaq(lc)
  /* La placa de datos del operador NO inventa nada: cada renglón sale de un
     archivo de datos o de NAP. Si un dato no está en el repo, no aparece. */
  const education = getEducation(lc)
  /* El índice se reparte en dos columnas. El corte se calcula aquí y no en el
     JSX porque el ORDEN DEL DOM tiene que quedar 1-2-3-4-5-6: un lector de
     pantalla recorre la primera columna entera y después la segunda, así que
     partir la lista es correcto; repartir alternando no lo sería. */
  const faqCut = Math.ceil(faq.length / 2)
  const faqColumns = [faq.slice(0, faqCut), faq.slice(faqCut)]
  const { tracks, years } = buildTracks(experiences)

  /**
   * El stack, aplanado a una sola tira. No va agrupado por categoría ni
   * puesto en una rejilla de badges: es una cinta que corre, así que el
   * orden importa menos que el movimiento. Los 56 nombres completos viven
   * en /sobre-mi, que es donde alguien los va a leer de verdad.
   */
  const stack = getSkillCategories(lc).flatMap((c) => c.skills)

  /** a–e: canales paralelos de un registrador multipluma, no pasos 01/02/03. */
  const channelId = (i: number) => String.fromCharCode(97 + i)

  return (
    <>
      {/* El `faq` NO es opcional aquí, y por eso va explícito.
          `generateHomeGraph(locale, faqs = [], dates?)` emite el nodo FAQPage
          solo si `faqs.length > 0`. La llamada iba con un único argumento, así
          que la portada pintaba sus seis preguntas en `<details>` y NO emitía
          FAQPage — mientras las cuatro páginas de servicio y /contacto sí lo
          emitían. Era la URL de mayor autoridad del dominio (prioridad 1.0) la
          única sin el marcado que da el rich result, y encima `data/faq.ts`
          documenta que estas respuestas «se emiten como FAQPage». */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateHomeGraph(lc, faq)),
        }}
      />

      <div
        className="grid"
        style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}
      >
        <Rail />

        <div className="min-w-0">
          {/* ═══ HÉROE ═══════════════════════════════════════════
              El saludo es la primera línea del h1 y se pinta desde el
              servidor, así que el LCP es el titular y no espera a que
              termine ninguna secuencia de entrada. */}
          {/* ── LA COMPOSICIÓN, Y POR QUÉ ES ASÍ ──
              El titular manda a todo lo ancho —es el masthead, su escala ES
              el argumento— y debajo se abre el par de columnas. Constreñirlo
              a la mitad para dejarle sitio al retrato lo partía en cinco
              líneas y le quitaba lo único que tiene.

              Así que el retrato va en la banda de abajo, a la derecha, y
              sangra hasta el canto de la pantalla. Es un recorte con canal
              alfa, así que no hay caja: se compone sobre el hollín y la
              retícula del tambor se ve por detrás de él. Por abajo se
              disuelve con una máscara — no lo corta ningún borde.

              `overflow-hidden` es obligatorio: el sangrado sale de un margen
              negativo y sin recorte se escaparía al documento. Lo verifica
              `check:overflow`. */}
          <section className="relative flex flex-col overflow-hidden px-(--gutter) pt-16 pb-16 sm:px-10 lg:pb-28">
            {/* `relative z-[1]`: en un teléfono el retrato sale del flujo y
                se compone detrás de la esquina derecha del titular. Sin esto
                la figura absoluta, que va después en el DOM, se pintaría
                encima de las letras. */}
            <h1 className="relative z-[1] max-w-[20ch] text-hero text-ink">
              <Greeting locale={lc} />{' '}
              {/* El espacio entre los dos `span` de bloque es deliberado: sin
                  él `textContent` concatena «sitiotarda». `innerText` lo
                  resuelve solo, pero no todo lo que lee un documento pasa
                  por el motor de layout. */}
              <span className="block">
                {en
                  ? 'I build the first version'
                  : 'Te construyo la primera versión'}
              </span>{' '}
              {/* El cierre MUTA: cinco frases que cierran la misma oración y
                  cada una dice algo que este trabajo mide de verdad. Viven en
                  una sola celda de grid, así que el titular no refluye —cero
                  CLS— y solo la canónica es texto indexable. Ver
                  components/instrument/morph.tsx. */}
              <span className="block">
                <Morph locale={lc} />
              </span>
            </h1>

            {/* La columna del retrato crece en TRES saltos y no en uno: a
                1024 exactos, un retrato de 36rem dejaría la columna de texto
                en 240 px y la pista de la lectura se comprimiría a nada.
                24rem hasta 1280, 36 hasta 1536, 40 de ahí en adelante.

                Bajado un escalón a petición del dueño («poquito nada más»):
                26→23rem, 38→34, 44→39. `sizes` baja con ellos o el navegador
                seguiría descargando la variante del ancho viejo. */}
            <div className="mt-12 grid gap-x-12 gap-y-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,39rem)]">
              {/* `.hero-in` escalona la entrada AL CARGAR y no al scroll: lo
                  que está en la primera pantalla ya pasó su rango de
                  `view()` antes de que nadie toque la rueda. El `<h1>` queda
                  fuera a propósito — es el candidato a LCP. */}
              <div className="hero-in flex flex-col">
                <p className="max-w-[46ch] font-human text-lead text-ink-muted">
                  {t('lead')}
                </p>

                {/* El primario es latón y el otro solo su canto: con dos
                    trazos iguales el ojo no sabía cuál de los dos era el
                    paso siguiente. */}
                <p className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <a className="btn-primary" href={SOCIAL_LINKS.calendar}>
                    {en ? 'book a call' : 'agendar una llamada'}
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <Link className="btn-secondary" href="/servicios">
                    {en ? 'see the work' : 'ver el trabajo'}
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </p>

                {/* La medición de esta visita. Es el signature del sitio y
                    vive solo aquí: en cada página sería decoración.

                    El alto va RESERVADO: `<Marks>` no pinta nada hasta que
                    el primer observer responde y sus tres filas llegan una a
                    una, así que la nota de abajo bajaba 190–220 px después
                    del primer pintado. Medido con Lighthouse móvil y red
                    real: CLS 0.0178, todo de `.stamp`. La reserva sale de
                    medir `.readout` ya completa: 223 px a 320, 205 a 390,
                    189 a 1280. */}
                <div className="mt-11 min-h-[14rem] min-[22.5rem]:min-h-[13rem] sm:min-h-[12rem]">
                  <Marks
                    label={
                      en ? 'reading · this visit' : 'lectura · esta visita'
                    }
                    live={en ? 'live' : 'en vivo'}
                    note={
                      en
                        ? "the rule is Google's threshold. what is left of it is headroom."
                        : 'la regla es el umbral de Google. lo que sobra es margen.'
                    }
                  />
                </div>

                <p className="stamp mt-auto pt-9">{t('locationNote')}</p>
              </div>

              {/* EL RETRATO. `priority` no es opcional: a este tamaño puede
                  ganarle el LCP al titular, y un candidato a LCP que no está
                  precargado es exactamente la regresión que este sitio vende
                  arreglar. Con la precarga entra como AVIF de ~40 KB.

                  El sangrado negativo lo lleva hasta el canto derecho de la
                  pantalla; abajo cancela el `pb-16` de la sección para que
                  toque el borde y se disuelva ahí. */}
              {/* ── POR QUÉ SUBE, Y CUÁNTO ──
                  Con `align-self: stretch` la caja de MARGEN se ajusta a la
                  fila, así que un margen negativo hace la caja de borde más
                  alta SIN cambiar el alto de la fila: por abajo 112 px, por
                  arriba 96 (160 desde 1536, donde ya hay holgura). El retrato
                  crece y sube sin abrir un hueco en la columna de texto.

                  Medido antes de decidirlo: la celda del morph llega a x=1093
                  a 1440 y el retrato arranca en x=792, así que el titular
                  CRUZA la franja que el retrato gana por arriba. Por eso la
                  máscara de `.figure-hero` difumina su canto superior — el
                  texto pasa por encima de píxeles ya desvanecidos y no por
                  encima de su pelo. Solo a partir de 1920 hay holgura real. */}
              <figure className="figure-hero m-0 -mr-(--gutter) sm:-mr-10 lg:-mb-28 lg:-mt-24 2xl:-mt-40">
                <Image
                  src={SEO_IMAGES.portrait}
                  alt={SEO_IMAGES.avatarAlt[lc]}
                  width={SEO_IMAGES.portraitWidth}
                  height={SEO_IMAGES.portraitHeight}
                  /* Por debajo de 40rem la figura es el recorte de cabeza y
                     hombros: 10.5rem de ancho con la imagen al 167%, o sea
                     ~18rem pintados. Con `100vw` ahí un teléfono pedía la
                     variante de 828 o 1080 para mostrar 280 px. */
                  sizes="(min-width: 1536px) 39rem, (min-width: 1280px) 34rem, (min-width: 1024px) 23rem, (min-width: 40.0625rem) 100vw, 18rem"
                  priority
                  /* En Next 16 `priority` solo emite la precarga: el `<img>`
                     sale sin `fetchpriority`. En escritorio el retrato ES el
                     elemento LCP, así que se pide explícito. */
                  fetchPriority="high"
                />
                {/* La aguja escribiéndolo: una línea de papel que baja una
                    sola vez al cargar. El gesto del sitio, sobre la foto. */}
                <span className="figure-scan" aria-hidden="true" />
              </figure>
            </div>
          </section>

          {/* ═══ EL REGISTRO ═════════════════════════════════════
              Cambio de escala: aquí el eje ya no mide segundos, mide
              años. El cambio se anuncia; no se disimula. */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <p className="stamp">{en ? 'how it works' : 'cómo funciona'}</p>
            <h2 className="mt-5 max-w-[18ch] text-d1 text-ink">
              {en
                ? 'The first version has no cost and no commitment.'
                : 'La primera versión no tiene costo ni compromiso.'}
            </h2>
            <ol className="mt-12 max-w-[54rem]">
              <li className="band">
                <p className="stamp">{en ? 'the call' : 'la llamada'}</p>
                <p className="mt-2 max-w-[52ch] text-ink-muted">
                  {en
                    ? 'You tell me the process, the portal, or the tool. We write down what the first version includes. No commitment.'
                    : 'Me cuentas el proceso, el portal o la herramienta. Dejamos por escrito qué entra en la primera versión. Sin compromiso.'}
                </p>
              </li>
              <li className="band">
                <p className="stamp">
                  {en ? 'the first version' : 'la primera versión'}
                </p>
                <p className="mt-2 max-w-[52ch] text-ink-muted">
                  {en
                    ? 'I build it. There is no cost. Python, Next.js, or whatever the job actually needs.'
                    : 'La construyo yo. No tiene costo. Python, Next.js, o lo que el trabajo pida de verdad.'}
                </p>
              </li>
              <li className="band">
                <p className="stamp">
                  {en ? 'if it is useful' : 'si te sirve'}
                </p>
                <p className="mt-2 max-w-[52ch] text-ink-muted">
                  {en
                    ? 'We continue on a closed scope, with a fixed price in writing. If we do not, there is no cost and no commitment.'
                    : 'Seguimos con alcance cerrado y precio fijo, por escrito. Si no seguimos, no hay costo y no hay compromiso.'}
                </p>
              </li>
            </ol>
            <p className="mt-10">
              <a className="btn-primary" href={SOCIAL_LINKS.calendar}>
                {en ? 'book a call' : 'agendar una llamada'}
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </p>
          </section>

          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <p className="stamp">
              {en
                ? 'scale change · 1 s ───▸ 1 year'
                : 'cambio de escala · 1 s ───▸ 1 año'}
            </p>
            <h2 className="mt-5 max-w-[16ch] text-d1 text-ink">
              {tr('title')}
            </h2>

            <div className="relative mt-14">
              {/* Eje de años, impreso detrás del registro. */}
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                {years.map((y) => {
                  /* El último año cae en el 100% del eje, así que su etiqueta
                     anclada a la izquierda se salía 33 px del viewport a
                     360 px — lo detectó `check:overflow`. A partir del 90%
                     la etiqueta se voltea y se dibuja hacia dentro. */
                  const flip = y.left > 90
                  return (
                    <span
                      key={y.year}
                      className="absolute top-0 bottom-0 border-l border-hairline"
                      style={{ left: `${y.left}%` }}
                    >
                      <span
                        className={`stamp axis-year ${flip ? 'right-1.5' : 'left-1.5'}`}
                      >
                        {y.year}
                      </span>
                    </span>
                  )
                })}
              </div>

              <ol className="reveal-stagger relative space-y-1">
                {tracks.map((track) => (
                  <li key={track.experience.id} className="band">
                    {/* Nombre y puesto van juntos y a la izquierda: con
                        `justify-between` sobre un contenedor ancho la etiqueta
                        quedaba desterrada al borde y dejaba de leerse como
                        parte de la misma fila. */}
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-d3 text-ink">
                        {track.experience.company}
                      </span>
                      <span className="stamp">
                        {track.experience.position} ·{' '}
                        <span className="tabular-nums">
                          {track.months} {en ? 'mo' : 'm'}
                        </span>
                      </span>
                    </div>
                    {/* La barra lleva el desplazamiento y el largo REALES. */}
                    <span
                      className="mt-3 block"
                      style={{
                        marginLeft: `${track.left}%`,
                        width: `${track.width}%`,
                      }}
                    >
                      <span className="band-fill" />
                    </span>
                  </li>
                ))}
              </ol>

              <p className="gap mt-6 pt-3 font-mono text-[length:var(--text-grad)] tracking-[0.09em]">
                {en
                  ? 'gaps between bands are real and are not filled in.'
                  : 'los huecos entre bandas son reales y no se rellenan.'}
              </p>

              {/* LOS DOCUMENTOS, CORRIENDO.
                  Aquí iba una figura con capturas del panel de Search Console
                  de la propiedad del despacho, y el dueño la cortó con razón:
                  son datos de su empleador y llevaban el dominio a la vista.
                  Ver «La evidencia que se retiró» en CLAUDE.md.

                  Lo que va en su lugar son los ocho documentos que SÍ son
                  suyos y llevan su nombre impreso. Es la misma clase de
                  prueba —un tercero firmando— sin datos de nadie más, y en el
                  vocabulario del sitio: una tira de papel que sale del tambor.

                  El enlace no es decorativo: la portada tiene prioridad 1.0 y
                  hasta ahora no mandaba nada a /certificaciones. */}
              <p className="stamp mt-16">
                {en
                  ? 'the documents, as issued'
                  : 'los documentos, tal como se emitieron'}
              </p>
              <div className="reveal -mx-(--gutter) mt-6 sm:-mx-10">
                <DocStrip
                  label={
                    en
                      ? 'Certificates and awards, as issued'
                      : 'Certificados y reconocimientos, tal como se emitieron'
                  }
                />
              </div>
              <p className="mt-6">
                <Link href="/certificaciones" className="link-stylus">
                  {en
                    ? 'every credential, with its issuer and folio →'
                    : 'cada credencial, con su emisor y su folio →'}
                </Link>
              </p>
            </div>
          </section>

          {/* ═══ LA CINTA DEL STACK ══════════════════════════════
              Dos carriles en direcciones opuestas. El cruce es lo que da la
              sensación de profundidad —dos planos moviéndose distinto— sin
              una sola sombra y sin una sola caja. */}
          <section
            className="overflow-hidden border-t border-hairline pb-12 pt-7"
            aria-labelledby="stack-heading"
          >
            <h2 id="stack-heading" className="sr-only">
              {en ? 'Stack and tools' : 'Stack y herramientas'}
            </h2>
            <Ribbon
              items={stack.slice(0, Math.ceil(stack.length / 2))}
              label={en ? 'Stack and tools' : 'Stack y herramientas'}
            />
            {/* EL STACK SE REPARTE entre los dos carriles; antes los dos
                recibían el array COMPLETO. `Ribbon` además duplica su contenido
                internamente para cerrar el bucle, así que la portada servía 664
                elementos `.ribbon-item` para 166 etiquetas distintas: cada
                nombre cuatro veces, y unas 896 palabras que son la mitad del
                texto principal de la página. Para un buscador eso es el mismo
                término repetido cuatro veces en la URL de mayor autoridad.
                Repartido, cada etiqueta sale dos veces (la copia del bucle) en
                vez de cuatro, y las dos pistas siguen corriendo a distinta
                velocidad porque `reverse` no cambia. */}
            <div className="mt-3">
              <Ribbon
                items={stack.slice(Math.ceil(stack.length / 2))}
                label={en ? 'Stack, second rail' : 'Stack, segundo carril'}
                reverse
              />
            </div>
          </section>

          {/* ═══ CANALES ═════════════════════════════════════════
              La placa despejada: el material se invierte entero. Es la
              sección que la aguja limpió. */}
          {/* `relative` + `overflow-hidden` son para la cara del tambor: se
              sangra 5rem fuera del canto derecho y sin recorte se escaparía al
              documento. Lo verifica `check:overflow`. */}
          <section className="plate relative px-(--gutter) py-20 sm:px-10">
            {/* Sin `style` inline: `.plate .stamp` ya lleva la tinta medida
                para superficie clara. Ver --ink-plate en globals.css. */}
            {/* El rótulo sale de los DATOS. Decía «a–e» con cuatro canales:
                un instrumento que rotula cinco plumas y dibuja cuatro está
                mintiendo, y es el tipo de mentira que nadie revisa. */}
            <p className="stamp">
              {en
                ? `channels a–${channelId(services.length - 1)} · parallel`
                : `canales a–${channelId(services.length - 1)} · paralelos`}
            </p>
            {/* «titleHome» y no «title»: /servicios ya usa ese encabezado
                con esta misma lista y este mismo dial, y dos URLs con el
                mismo titular compiten entre sí. Aquí se nombran los cuatro
                oficios; allá se enmarca la decisión. */}
            <h2 className="mt-5 max-w-[18ch] text-d1">{ts('titleHome')}</h2>

            {/* ── EL DIAL, EN SU PROPIA CELDA ──
                Antes iba en `position: absolute` con un sangrado negativo de
                5rem, y de ahí salían los cuatro defectos que se reportaron:
                se cortaba, quedaba descentrado, no cabía nada dentro y por
                debajo de 80rem estaba en `display: none`.

                Ahora es una celda de rejilla con `place-items: center`, así
                que el centrado lo hace el motor. A partir de 80rem va al lado
                de la lista; por debajo, DEBAJO de ella y más chico. Se ve
                siempre. */}
            <div className="mt-12 grid gap-x-14 gap-y-16 xl:grid-cols-[minmax(0,54rem)_minmax(14rem,1fr)] xl:items-center">
            <ul>
              {services.map((service, i) => (
                <li key={service.id}>
                  <Link
                    href={servicePath(service, lc) as never}
                    className="channel group"
                    /* Lo que el dial lee con `:has()` para saber qué anillo
                       encender. No es decorativo: es el único enlace entre la
                       fila y el disco, y no cuesta un byte de JavaScript. */
                    data-ch={channelId(i)}
                  >
                    <span className="channel-id">ch {channelId(i)}</span>
                    <span>
                      <span className="text-d3">{service.title}</span>
                      <span className="channel-note mt-1 block max-w-[52ch] text-sm">
                        {service.description}
                      </span>
                      {/* La pluma: al pasar el puntero, una línea se escribe
                          de izquierda a derecha bajo la fila. No hay caja que
                          se encienda ni tarjeta que se eleve — avanza el
                          trazo, que es lo que hace un registrador. */}
                      <span className="channel-pen mt-3" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

              {/* EL DIAL. La cara del tambor, en SVG en línea: 72 marcas de
                  bisel, un arco por canal con su etiqueta, retícula polar y el
                  husillo. Dos velocidades —barrido 7 s, bisel 44 s al revés— y
                  responde a la lista con `:has()`. Cero JavaScript.
                  Ver components/instrument/dial.tsx. */}
              <Dial
                channels={services.map((service, i) => ({
                  id: service.id,
                  ch: channelId(i),
                }))}
                idle={`a–${channelId(services.length - 1)}`}
              />
            </div>
          </section>

          {/* ═══ EL OPERADOR ═════════════════════════════════════ */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <p className="stamp">{en ? 'the operator' : 'el operador'}</p>

            {/* ── QUÉ CAMBIÓ Y POR QUÉ ──
                La frase es lo más fuerte que dice el sitio y estaba metida en
                una columna de 30ch a tamaño d2, con el párrafo al lado y
                media hoja en negro a la derecha. Se leía vacía porque LO
                ESTABA: tres columnas de las que dos llevaban una sola cosa.

                Ahora la frase abre la sección a todo el ancho y a escala de
                titular —es una declaración, no una nota al margen— y debajo
                van tres columnas con trabajo real: el retrato en media tinta,
                el cuerpo, y la PLACA DE DATOS.

                La placa es la etiqueta grabada de un instrumento: rótulo mono
                y valor, una regla por renglón. No es una rejilla de
                estadísticas —no hay cifra grande ni icono— y todo lo que dice
                sale de `data/` o de NAP. Si un dato no está en el repo, no
                aparece. */}
            {/* La frase anterior —«no vendo posiciones, vendo que el número
                baje»— prometía un resultado y sonaba a vendedor. Esta dice de
                dónde sale el trabajo: el sitio ya está registrando lo que le
                pasa, y lo que se contrata es a alguien que sepa leer el
                registro. Es la tesis del sitio en una línea, y es lo único de
                la página en primera persona a escala de titular. */}
            <blockquote className="m-0 mt-8 max-w-[22ch] font-human text-d1 italic text-ink">
              {en
                ? '“I build the first version. No cost, and no commitment.”'
                : '«La primera versión la construyo yo. Sin costo y sin compromiso.»'}
            </blockquote>

            <div className="reveal-stagger mt-14 grid gap-10 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,15rem)] lg:gap-14">
              <figure className="m-0">
                {/* El mismo recorte del héroe, con el duotono de media tinta:
                    la foto de 800 px con fondo de oficina se retiró, que era
                    deuda declarada. Aquí el recorte se multiplica contra el
                    papel y lo que sobrevive es él — un grabado, no un
                    retrato corporativo suave. */}
                {/* `data-fit` encuadra la plancha en 4:5 y la figura la
                    llena. Sin él, el recorte con alfa dejaba tanto papel
                    alrededor que el rectángulo se leía como una tarjeta.

                    La coordenada ya no va debajo: la dice la placa de la
                    derecha, y dos veces no es énfasis, es ruido. */}
                {/* `.figure-bw` y no `.portrait`: la plancha de papel y la
                    trama de rayas de 3 px existían para salvar una foto de
                    800 px con fondo de oficina. Llegó una de estudio en blanco
                    y negro, así que la muleta se retiró y lo que queda es la
                    regla del sistema — la foto se disuelve en el material, sin
                    rectángulo y sin rayas encima. */}
                <span className="figure-bw">
                  <span className="portrait-shutter" aria-hidden="true" />
                  <Image
                    src={SEO_IMAGES.portraitBw}
                    alt={SEO_IMAGES.portraitBwAlt[lc]}
                    width={SEO_IMAGES.portraitBwSize}
                    height={SEO_IMAGES.portraitBwSize}
                    sizes="(min-width: 1024px) 15rem, (min-width: 768px) 16rem, 60vw"
                  />
                </span>
              </figure>

              {/* Copy PROPIO. Aquí iba `hero.lead`, que es literalmente el
                  mismo párrafo que ya está en el héroe: la sección se veía
                  vacía porque no decía nada nuevo. Estos dos salen de
                  `about`, que vive en otra página. */}
              <div>
                <p className="max-w-[56ch] text-ink-muted">
                  {t('operatorLead')}
                </p>
                <p className="mt-5 max-w-[56ch] text-ink-muted">
                  {t('operatorNote')}
                </p>
                {/* DOS destinos, no uno. /es/proyectos es el hub de 6 fichas
                    y de los 18 encargos, y el sitemap la declara priority 0.9 —
                    el tramo más alto, igual que las cuatro páginas que
                    facturan— pero no recibía un solo enlace CONTEXTUAL desde la
                    portada: solo los tres de plantilla del nav y del pie. Este
                    párrafo ya cerraba con «el registro completo», así que el
                    sitio natural del segundo enlace es aquí. */}
                <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  <Link className="link-stylus" href="/sobre-mi">
                    {en ? 'full record' : 'el registro completo'} →
                  </Link>
                  <Link className="link-stylus" href="/proyectos">
                    {en
                      ? 'the client work'
                      : 'el trabajo de cliente'}{' '}
                    →
                  </Link>
                </p>
              </div>

              <dl className="m-0">
                <div className="plaque">
                  <dt className="plaque-key">{en ? 'base' : 'base'}</dt>
                  <dd className="plaque-val m-0">
                    {en ? 'Remote' : 'En línea, todo México'}
                    <span className="block tabular-nums text-ink-muted">
                      GMT−6
                    </span>
                  </dd>
                </div>

                <div className="plaque">
                  <dt className="plaque-key">
                    {en ? 'languages' : 'idiomas'}
                  </dt>
                  <dd className="plaque-val m-0">
                    {en ? 'Spanish · English' : 'Español · inglés'}
                  </dd>
                </div>

                <div className="plaque">
                  <dt className="plaque-key">
                    {en ? 'training' : 'formación'}
                  </dt>
                  <dd className="plaque-val m-0">
                    {education[0]?.institution}
                    {/* En orden cronológico: el título antes de la
                        especialización. `data/education.ts` los guarda del
                        más reciente al más viejo, que es el orden en que se
                        listan en el CV pero no el orden en que se cuentan. */}
                    <span className="block text-ink-muted">
                      {en
                        ? 'Engineering graduate, Tecnológico de Monterrey (Cybersecurity specialty)'
                        : 'Egresado de Ingeniería del Tecnológico de Monterrey (especialidad en Ciberseguridad)'}
                    </span>
                  </dd>
                </div>

                {/* ⚠ AQUÍ NO VUELVE EL RENGLÓN DE «RESPUESTA». Estaba en la
                    placa, en la nota del índice, en la FAQ y en el cierre:
                    cuatro veces el mismo compromiso en un solo scroll. Y
                    llevaba el punto «.live», que este sistema reserva para
                    algo realmente EN CURSO — una política de respuesta no lo
                    está. Quedan tres apariciones, cada una en su función y
                    ninguna a la vista de otra: la FAQ (donde se busca),
                    «homeCta.lead» (donde se decide) y el pie (el colofón). */}
              </dl>
            </div>
          </section>

          {/* ═══ DEL REGISTRO ════════════════════════════════════
              Los últimos artículos publicados, en su propia banda.

              Va ANTES del índice y no dentro: esa sección es «índice del
              registro / Antes de escribirme», el bloque de preguntas de
              conversión en dos columnas de <details>. Meter artículos ahí
              rompería su función y su rejilla.

              Y va en la portada porque es la URL con más autoridad del
              dominio: hasta ahora no pasaba nada al blog, y un enlace desde
              aquí es lo que hace que cien URLs nuevas se descubran rápido.
              Es además la única señal de frescura que tiene la portada. */}
          <BlogStrip
            route="recientes"
            locale={lc}
            eyebrow="del registro · lo último"
            title="Lo que acabo de escribir"
          />

          {/* ═══ ÍNDICE ══════════════════════════════════════════
              <details> nativo: sin JS, y el contenido está en el HTML del
              servidor, así que un crawler lo lee completo. */}
          {/* ── DOS BANDAS, LAS DOS A TODO EL ANCHO ──
              La versión anterior metía el titular en una columna de 18rem al
              lado del índice, y el índice en una sola columna de mil píxeles:
              seis preguntas cortas, seis reglas cruzando la hoja entera y el
              60% derecho de cada fila en negro. Seguía siendo espacio mal
              usado, solo que en otro sitio.

              Ahora son dos bandas. Arriba, el titular a la izquierda y la nota
              con su enlace a la derecha. Debajo, el índice en DOS columnas:
              cada regla mide la mitad, así que la pregunta la llena y su «+»
              queda a un palmo. Abrir una no reflúa la otra columna porque son
              dos contenedores independientes, no una sola columna partida. */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
              <div>
                <p className="stamp">{en ? 'index' : 'índice del registro'}</p>
                <h2 className="mt-5 max-w-[16ch] text-d1 text-ink">
                  {en ? 'Before you write' : 'Antes de escribirme'}
                </h2>
              </div>
              <div>
                <p className="max-w-[40ch] font-human italic text-ink-muted">
                  {en
                    ? 'The questions that turn up in every first email. If yours is not here, send it.'
                    : 'Las preguntas que salen en cada primer correo. Si la tuya no está, mándala.'}
                </p>
                <p className="mt-6">
                  <a className="btn-primary" href={SOCIAL_LINKS.calendar}>
                    {en ? 'book a call' : 'agendar una llamada'}
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-x-14 md:grid-cols-2">
              {faqColumns.map((half, col) => (
                <div className="reveal-stagger" key={col}>
                  {half.map((item) => (
                    <details key={item.question} className="band group">
                      <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 text-ink marker:hidden">
                        <span>{item.question}</span>
                        {/* Gira 45° al abrir: el mismo trazo pasa de «+» a «×»
                            sin cambiar de nodo ni tocar el layout. */}
                        <span
                          aria-hidden="true"
                          className="stamp shrink-0 transition-transform duration-200 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 max-w-[62ch] text-ink-muted">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* ═══ CIERRE ══════════════════════════════════════════ */}
          {/* El cierre llevaba el titular, el párrafo y el enlace apilados
              a la izquierda con `py-24`: media hoja en negro a la derecha y
              cien píxeles de nada debajo del enlace. Ahora el enlace se va al
              otro extremo de la hoja, alineado por su base con el párrafo —
              el gesto de firmar al pie— y el campo del tambor ocupa el fondo. */}
          <section className="border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10">
            <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
              <div>
                <h2 className="max-w-[18ch] text-d1 text-ink">{tc('title')}</h2>
                <p className="mt-6 max-w-[52ch] font-human text-lead text-ink-muted">
                  {tc('lead')}
                </p>
              </div>
              <p className="lg:text-right">
                <a className="link-stylus text-d3" href={SOCIAL_LINKS.calendar}>
                  {t('ctaPrimary')} →
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
