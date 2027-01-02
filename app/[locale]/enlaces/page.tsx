import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { NAP, SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants'
import { generatePageMetadata } from '@/lib/seo'
import type { Locale } from '@/data/types'
import { AgendaLink, LinksIsland, WaLink } from '@/components/links/links-client'
import {
  IconBlog,
  IconFacebook,
  IconGitHub,
  IconInstagram,
  IconLinkedIn,
  IconMedium,
  IconProjects,
  IconServices,
  IconTikTok,
  IconWhatsApp,
  IconX,
} from '@/components/links/icons'
import { BOOK, bookSlug } from '@/data/books'
import './enlaces.css'

/**
 * /enlaces — la página de enlaces (link in bio). Reemplaza el linktree aparte.
 *
 * Mínima a propósito: el layout de [locale] monta el nav, el pie y los
 * bloques compartidos; aquí `enlaces.css` los oculta con `body:has(.lnk)`
 * (solo casa en esta ruta) y los bloques de cliente devuelven null. El fondo
 * del sistema se conserva. Especificación: comité de diseño, sección 2.
 */

interface Props {
  params: Promise<{ locale: string }>
}

const COPY = {
  es: {
    title: 'Enlaces · Carlos Anaya Ruiz, consultora de software',
    description:
      'Primera versión sin costo en 5 días hábiles. Software a la medida, tableros y automatizaciones. Agenda 15 minutos o escríbenos por WhatsApp.',
    eyebrow1: 'Consultora de software',
    eyebrow2: 'PMP · Scrum Master',
    h1a: 'Software, tableros y automatizaciones.',
    h1b: 'Primera versión sin costo.',
    value:
      'Construimos la primera versión sobre tu proceso real en 5 días hábiles. Precio cerrado solo si te gusta. Carlos dirige personalmente cada proyecto.',
    alt: 'Carlos Anaya Ruiz, fundador de la consultora de software, con abrigo gris y cuello alto negro',
    ctaTitle: 'Agenda 15 minutos',
    ctaSub: 'Primera versión sin costo en 5 días hábiles',
    diagram: ['Tu proceso real', '5 días hábiles', 'Precio cerrado'],
    waTitle: 'Escríbenos por WhatsApp',
    waSub: 'Clientes de cualquier país',
    stats: [
      ['40', 'proyectos'],
      ['25', 'empresas'],
      ['150K', 'de ahorro generado'],
    ],
    servicesT: 'Servicios',
    servicesS: 'Software a la medida, portales, IA, integraciones y SEO técnico',
    projectsT: 'Casos reales con nombre',
    projectsS: 'Lo que hemos construido para empresas reales',
    blogT: 'Blog',
    blogS: 'Procesos, IA y software para empresas',
    liPersonal: ['Carlos', 'LinkedIn de Carlos Anaya Ruiz'],
    liFirm: ['Consultora', 'LinkedIn de la consultora Carlos Anaya Ruiz'],
    social: 'Redes',
    newTab: '(se abre en una pestaña nueva)',
    ig: 'Instagram de Carlos Anaya Ruiz, @carlosanayadev',
    x: 'X de Carlos Anaya Ruiz, @CarlosAnayaRuiz',
    fb: 'Facebook de Carlos Anaya Ruiz',
    md: 'Medium de Carlos Anaya Ruiz, artículos en inglés',
    gh: 'GitHub de Carlos Anaya Ruiz',
    tt: 'TikTok de Carlos Anaya Ruiz, @carlosanayadev',
    profiles: 'Perfiles técnicos',
    devto: 'DEV Community',
    producthunt: 'Product Hunt',
    pypi: 'PyPI',
    npm: 'npm',
    crunchbasePerson: 'Crunchbase',
    hashnode: 'Hashnode',
    hashnodeBlog: 'Hashnode · blog',
    clutch: 'Clutch',
    foot: 'Carlos Anaya Ruiz · Consultora de software · Clientes de cualquier país · © 2027',
    privacy: 'Aviso de privacidad',
    lang: 'Idioma',
    home: 'Ir al sitio de Carlos Anaya Ruiz',
    jobTitle: 'Fundador',
  },
  en: {
    title: 'Links · Carlos Anaya Ruiz, software consultancy',
    description:
      'First version at no cost in 5 business days. Custom software, dashboards and automations. Book 15 minutes or message us on WhatsApp.',
    eyebrow1: 'Software consultancy',
    eyebrow2: 'PMP · Scrum Master',
    h1a: 'Software, dashboards and automations.',
    h1b: 'First version at no cost.',
    value:
      'We build the first version on your real process in 5 business days. Fixed price only if you like it. Carlos personally leads every project.',
    alt: 'Carlos Anaya Ruiz, founder of the software consultancy, wearing a gray coat and black turtleneck',
    ctaTitle: 'Book 15 minutes',
    ctaSub: 'First version at no cost in 5 business days',
    diagram: ['Your real process', '5 business days', 'Fixed price'],
    waTitle: 'Message us on WhatsApp',
    waSub: 'Clients in any country',
    stats: [
      ['40', 'projects'],
      ['25', 'companies'],
      ['150K', 'in savings generated'],
    ],
    servicesT: 'Services',
    servicesS: 'Custom software, portals, AI, integrations and technical SEO',
    projectsT: 'Named real cases',
    projectsS: "What we've built for real companies",
    blogT: 'Blog',
    blogS: 'Processes, AI and software for businesses · in Spanish',
    liPersonal: ['Carlos', 'Carlos Anaya Ruiz on LinkedIn'],
    liFirm: ['The firm', 'Carlos Anaya Ruiz consultancy on LinkedIn'],
    social: 'Social profiles',
    newTab: '(opens in a new tab)',
    ig: 'Carlos Anaya Ruiz on Instagram, @carlosanayadev',
    x: 'Carlos Anaya Ruiz on X, @CarlosAnayaRuiz',
    fb: 'Carlos Anaya Ruiz on Facebook',
    md: 'Carlos Anaya Ruiz on Medium',
    gh: 'Carlos Anaya Ruiz on GitHub',
    tt: 'Carlos Anaya Ruiz on TikTok, @carlosanayadev',
    profiles: 'Technical profiles',
    devto: 'DEV Community',
    producthunt: 'Product Hunt',
    pypi: 'PyPI',
    npm: 'npm',
    crunchbasePerson: 'Crunchbase',
    hashnode: 'Hashnode',
    hashnodeBlog: 'Hashnode · blog',
    clutch: 'Clutch',
    foot: 'Carlos Anaya Ruiz · Software consultancy · Clients in any country · © 2027',
    privacy: 'Privacy notice',
    lang: 'Language',
    home: 'Go to the Carlos Anaya Ruiz website',
    jobTitle: 'Founder',
  },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const c = COPY[locale]
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'enlaces',
    title: c.title,
    description: c.description,
    absoluteTitle: true,
    type: 'profile',
  })
}

