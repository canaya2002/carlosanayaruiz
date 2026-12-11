import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import { WorkScene } from '@/components/visuals/work-scene'
import { CountOutcome, LoadCounter } from '@/components/home/motion'
import { ENGAGEMENTS } from '@/data/engagements'
import { getExperiences } from '@/data/experience'
import { getSiteFaq } from '@/data/faq'
import { getServices, servicePath } from '@/data/services'
import { SEO_IMAGES } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import { generateHomeGraph } from '@/lib/schema'
import type { Locale } from '@/data/types'

const CLIENT_EN: Record<string, string> = {
  'sonrisa-digital': 'Dental clinic in Guadalajara',
  'el-tornillo': 'Hardware store in Monterrey',
  'aseguradora-rumbo': 'Insurer in Mexico City',
  'andes-travel': 'Travel agency in Bogotá',
  'lacteos-bajio': 'Food distributor in Querétaro',
  'casa-alameda': 'Fashion shop in Puebla',
  'patasverdes': 'Veterinary clinic in Mérida',
  'loma-real': 'Construction firm in Tijuana',
  'codigo-abierto': 'Online academy in Buenos Aires',
  'presta-facil': 'Credit fintech in Mexico City',
  'fuerzamx': 'Gym chain in Monterrey',
  'farmacia-regional': 'Regional pharmacy in Guadalajara',
  'costa-esmeralda': 'Boutique hotel in Puerto Vallarta',
  vertice: 'Architecture practice in Mexico City',
  'valle-verde': 'Agribusiness in Querétaro',
  'piel-nueva': 'Aesthetics clinic in Santiago',
  transnorte: 'Logistics company in Monterrey',
  'contadores-centro': 'Accounting practice in León',
}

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
      ? 'Carlos Anaya Ruiz — Software for small businesses'
      : 'Carlos Anaya Ruiz — Software para pymes',
    description: en
      ? 'Freelance developer in Mexico City. Custom software, client portals, and automation for small and mid-size businesses. The first version is free, with no commitment.'
      : 'Desarrollador freelance en CDMX. Software a la medida, portales de clientes y automatización para pymes. La primera versión, sin costo y sin compromiso.',
  })
}

