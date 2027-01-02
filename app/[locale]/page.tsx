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
import { ChaosBoard } from '@/components/home/chaos-board'
import { Photo } from '@/components/visuals/photo'
import { Showcase } from '@/components/home/showcase'
import { SavingsCalculator } from '@/components/home/savings-calculator'
import { Story } from '@/components/home/story'
import { TrackRecord } from '@/components/home/track-record'
import { EditorialShelf } from '@/components/editorial/shelf'
import { RecentPosts } from '@/components/sections/recent-posts'
import { CasesPreview } from '@/components/sections/cases-preview'
import { PublicBuild } from '@/components/sections/public-build'
import { TeamBand } from '@/components/sections/team-band'
import { ServicePolicies } from '@/components/sections/service-policies'
import { NearshoreOffers, QuoteOptions } from '@/components/sections/productized-offers'
import { CroHubStrip } from '@/components/sections/cro-hub-strip'
import { IndustryStrip, Specialties } from '@/components/sections/practice-blocks'
import { BentoGrid } from '@/components/visuals/bento'
import { InkArt } from '@/components/visuals/renders'
import { FinishDeckLazy, InkVisualLazy } from '@/components/home/deferred'
import { FiveDays } from '@/components/home/five-days'
import { StackMarquee } from '@/components/home/stack-marquee'
import { HydrateNear } from '@/components/motion/hydrate-near'
import { HeroCoat } from '@/components/home/hero-coat'
import { ScrollSequence } from '@/components/media/scroll-sequence'
import { Showreel } from '@/components/media/showreel'
import { ModelViewer } from '@/components/media/model-viewer'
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
      ? 'Custom Software Consultancy | Carlos Anaya Ruiz'
      : 'Consultora de software a la medida | Carlos Anaya Ruiz',
    description: en
      ? 'Carlos Anaya Ruiz, founder of the software and AI consultancy in Mexico City. Over 25,000 followers. Free first version in 5 business days.'
      : 'Carlos Anaya Ruiz, fundador de la consultora de software e IA en Ciudad de México. Más de 25,000 seguidores. Primera versión sin costo.',
  })
}

/* Los 3 artículos más recientes dependen del reloj (el calendario publica
   martes y viernes a las 08:00 CDMX). Sin revalidate la portada se quedaría
   con la lista del último despliegue. Mismo intervalo que el blog. */
export const revalidate = 900

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  const lc = locale as Locale
  const experiences = getExperiences(lc)
  const faq = getSiteFaq(lc)

  return (
    <div className="saas-page v6-page">
      <p className="v6-ribbon">{en ? 'January 2027 · 3 slots open for a first version at $0' : 'Enero 2027 · 3 cupos abiertos para primera versión $0'}</p>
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
                From operational chaos to a system.{' '}
                <em className="ed-voice">The first version, at no cost.</em>
              </>
            ) : (
              <>
                Del caos operativo al sistema.{' '}
                <em className="ed-voice">La primera versión, sin costo.</em>
              </>
            )}
          </h1>
          <p className="saas-lead">
            {en
              ? 'Carlos Anaya Ruiz founded the software, automation, and AI consultancy in Mexico City in May 2024. 40 projects, 25 companies, USD 150K, and more than 25,000 followers across social media.'
              : 'Carlos Anaya Ruiz es fundador de la consultora de software, automatización e IA en Ciudad de México, desde mayo de 2024. 40 proyectos, 25 empresas, USD 150K y más de 25,000 seguidores en redes sociales.'}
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

        <HeroCoat alt={SEO_IMAGES.studioAlt[en ? 'en' : 'es']} en={en} />
      </section>
      </div>


      <ChaosBoard en={en} />

      <ScrollSequence en={en} />
      <Showreel en={en} />
      <section className="model-pair" aria-label={en ? 'System models' : 'Modelos del sistema'}>
        <ModelViewer
          src="/3d/models/sistema-modular-erp.glb"
          label={en ? 'Modular ERP model' : 'Modelo de ERP modular'}
        />
        <ModelViewer
          src="/3d/models/arquitectura-flujo-ia.glb"
          label={en ? 'AI flow architecture' : 'Arquitectura de flujo de IA'}
        />
      </section>

      <StackMarquee />

      <HydrateNear target=".trust-public">
        <PublicBuild en={en} />
      </HydrateNear>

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
          <div className="v8-ink-float r8-tilt r10-band-float" aria-hidden="true">
            <InkVisualLazy kind="portal-orders" en={en} compact />
          </div>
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

      <HydrateNear target="#equipo">
        <TeamBand en={en} />
        <ServicePolicies en={en} />
      </HydrateNear>

      <HydrateNear target='.pv-profile'>
        <section className="pv-section pv-profile" aria-labelledby="perfil-title">
          <figure className="pv-profile-photo">
            <Image
              src="/images/editorial/hq-carlos-estudio-gris-claro-jpg_4x5_1200x1500.webp"
              alt={SEO_IMAGES.hdAlt[en ? 'en' : 'es']}
              width={1200}
              height={1500}
              sizes="(min-width: 900px) 400px, min(400px, 86vw)"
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
                ? 'Carlos Anaya Ruiz founded the software, automation, and AI consultancy in Mexico City in May 2024. 40 projects, 25 companies, USD 150K, and more than 25,000 followers across social media.'
                : 'Carlos Anaya Ruiz fundó en mayo de 2024 la consultora de software, automatización e IA en Ciudad de México. 40 proyectos, 25 empresas, USD 150K y más de 25,000 seguidores en redes sociales.'}
            </p>
            <ul className="ed-facts">
              <li>PMP</li>
              <li>Scrum Master</li>
              <li>{en ? 'Spanish · English' : 'Español · inglés'}</li>
              <li>{en ? 'Remote, any time zone' : 'Remoto, cualquier zona horaria'}</li>
            </ul>
            <Link prefetch={false} className="pv-link-arrow" href="/sobre-mi">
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

      <CroHubStrip en={en} />

      {en ? (
        <>
          <NearshoreOffers location="home-nearshore" />
          <QuoteOptions locale="en" location="home-options" />
        </>
      ) : null}

      <EditorialShelf locale={lc} />

      {/* Lo más reciente del blog, antes de las preguntas y del cierre. */}
      <RecentPosts locale={locale} limit={3} variant="home" />

      <HydrateNear target='[aria-labelledby="faq"]'>
        <section className="saas-section reveal" aria-labelledby="faq">
          <h2 id="faq">{en ? 'Questions' : 'Preguntas'}</h2>
          <div className="saas-faq">
            {faq.map((item) => (
              <details suppressHydrationWarning key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="saas-cta ed-cta-photo">
            <InkArt photo="cierre-escritorio" />
            <FinishDeckLazy en={en} />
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

