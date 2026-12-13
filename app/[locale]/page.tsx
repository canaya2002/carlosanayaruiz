import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { AgendaCta } from '@/components/agenda-cta'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { HeroStats } from '@/components/home/hero-stats'
import { Showcase } from '@/components/home/showcase'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import { Story } from '@/components/home/story'
import { TrackRecord } from '@/components/home/track-record'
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
      ? 'Custom software developer for businesses | Carlos Anaya Ruiz'
      : 'Desarrollador de software a la medida | Carlos Anaya Ruiz',
    description: en
      ? 'Custom software for businesses in Mexico and abroad: portals, dashboards, automation, integrations, and AI. Free first version in 5 business days.'
      : 'Software a medida para empresas en México y el extranjero: portales, tableros, automatización, integraciones e IA. Primera versión sin costo en 5 días hábiles.',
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
      <section className="saas-hero home-hero">
        <div className="saas-hero-copy">
          <p className="cred-pill">PMP · Scrum Master</p>
          <h1 className="hero-offer">
            {en ? (
              <>
                Portals, dashboards, and automations for businesses.{' '}
                <span className="hero-swash">The first version, at no cost.</span>
              </>
            ) : (
              <>
                Portales, tableros y automatizaciones para empresas.{' '}
                <span className="hero-swash">La primera versión, sin costo.</span>
              </>
            )}
          </h1>
          <p className="saas-lead">
            {en
              ? 'Built on your real process in 5 business days, at no cost. A closed price only if you like it. I work remotely with clients in any country.'
              : 'Construida sobre tu proceso real en 5 días hábiles, sin costo. Precio cerrado solo si te gusta. Trabajo remoto con clientes de cualquier país.'}
          </p>
          <ul className="pv-promise" aria-label={en ? 'How it works' : 'Cómo funciona'}>
            <li>{en ? 'Free first version' : 'Primera versión sin costo'}</li>
            <li>{en ? '5 business days' : '5 días hábiles'}</li>
            <li>{en ? 'Closed price, only if you like it' : 'Precio cerrado solo si te gusta'}</li>
          </ul>
          <div className="saas-actions">
            <AgendaCta className="btn-primary" location="hero">
              {en ? 'Get your free first version' : 'Pide tu primera versión sin costo'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta placement="hero" />
            <a className="link-stylus hero-example" href="#trabajo">
              {en ? 'See an example →' : 'Ver un ejemplo →'}
            </a>
          </div>
          <HeroStats en={en} />
        </div>

        <HeroStudio alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']} />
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
            <span>IBM · Wan Hai Lines · {en ? 'US firm' : 'despacho en EE. UU.'}</span>
          </li>
          <li>
            <strong>2</strong>
            <span>PMP · Scrum Master</span>
          </li>
        </ol>
        <ul className="wordmarks" aria-hidden="true">
          {['IBM', 'Wan Hai Lines', 'PMP', 'Scrum Master'].map((name) => (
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

      <section className="pv-section pv-profile" aria-labelledby="perfil-title">
        <figure className="pv-profile-photo">
          <Image
            src={SEO_IMAGES.studioProfile}
            alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']}
            width={SEO_IMAGES.studioProfileWidth}
            height={SEO_IMAGES.studioProfileHeight}
            sizes="(min-width: 900px) 400px, min(400px, 86vw)"
            unoptimized
            loading="lazy"
          />
        </figure>
        <div className="pv-profile-copy">
          <p className="pv-badge pv-badge-live">
            <i aria-hidden="true" />
            {en ? 'Replies within 24 h' : 'Responde en menos de 24 h'}
          </p>
          <h2 id="perfil-title" className="pv-h2">Carlos Anaya Ruiz</h2>
          <p className="pv-lead">
            {en
              ? 'Freelance software developer. Based in Mexico City, working remotely with companies in Mexico and abroad. I build the first version myself, on your real process.'
              : 'Desarrollador de software freelance. Desde Ciudad de México, trabajo en remoto con empresas en México y el extranjero. La primera versión la construyo yo, sobre tu proceso real.'}
          </p>
          <ul className="pv-chips pv-chips-lg">
            <li>PMP</li>
            <li>Scrum Master</li>
            <li>{en ? 'Spanish · English' : 'Español · inglés'}</li>
            <li>{en ? 'Remote, any time zone' : 'Remoto, cualquier zona horaria'}</li>
          </ul>
          <Link className="pv-link-arrow" href="/sobre-mi">
            {en ? 'More about me' : 'Más sobre mí'}
            <span aria-hidden="true">→</span>
          </Link>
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

      <TrackRecord items={experiences} en={en} />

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
          <div className="wa-row">
            <AgendaCta className="btn-primary" location="close">
              {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
            <WhatsAppCta placement="close" variant="ink" />
          </div>
        </div>
      </section>
    </div>
  )
}

/**
 * El retrato de estudio ES la imagen del héroe. Dos encuadres del mismo
 * archivo fuente: en el teléfono, rostro y hombros (851×710); desde 760 px,
 * el cuerpo (851×1417) recortado a 4:5 desde arriba, así que la cara nunca
 * se corta. Los dos se precargan con su `media`, porque en cada ancho la foto
 * es el candidato a LCP.
 *
 * Van como el ARCHIVO ORIGINAL a densidad 1, no por `/_next/image` con
 * `srcset`. Next genera candidatos de `deviceSizes` sin tope (1080w, 1200w…)
 * para una fuente de 851 px que no amplía, así que rotula 851 px como 1080w:
 * WebKit a 2× los elige y divide por la densidad que el descriptor declara
 * (`naturalWidth` 340, foto blanda). Con descriptores honestos tampoco
 * cuadra: a 2× cualquier candidato `w` reporta el ancho de la ranura, no el
 * del archivo. El encuadre más ancho que se pinta son 432 px CSS = 864 a 2×,
 * o sea el archivo entero, y los dos pesan 40 y 30 KB. Ya van como
 * inmutables en `next.config.ts`.
 */
function HeroStudio({ alt }: { alt: string }) {
  return (
    <figure className="hero-studio">
      <link
        rel="preload"
        as="image"
        href={SEO_IMAGES.studioFace}
        type="image/webp"
        media="(max-width: 759px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={SEO_IMAGES.studio}
        type="image/webp"
        media="(min-width: 760px)"
        fetchPriority="high"
      />
      <picture>
        <source
          media="(max-width: 759px)"
          srcSet={SEO_IMAGES.studioFace}
          type="image/webp"
          width={SEO_IMAGES.studioFaceWidth}
          height={SEO_IMAGES.studioFaceHeight}
        />
        <img
          src={SEO_IMAGES.studio}
          width={SEO_IMAGES.studioWidth}
          height={SEO_IMAGES.studioHeight}
          alt={alt}
          className="hero-studio-img"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </picture>
    </figure>
  )
}