function Words({ text, markFrom }: { text: string; markFrom: number }) {
  const words = text.split(' ')
  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span
        className={i >= markFrom ? 'hero-word swash' : 'hero-word'}
        style={{ animationDelay: `${i * 42}ms` }}
      >
        {word}
      </span>
      {i < words.length - 1 ? ' ' : null}
    </span>
  ))
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="saas-icon" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICONS = [
  'M4 6h16v12H4zM4 10h16',
  'M5 19V5M5 19h14M9 15l3-4 2 2 4-5',
  'M8 7h8M8 12h8M8 17h5',
  'M4 18V6M8 18v-5M12 18V9M16 18v-8M20 18V4',
]

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  const lc = locale as Locale
  const services = getServices(lc)
  const experiences = getExperiences(lc)
  const faq = getSiteFaq(lc)
  const measured = ENGAGEMENTS.filter((item) => item.outcome)
  const label = (id: string, fallback: string) =>
    en ? (CLIENT_EN[id] ?? fallback) : fallback

  const chips = [
    ...new Set([
      ...experiences
        .filter((item) => item.id !== 'independiente')
        .map((item) => item.company),
      ...ENGAGEMENTS.map((item) => label(item.id, item.client)),
    ]),
  ]
  const ready = en ? 'done' : 'listo'
  const tasks = en
    ? ['File reviewed', 'Monday report sent', 'Client approval']
    : ['Expediente revisado', 'Reporte del lunes enviado', 'Aprobación del cliente']

  return (
    <div className="saas-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateHomeGraph(lc, faq)),
        }}
      />
      <span className="saas-blob saas-blob-a" aria-hidden="true" />
      <span className="saas-blob saas-blob-b" aria-hidden="true" />

      <section className="saas-hero">
        <div className="hero-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="saas-hero-copy">
          <p className="saas-who">
            <Image
              src="/carlos-anaya-ruiz.jpg"
              alt=""
              width={800}
              height={800}
              sizes="40px"
              className="saas-avatar"
            />
            <span>Carlos Anaya Ruiz</span>
          </p>
          <h1 className="hero-offer">
            <Words
              markFrom={10}
              text={
                en
                  ? 'Portals and automations for businesses in Mexico. The first version, at no cost.'
                  : 'Portales y automatizaciones para empresas en México. La primera versión, sin costo.'
              }
            />
          </h1>
          <p className="saas-lead">
            {en
              ? 'I build the first version of a client portal, an internal tool, or an automation. No cost and no commitment. If it is useful, we continue on a closed scope.'
              : 'Construyo la primera versión de un portal de clientes, una herramienta interna o una automatización. Sin costo y sin compromiso. Si te sirve, seguimos con alcance cerrado.'}
          </p>
          <div className="saas-actions">
            <AgendaCta className="btn-primary" location="hero">
              {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <a className="btn-secondary" href="#resultados">
              {en ? 'See an example' : 'Ver un ejemplo'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <p className="saas-trust">
            Ex Amazon · IBM · Wan Hai Lines · PMP · Scrum Master
          </p>
        </div>

        <div className="portal-parallax product-stage">
          <figure className="hero-portrait">
            <Image
              src="/carlos-anaya-ruiz.jpg"
              alt=""
              width={800}
              height={800}
              sizes="(min-width: 960px) 280px, 42vw"
              className="hero-portrait-img"
            />
          </figure>
          <aside className="kanban-card" aria-hidden="true">
            <p>{en ? 'This week' : 'Esta semana'}</p>
            <ul>
              <li>{en ? 'Scope' : 'Alcance'}</li>
              <li className="on">{en ? 'First version' : 'Primera versión'}</li>
              <li>{en ? 'Review' : 'Revisión'}</li>
            </ul>
          </aside>
          <aside className="portal-mock" aria-hidden="true">
            <div className="portal-top">
              <span className="portal-dots" />
              <strong>{en ? 'Client portal' : 'Portal de clientes'}</strong>
              <span className="portal-live">{en ? 'Live' : 'Al día'}</span>
            </div>
            <ul className="portal-list">
              {tasks.map((task, i) => (
                <li key={task} style={{ ['--i' as string]: i }}>
                  <i />
                  <span>{task}</span>
                  <b>{ready}</b>
                </li>
              ))}
            </ul>
            <div className="portal-chart">
              {['42%', '68%', '54%', '86%', '73%'].map((height, i) => (
                <span key={height} style={{ height, ['--i' as string]: i }} />
              ))}
            </div>
            <LoadCounter to={12} label={en ? 'open' : 'abiertos'} />
          </aside>
          <p className="toast-card" aria-hidden="true">
            <i />
            {en ? 'Approval received' : 'Aprobación recibida'}
          </p>
          <span className="stage-cursor" aria-hidden="true" />
        </div>
      </section>

      <section className="saas-section trust-band reveal" aria-labelledby="clientes">
        <h2 id="clientes">{en ? 'Clients, by sector' : 'Han confiado en mí'}</h2>
        <div className="marquee">
          <ul>
            {chips.map((name) => (
              <li key={name}>{name}</li>
            ))}
            {chips.map((name) => (
              <li key={`${name}-2`} aria-hidden="true" data-clone="">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="saas-section reveal" aria-labelledby="construyo">
        <h2 id="construyo">{en ? 'What I build' : 'Qué construyo'}</h2>
        <WorkScene kind="build" locale={en ? 'en' : 'es'} />
        <div className="saas-grid saas-grid-4">
          {services.map((service, i) => (
            <Link
              key={service.id}
              href={servicePath(service, lc) as never}
              className="saas-card reveal-item"
            >
              <Icon d={ICONS[i] ?? ICONS[0]} />
              <h3>{service.title}</h3>
              <p>{service.headline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="saas-section reveal" id="resultados" aria-labelledby="resultados-title">
        <h2 id="resultados-title">{en ? 'Measured results' : 'Resultados medidos'}</h2>
        <div className="saas-grid saas-grid-3">
          {measured.map((item) => (
            <article key={item.id} className="saas-card reveal-item">
              <p className="saas-kicker">{label(item.id, item.client)}</p>
              <CountOutcome text={item.outcome ?? ''} />
            </article>
          ))}
        </div>
      </section>

      <section className="saas-section reveal" aria-labelledby="como">
        <h2 id="como">{en ? 'How it works' : 'Cómo funciona'}</h2>
        <ol className="saas-steps">
          <li>
            <span>1</span>
            <h3>{en ? 'The call' : 'La llamada'}</h3>
            <p>
              {en
                ? 'You tell me the portal, the tool, or the process. We write down what the first version includes.'
                : 'Me cuentas el portal, la herramienta o el proceso. Dejamos por escrito qué entra en la primera versión.'}
            </p>
          </li>
          <li>
            <span>2</span>
            <h3>{en ? 'The first version' : 'La primera versión'}</h3>
            <p>
              {en
                ? 'I build it. There is no cost. You can open it before anyone pays.'
                : 'La construyo yo. No tiene costo. La puedes abrir antes de que nadie pague.'}
            </p>
          </li>
          <li>
            <span>3</span>
            <h3>{en ? 'If it is useful' : 'Si te sirve'}</h3>
            <p>
              {en
                ? 'We continue on a closed scope, with a fixed price in writing.'
                : 'Seguimos con alcance cerrado y precio fijo, por escrito.'}
            </p>
          </li>
        </ol>
        <p className="saas-note">
          {en
            ? 'Not included: the full system or ongoing maintenance. That, if we continue, is the closed scope.'
            : 'No incluye el sistema completo ni el mantenimiento. Eso, si seguimos, va en el alcance cerrado.'}
        </p>
      </section>

      <section className="saas-section reveal" aria-labelledby="trayectoria">
        <h2 id="trayectoria">{en ? 'Experience' : 'Trayectoria'}</h2>
        <ol className="saas-timeline">
          {experiences.map((item) => (
            <li key={item.id}>
              <strong>{item.company}</strong>
              <span>{item.position}</span>
              <time>
                {item.yearOnly ? item.startDate.slice(0, 4) : item.startDate}
                {' – '}
                {item.endDate
                  ? item.yearOnly
                    ? item.endDate.slice(0, 4)
                    : item.endDate
                  : en
                    ? 'now'
                    : 'hoy'}
              </time>
            </li>
          ))}
        </ol>
        <p className="saas-note">PMP · Scrum Master</p>
      </section>

      <section className="saas-section reveal" aria-labelledby="faq">
        <h2 id="faq">{en ? 'Questions' : 'Preguntas'}</h2>
        <div className="saas-faq">
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="saas-cta">
          <h2>
            {en
              ? 'The first version, at no cost.'
              : 'La primera versión, sin costo.'}
          </h2>
          <AgendaCta className="btn-primary" location="close">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
        </div>
      </section>
    </div>
  )
}
