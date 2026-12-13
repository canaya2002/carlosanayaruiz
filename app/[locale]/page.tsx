import type { Metadata } from 'next'
import Image, { getImageProps } from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { AgendaCta } from '@/components/agenda-cta'
import { HeroStats } from '@/components/home/hero-stats'
import { Showcase } from '@/components/home/showcase'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import { ProductUi } from '@/components/visuals/product-ui'
import { GlassHero } from '@/components/home/glass-hero'
import { Story } from '@/components/home/story'
import { CasesPreview } from '@/components/sections/cases-preview'
import { HowIWork, IndustryStrip, Specialties } from '@/components/sections/practice-blocks'
import { FlowArt, InkArt } from '@/components/visuals/renders'
import { BentoGrid } from '@/components/visuals/bento'
import { getExperiences } from '@/data/experience'
import { getSiteFaq } from '@/data/faq'
import { SEO_IMAGES } from '@/lib/constants'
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
      ? 'Custom software developer in Mexico City | Carlos Anaya Ruiz'
      : 'Desarrollador de software a la medida en CDMX | Carlos Anaya Ruiz',
    description: en
      ? 'Custom software in Mexico: web portals, dashboards, process automation, integrations, and AI for businesses. The first version is free.'
      : 'Desarrollo de software a medida en México: portales web, tableros, automatización de procesos, integraciones e IA para empresas. La primera versión, sin costo.',
  })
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
        <HeroStudio alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']} />
        <div className="saas-hero-copy">
          <p className="cred-pill">Ex Amazon · PMP · Scrum Master</p>
          <h1 className="hero-offer">
            {en ? (
              <>
                Portals, dashboards, and automations for businesses in Mexico.{' '}
                <span className="hero-swash">The first version, at no cost.</span>
              </>
            ) : (
              <>
                Portales, tableros y automatizaciones para empresas en México.{' '}
                <span className="hero-swash">La primera versión, sin costo.</span>
              </>
            )}
          </h1>
          <p className="saas-lead">
            {en
              ? 'No cost and no commitment. If it is useful, we continue on a closed scope.'
              : 'Sin costo y sin compromiso. Si te sirve, seguimos con alcance cerrado.'}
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
          <HeroStats en={en} />
        </div>

        <GlassHero>
          <div className="ui-shift">
            <div className="ui-float">
              <aside className="portal-mock hero-window" aria-hidden="true">
                <ProductUi kind="portal" en={en} rich />
              </aside>
            </div>
          </div>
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
      </div>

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
          src={SEO_IMAGES.studio}
          alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']}
          width={SEO_IMAGES.studioWidth}
          height={SEO_IMAGES.studioHeight}
          sizes="(min-width: 800px) 480px, 80vw"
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
          <p className="saas-cta-line">
            {en
              ? 'The first version, at no cost.'
              : 'La primera versión, sin costo.'}
          </p>
          <AgendaCta className="btn-primary" location="close">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
        </div>
      </section>
    </div>
  )
}

/**
 * Dos encuadres del mismo retrato. En el móvil el navegador pide el recorte
 * de rostro; desde 1024 pide el de cuerpo. `priority` va en el que se pinta
 * en escritorio, que es el candidato a LCP ahí. El recorte de móvil pesa
 * 20 KB y no se precarga aparte.
 */
function HeroStudio({ alt }: { alt: string }) {
  const face = getImageProps({
    alt,
    src: SEO_IMAGES.studioFace,
    width: SEO_IMAGES.studioFaceWidth,
    height: SEO_IMAGES.studioFaceHeight,
    sizes: '160px',
  })
  const stand = getImageProps({
    alt,
    src: SEO_IMAGES.studio,
    width: SEO_IMAGES.studioWidth,
    height: SEO_IMAGES.studioHeight,
    sizes: '(min-width: 1024px) 560px, 160px',
  })
  return (
    <figure className="hero-studio">
      <link
        rel="preload"
        as="image"
        imageSrcSet={stand.props.srcSet}
        imageSizes={stand.props.sizes}
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <picture>
        <source media="(max-width: 1023px)" srcSet={face.props.srcSet} />
        <img {...stand.props} alt={alt} className="hero-studio-img" />
      </picture>
    </figure>
  )
}
