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
import { Photo } from '@/components/visuals/photo'
import { Showcase } from '@/components/home/showcase'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import { Story } from '@/components/home/story'
import { TrackRecord } from '@/components/home/track-record'
import { CasesPreview } from '@/components/sections/cases-preview'
import { IndustryStrip, Specialties } from '@/components/sections/practice-blocks'
import { BentoGrid } from '@/components/visuals/bento'
import { InkArt } from '@/components/visuals/renders'
import { FiveDays } from '@/components/home/five-days'
import { StackMarquee } from '@/components/home/stack-marquee'
import { HydrateNear } from '@/components/motion/hydrate-near'
import { DemoLab } from '@/components/interactive/demo-lab'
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
      ? 'Carlos Anaya Ruiz — custom software consultancy'
      : 'Carlos Anaya Ruiz — consultora de software a la medida',
    description: en
      ? 'Custom software for businesses in any country: portals, dashboards, automation, integrations, and AI. Free first version in 5 business days.'
      : 'Software a medida para empresas de cualquier país: portales, tableros, automatización, integraciones e IA. Primera versión sin costo en 5 días hábiles.',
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

      <div className="hero-screen">
      <section className="saas-hero home-hero">
        <div className="saas-hero-copy">
          <p className="ed-kicker">
            {en ? 'Software consultancy' : 'Consultora de software'}
            <span aria-hidden="true"> · </span>PMP · Scrum Master
          </p>
          <h1 className="hero-offer">
            {en ? (
              <>
                Portals, dashboards, and automations for businesses.{' '}
                <em className="ed-voice">The first version, at no cost.</em>
              </>
            ) : (
              <>
                Portales, tableros y automatizaciones para empresas.{' '}
                <em className="ed-voice">La primera versión, sin costo.</em>
              </>
            )}
          </h1>
          <p className="saas-lead">
            {en
              ? 'Built on your real process in 5 business days, at no cost. A fixed price only if you like it. Carlos personally leads every project, with clients in any country.'
              : 'Construida sobre tu proceso real en 5 días hábiles, sin costo. Precio cerrado solo si te gusta. Carlos dirige personalmente cada proyecto, con clientes de cualquier país.'}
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

        <HeroStudio alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']} en={en} />
      </section>
      </div>


      <StackMarquee />

      {/*
        Todo lo que está bajo el pliegue se hidrata al acercarse (o al tocarlo),
        cada bloque en su propio límite: el HTML servido es idéntico, pero la
        carga ya no recorre ~1 600 nodos que nadie está viendo. Ver
        `components/motion/hydrate-near.tsx`. El selector es la raíz del bloque.
      */}
      <HydrateNear target=".pv-story">
        <Story en={en} />
      </HydrateNear>

      <HydrateNear target="#trabajo">
        <Showcase en={en} />
      </HydrateNear>

      <HydrateNear target="#laboratorio">
        <DemoLab en={en} />
      </HydrateNear>

      <HydrateNear target=".pv-calc">
        <SavingsCalculator en={en} />
      </HydrateNear>

      <HydrateNear target='[aria-labelledby="industrias-title"]'>
        <IndustryStrip en={en} />
      </HydrateNear>

      <HydrateNear target=".cases-preview">
        <CasesPreview en={en} />
      </HydrateNear>

      <HydrateNear target='[aria-labelledby="especialidades-title"]'>
        <Specialties en={en} photo />
      </HydrateNear>



      {/* Ronda 6: el mosaico interactivo de la producción anterior a la ronda 5. */}
      <BentoGrid en={en} />

      <HydrateNear target='.ink-band'>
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
                ? 'At no cost, in 5 business days, built on your real process. A closed price only if you like it.'
                : 'Sin costo, en 5 días hábiles y construida sobre tu proceso real. Precio cerrado solo si te gusta.'}
            </p>
            <AgendaCta className="btn-primary" location="band">
              {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </AgendaCta>
          </div>
        </section>
      </HydrateNear>

      <HydrateNear target='.pv-profile'>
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
            <span className="ed-print ed-print-profile" aria-hidden="true">
              <span className="ed-print-img">
                <Photo k="perfil-escritorio" en={en} decorative sizes="(min-width: 900px) 13rem, 40vw" />
              </span>
            </span>
          </figure>
          <div className="pv-profile-copy">
            <p className="pv-badge pv-badge-live">
              <i aria-hidden="true" />
              {en ? 'Replies within 24 h' : 'Responde en menos de 24 h'}
            </p>
            <h2 id="perfil-title" className="pv-h2">Carlos Anaya Ruiz</h2>
            <p className="pv-lead">
              {en
                ? 'Founder of the consultancy. Based in Mexico City, working remotely with companies in any country. He personally leads every project, starting with the first version, built on your real process.'
                : 'Fundador de la consultora. Desde Ciudad de México, en remoto con empresas de cualquier país. Dirige personalmente cada proyecto, empezando por la primera versión, construida sobre tu proceso real.'}
            </p>
            <ul className="ed-facts">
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
      </HydrateNear>

      <HydrateNear target='[aria-labelledby="como"]'>
        <section className="saas-section reveal" aria-labelledby="como">
          <div className="how-head">
            <h2 id="como">{en ? 'How it works' : 'Cómo funciona'}</h2>
          </div>
          <FiveDays en={en} />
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
      </HydrateNear>

      <HydrateNear target=".pv-track">
        <TrackRecord items={experiences} en={en} />
      </HydrateNear>

      <HydrateNear target='[aria-labelledby="faq"]'>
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
          <div className="saas-cta ed-cta-photo">
            <InkArt photo="cierre-escritorio" />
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
      </HydrateNear>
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
function HeroStudio({ alt, en }: { alt: string; en: boolean }) {
  return (
    <figure className="hero-studio ed-comp">
      {/*
        LCP móvil: el recorte en AVIF a 640 px (8.6 KB) para el teléfono
        típico y a 851 px para 3×. El WebP queda como respaldo.
      */}
      <link
        rel="preload"
        as="image"
        imageSrcSet={SEO_IMAGES.studioFaceAvif}
        imageSizes="calc(100vw - 2rem)"
        type="image/avif"
        media="(max-width: 759px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={SEO_IMAGES.studioAvif}
        type="image/avif"
        media="(min-width: 760px)"
        fetchPriority="high"
      />
      <picture>
        <source
          media="(max-width: 759px)"
          srcSet={SEO_IMAGES.studioFaceAvif}
          sizes="calc(100vw - 2rem)"
          type="image/avif"
          width={SEO_IMAGES.studioFaceWidth}
          height={SEO_IMAGES.studioFaceHeight}
        />
        <source
          media="(max-width: 759px)"
          srcSet={SEO_IMAGES.studioFace}
          type="image/webp"
          width={SEO_IMAGES.studioFaceWidth}
          height={SEO_IMAGES.studioFaceHeight}
        />
        <source media="(min-width: 760px)" srcSet={SEO_IMAGES.studioAvif} type="image/avif" />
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
      {/*
        Tres impresiones de ambiente —almacén, tablero, equipo— alrededor del
        retrato: dónde se usa lo que construyo. Son fotos de stock con
        licencia (public/photos/CREDITS.md), no clientes, y por eso el rótulo
        dice el TIPO de lugar y nada más. Decorativas: el contenido del héroe
        es el h1 y el retrato. Nunca tapan la cara: van en los cantos.
      */}
      <div className="ed-print ed-print-a" aria-hidden="true">
        <span className="ed-print-img">
          <Photo k="hero-almacen" en={en} decorative sizes="(min-width: 1100px) 15rem, (min-width: 760px) 12rem, 38vw" />
        </span>
        <span className="ed-print-cap">{en ? 'Inventory' : 'Inventario'}</span>
      </div>
      <div className="ed-print ed-print-b" aria-hidden="true">
        <span className="ed-print-img">
          <Photo k="hero-laptop" en={en} decorative sizes="(min-width: 1100px) 17rem, (min-width: 760px) 13rem, 42vw" />
        </span>
        <span className="ed-print-cap">{en ? 'Dashboards' : 'Tableros'}</span>
      </div>
      <div className="ed-print ed-print-c" aria-hidden="true">
        <span className="ed-print-img">
          <Photo k="hero-equipo" en={en} decorative sizes="(min-width: 1100px) 12rem, 30vw" />
        </span>
        <span className="ed-print-cap">{en ? 'Teams' : 'Equipos'}</span>
      </div>
    </figure>
  )
}