const d = (n: number) => ({ ['--d' as string]: n }) as CSSProperties

function Arrow() {
  return (
    <span className="lnk-arrow" aria-hidden="true">
      →
    </span>
  )
}

export default async function LinksPage({ params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const en = locale === 'en'
  const c = COPY[locale]
  const seg = locale === 'en' ? 'links' : 'enlaces'
  const pageUrl = `${SITE_CONFIG.url}/${locale}/${seg}`

  const graph = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: c.title,
    description: c.description,
    inLanguage: locale,
    dateModified: '2026-12-25',
    mainEntity: {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.url}/#person`,
      name: 'Carlos Anaya Ruiz',
      url: SITE_CONFIG.url,
      jobTitle: c.jobTitle,
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', name: 'PMP' },
        { '@type': 'EducationalOccupationalCredential', name: 'Scrum Master' },
      ],
      worksFor: {
        '@type': 'ProfessionalService',
        '@id': `${SITE_CONFIG.url}/#business`,
        name: en
          ? 'Carlos Anaya Ruiz — software consultancy'
          : SITE_CONFIG.businessName,
        description: en ? 'Software consultancy' : 'Consultora de software',
        url: SITE_CONFIG.url,
        telephone: NAP.phone,
        foundingDate: '2024-05',
        areaServed: 'Worldwide',
        sameAs: [
          SOCIAL_LINKS.linkedinCompany,
          SOCIAL_LINKS.crunchbase,
          SOCIAL_LINKS.googleBusiness,
          SOCIAL_LINKS.clutch,
        ],
      },
      sameAs: [
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.github,
        SOCIAL_LINKS.x,
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.tiktok,
        SOCIAL_LINKS.medium,
        SOCIAL_LINKS.facebook,
        SOCIAL_LINKS.devto,
        SOCIAL_LINKS.producthunt,
        SOCIAL_LINKS.pypi,
        SOCIAL_LINKS.npm,
        SOCIAL_LINKS.crunchbasePerson,
        SOCIAL_LINKS.hashnode,
        SOCIAL_LINKS.hashnodeBlog,
      ],
    },
  }

  const socials = [
    { id: 'instagram', href: SOCIAL_LINKS.instagram, label: c.ig, Icon: IconInstagram },
    { id: 'x', href: SOCIAL_LINKS.x, label: c.x, Icon: IconX },
    { id: 'facebook', href: SOCIAL_LINKS.facebook, label: c.fb, Icon: IconFacebook },
    { id: 'tiktok', href: SOCIAL_LINKS.tiktok, label: c.tt, Icon: IconTikTok },
    { id: 'medium', href: SOCIAL_LINKS.medium, label: c.md, Icon: IconMedium },
    { id: 'github', href: SOCIAL_LINKS.github, label: c.gh, Icon: IconGitHub },
  ]

  return (
    <div className="lnk" data-lnk="">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />

      <header className="lnk-top">
        <Link href="/" className="lnk-brand" data-link-id="home" aria-label={c.home}>
          <Image
            src="/carlos-anaya-ruiz-avatar-96.webp"
            alt=""
            width={96}
            height={96}
            sizes="32px"
            className="lnk-avatar"
          />
          <span>Carlos Anaya Ruiz</span>
        </Link>
        <nav className="lnk-lang" aria-label={c.lang}>
          <Link
            href="/enlaces"
            locale="es"
            hrefLang="es"
            lang="es"
            aria-current={en ? undefined : 'page'}
          >
            ES
          </Link>
          <span aria-hidden="true">|</span>
          <Link
            href="/enlaces"
            locale="en"
            hrefLang="en"
            lang="en"
            aria-current={en ? 'page' : undefined}
          >
            EN
          </Link>
        </nav>
      </header>

      <div className="lnk-grid">
        <aside className="lnk-side">
          <figure className="lnk-portrait">
            <span className="lnk-glow" aria-hidden="true" />
            <span className="lnk-ring" aria-hidden="true" />
            <span className="lnk-oval" aria-hidden="true" />
            <Image
              src="/carlos-anaya-ruiz-abrigo-sin-fondo-880.webp"
              alt={c.alt}
              width={880}
              height={1100}
              priority
              sizes="(max-width: 1023px) 64vw, 400px"
              className="lnk-cut"
            />
          </figure>
          <p className="lnk-legend">{c.eyebrow2}</p>
        </aside>

        <div className="lnk-main">
          <p className="lnk-eyebrow lnk-in" style={d(0)}>
            <span>{c.eyebrow1}</span>
            <span className="lnk-eyebrow-2">{c.eyebrow2}</span>
          </p>
          <h1 className="lnk-h1 lnk-in" style={d(1)}>
            {c.h1a} <em>{c.h1b}</em>
          </h1>
          <p className="lnk-value lnk-in" style={d(2)}>
            {c.value}
          </p>

          <div className="lnk-tilt" id="lnk-tilt">
            <AgendaLink
              id="agenda"
              elId="lnk-cta"
              className="lnk-cta"
              aria-label={`${c.ctaTitle}. ${c.ctaSub}`}
            >
              <span className="lnk-cta-head">
                <span className="lnk-cta-title">{c.ctaTitle}</span>
                <Arrow />
              </span>
              <span className="lnk-cta-sub">{c.ctaSub}</span>
              <span className="lnk-diagram" aria-hidden="true">
                <span className="lnk-track">
                  <i className="lnk-node" style={d(0)} />
                  <i className="lnk-line" style={d(0)} />
                  <i className="lnk-node" style={d(1)} />
                  <i className="lnk-line" style={d(1)} />
                  <i className="lnk-node" style={d(2)} />
                </span>
                <span className="lnk-labels">
                  {c.diagram.map((label) => (
                    <span key={label}>{label}</span>
                  ))}
                </span>
              </span>
            </AgendaLink>
          </div>

          <WaLink id="whatsapp" en={en} className="lnk-row lnk-wa lnk-up" aria-label={`${c.waTitle} ${c.newTab}`}>
            <span className="lnk-ico lnk-ico-wa">
              <IconWhatsApp />
            </span>
            <span className="lnk-txt">
              <span className="lnk-t">{c.waTitle}</span>
              <span className="lnk-s">
                <span className="lnk-nowrap">{NAP.phoneDisplay}</span> · {c.waSub}
              </span>
            </span>
            <Arrow />
          </WaLink>

          <dl className="lnk-stats lnk-up" style={d(1)}>
            {c.stats.map(([value, label], i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {i === 2 ? <span className="lnk-cur">USD </span> : null}
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="lnk-rows">
            {/* El libro, destacado, y los cursos. */}
            <Link
              href={{ pathname: '/libros/[slug]', params: { slug: bookSlug(locale as Locale) } }}
              className="lnk-row lnk-row-wide lnk-book lnk-up"
              style={d(1)}
              data-link-id="book"
            >
              <Image
                src={BOOK.covers[locale as Locale].ebook}
                alt=""
                width={1600}
                height={2560}
                sizes="3.5rem"
                className="lnk-book-cover"
              />
              <span className="lnk-txt">
                <span className="lnk-t">{BOOK.title[locale as Locale]}</span>
                <span className="lnk-s">
                  {en
                    ? 'The book. Spanish edition available January 15, 2027'
                    : 'El libro. Preventa · disponible el 15 de enero'}
                </span>
              </span>
              <Arrow />
            </Link>
            <Link href="/cursos" className="lnk-row lnk-row-wide lnk-up" style={d(2)} data-link-id="courses">
              <span className="lnk-ico">
                <IconProjects />
              </span>
              <span className="lnk-txt">
                <span className="lnk-t">{en ? 'Courses' : 'Cursos'}</span>
                <span className="lnk-s">
                  {en ? 'Python and automation, coming soon' : 'Python y automatización, próximamente'}
                </span>
              </span>
              <Arrow />
            </Link>
            <Link href="/servicios" className="lnk-row lnk-up" style={d(2)} data-link-id="services">
              <span className="lnk-ico">
                <IconServices />
              </span>
              <span className="lnk-txt">
                <span className="lnk-t">{c.servicesT}</span>
                <span className="lnk-s">{c.servicesS}</span>
              </span>
              <Arrow />
            </Link>
            <Link href="/casos" className="lnk-row lnk-up" style={d(3)} data-link-id="cases">
              <span className="lnk-ico">
                <IconProjects />
              </span>
              <span className="lnk-txt">
                <span className="lnk-t">{c.projectsT}</span>
                <span className="lnk-s">{c.projectsS}</span>
              </span>
              <Arrow />
            </Link>
            {/* El blog solo existe en español: /en/blog responde 308 a /es/blog. */}
            <Link
              href="/blog"
              locale="es"
              hrefLang="es"
              className="lnk-row lnk-row-wide lnk-up"
              style={d(4)}
              data-link-id="blog"
            >
              <span className="lnk-ico">
                <IconBlog />
              </span>
              <span className="lnk-txt">
                <span className="lnk-t">{c.blogT}</span>
                <span className="lnk-s">{c.blogS}</span>
              </span>
              <Arrow />
            </Link>
          </div>

          <div className="lnk-pair">
            {(
              [
                ['linkedin', SOCIAL_LINKS.linkedin, c.liPersonal],
                ['linkedin-company', SOCIAL_LINKS.linkedinCompany, c.liFirm],
              ] as const
            ).map(([id, href, [sub, label]], i) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="me noopener"
                className="lnk-row lnk-row-compact lnk-up"
                style={d(5 + i)}
                data-link-id={id}
                aria-label={`${label} ${c.newTab}`}
              >
                <span className="lnk-ico lnk-ico-li">
                  <IconLinkedIn />
                </span>
                <span className="lnk-txt">
                  <span className="lnk-t">LinkedIn</span>
                  <span className="lnk-s">{sub}</span>
                </span>
              </a>
            ))}
          </div>

          <nav className="lnk-social" aria-label={c.social}>
            <ul>
              {socials.map(({ id, href, label, Icon }, i) => (
                <li key={id} style={d(i)}>
                  <a
                    href={href}
                    target="_blank"
                    rel="me noopener"
                    data-link-id={id}
                    data-tip={label}
                    aria-label={`${label} ${c.newTab}`}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lnk-profiles" aria-label={c.profiles}>
            <ul>
              {(
                [
                  ['devto', SOCIAL_LINKS.devto, c.devto],
                  ['producthunt', SOCIAL_LINKS.producthunt, c.producthunt],
                  ['pypi', SOCIAL_LINKS.pypi, c.pypi],
                  ['npm', SOCIAL_LINKS.npm, c.npm],
                  ['crunchbase-person', SOCIAL_LINKS.crunchbasePerson, c.crunchbasePerson],
                  ['hashnode', SOCIAL_LINKS.hashnode, c.hashnode],
                  ['hashnode-blog', SOCIAL_LINKS.hashnodeBlog, c.hashnodeBlog],
                  ['clutch', SOCIAL_LINKS.clutch, c.clutch],
                ] as const
              ).map(([id, href, label]) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="me noopener"
                    data-link-id={id}
                    aria-label={`${label} ${c.newTab}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <footer className="lnk-foot" id="lnk-foot">
            <p>{c.foot}</p>
            <p>
              <Link href="/privacidad" data-link-id="privacy">
                {c.privacy}
              </Link>
            </p>
          </footer>
        </div>
      </div>

      <div className="lnk-bar" id="lnk-bar" data-show="0" aria-hidden="true" inert>
        <AgendaLink id="sticky-agenda" className="lnk-bar-cta">
          {c.ctaTitle}
          <Arrow />
        </AgendaLink>
        <WaLink id="sticky-whatsapp" en={en} className="lnk-bar-wa" aria-label={`${c.waTitle} ${c.newTab}`}>
          <IconWhatsApp />
        </WaLink>
      </div>

      <LinksIsland />
    </div>
  )
}
