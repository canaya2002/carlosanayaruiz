import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { AgendaCta } from '@/components/agenda-cta'
import { Showcase } from '@/components/home/showcase'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import { ProductUi } from '@/components/visuals/product-ui'
import { GlassHero } from '@/components/home/glass-hero'
import { Story } from '@/components/home/story'
import { CasesPreview } from '@/components/sections/cases-preview'
import { HowIWork, IndustryStrip, Specialties } from '@/components/sections/practice-blocks'
import { CASE_PROJECTS, COMPANY_COUNT } from '@/data/cases'
import { FlowArt, GlassPlate, InkArt } from '@/components/visuals/renders'
import { BentoGrid } from '@/components/visuals/bento'
import { getExperiences } from '@/data/experience'
import { getSiteFaq } from '@/data/faq'
import { generatePageMetadata } from '@/lib/seo'
import { generateHomeGraph } from '@/lib/schema'
import type { Locale } from '@/data/types'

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
      ? 'Portals and automations for businesses in Mexico'
      : 'Portales y automatizaciones para empresas en México',
    description: en
      ? 'Custom software in Mexico: web portals, dashboards, process automation, integrations, and AI for businesses. The first version is free.'
      : 'Desarrollo de software a medida en México: portales web, tableros, automatización de procesos, integraciones e IA para empresas. La primera versión, sin costo.',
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

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  const lc = locale as Locale
  const experiences = getExperiences(lc)
  const faq = getSiteFaq(lc)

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

      <div className="hero-screen">
      <section className="saas-hero">
        <div className="hero-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="metric-strip">
          <strong>
            {CASE_PROJECTS.length} {en ? 'projects' : 'proyectos'}
            {' · '}
            {COMPANY_COUNT} {en ? 'companies' : 'empresas'}
            {' · USD 150,000 '}
            {en
              ? 'estimated annual operating savings'
              : 'en ahorro operativo anual estimado'}
          </strong>
          <small>
            {en
              ? 'Aggregate estimate across delivered projects: hours freed × the client’s hourly cost.'
              : 'Estimación agregada de los proyectos entregados: horas liberadas × costo por hora del cliente.'}
          </small>
        </p>
        <div className="saas-hero-copy">
          <p className="proof-strip">Ex Amazon · PMP · Scrum Master</p>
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
              markFrom={8}
              text={
                en
                  ? 'Portals, dashboards, and automations for businesses in Mexico. The first version, at no cost.'
                  : 'Portales, tableros y automatizaciones para empresas en México. La primera versión, sin costo.'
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
            <a className="btn-secondary" href="#trabajo">
              {en ? 'See an example' : 'Ver un ejemplo'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <GlassHero>
          <div className="glass-shift">
            <div className="glass-float">
              <GlassPlate priority sizes="(max-width: 800px) 92vw, 640px" />
            </div>
          </div>
          <div className="ui-shift">
            <div className="ui-float">
              <aside className="portal-mock hero-window" aria-hidden="true">
                <ProductUi kind="portal" en={en} />
              </aside>
            </div>
          </div>
          <figure className="hero-portrait">
            <Image
              src="/carlos-anaya-ruiz.jpg"
              alt=""
              width={800}
              height={800}
              sizes="(min-width: 1100px) 184px, 42vw"
              className="hero-portrait-img"
            />
            <figcaption>
              <b>Carlos Anaya Ruiz</b>
              <span>{en ? 'Mexico City' : 'Ciudad de México'}</span>
            </figcaption>
          </figure>
          <aside className="kanban-card" aria-hidden="true">
            <p>{en ? 'This week' : 'Esta semana'}</p>
            <ul>
              <li>{en ? 'Scope' : 'Alcance'}</li>
              <li className="on">{en ? 'First version' : 'Primera versión'}</li>
              <li>{en ? 'Review' : 'Revisión'}</li>
            </ul>
          </aside>
          <p className="toast-card" aria-hidden="true">
            <i />
            {en ? 'Approval received' : 'Aprobación recibida'}
          </p>
        </GlassHero>
      </section>

      <SavingsCalculator en={en} />

      <div className="stack-marquee" aria-hidden="true">
        <ul>
          {['Next.js', 'React', 'TypeScript', 'Python', 'Supabase', 'Vercel', 'PostgreSQL', 'n8n', 'OpenAI'].map(
            (name) => (
              <li key={name}>{name}</li>
            )
          )}
          {['Next.js', 'React', 'TypeScript', 'Python', 'Supabase', 'Vercel', 'PostgreSQL', 'n8n', 'OpenAI'].map(
            (name) => (
              <li key={`${name}-2`}>{name}</li>
            )
          )}
        </ul>
      </div>
      </div>

      <Story en={en} />

      <IndustryStrip en={en} />

      <CasesPreview en={en} />

      <Specialties en={en} />

      <HowIWork en={en} />

      <BentoGrid en={en} />

      <section className="saas-section experience-strip" id="resultados" aria-labelledby="resultados-title">
        <h2 id="resultados-title">{en ? 'Experience' : 'Experiencia'}</h2>
        <ol className="stat-row">
          <li>
            <strong>5+</strong>
            <span>{en ? 'more than 5 years' : 'más de 5 años'}</span>
          </li>
          <li>
            <strong>3</strong>
            <span>Amazon · IBM · Wan Hai Lines</span>
          </li>
          <li>
            <strong>2</strong>
            <span>PMP · Scrum Master</span>
          </li>
        </ol>
        <ul className="wordmarks" aria-hidden="true">
          {['Amazon', 'IBM', 'Wan Hai Lines', 'PMP', 'Scrum Master'].map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <Showcase en={en} />

      <section className="ink-band">
        <InkArt />
        <div className="page-ink-copy">
          <h2>
            {en
              ? 'A first version you can open.'
              : 'Una primera versión que se puede abrir.'}
          </h2>
          <p>
            {en
              ? 'No cost and no commitment. If it is useful, the next step is a closed scope in writing.'
              : 'Sin costo y sin compromiso. Si sirve, lo que sigue es un alcance cerrado, por escrito.'}
          </p>
          <AgendaCta className="btn-primary" location="band">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
        </div>
      </section>

      <section className="saas-section profile-block">
        <Image
          src="/carlos-anaya-ruiz.jpg"
          alt=""
          width={800}
          height={800}
          sizes="(min-width: 800px) 280px, 70vw"
          className="profile-photo"
        />
        <div>
          <p className="profile-live">
            <i />
            {en ? 'Replies within 24 h' : 'Responde en menos de 24 h'}
          </p>
          <h2>Carlos Anaya Ruiz</h2>
          <p>{en ? 'Freelance developer · Mexico City' : 'Desarrollador freelance · Ciudad de México'}</p>
          <ul>
            <li>PMP</li>
            <li>Scrum Master</li>
            <li>{en ? 'Spanish' : 'Español'}</li>
            <li>English</li>
          </ul>
        </div>
      </section>

      <section className="saas-section reveal" aria-labelledby="como">
        <div className="how-head">
          <h2 id="como">{en ? 'How it works' : 'Cómo funciona'}</h2>
          <FlowArt />
        </div>
        <ol className="saas-steps">
          <li>
            <span>01</span>
            <div className="step-ui step-call" aria-hidden="true">
              <b>CA</b>
              <b>15</b>
              <i />
            </div>
            <h3>{en ? 'The call' : 'La llamada'}</h3>
            <p>
              {en
                ? 'You tell me the portal, the tool, or the process. We write down what the first version includes.'
                : 'Me cuentas el portal, la herramienta o el proceso. Dejamos por escrito qué entra en la primera versión.'}
            </p>
          </li>
          <li>
            <span>02</span>
            <div className="step-ui step-build" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <h3>{en ? 'The first version' : 'La primera versión'}</h3>
            <p>
              {en
                ? 'I build it. There is no cost. You can open it before anyone pays.'
                : 'La construyo yo. No tiene costo. La puedes abrir antes de que nadie pague.'}
            </p>
          </li>
          <li>
            <span>03</span>
            <div className="step-ui step-scope" aria-hidden="true">
              <i />
              <em />
            </div>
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
