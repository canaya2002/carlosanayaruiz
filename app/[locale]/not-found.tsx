'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Rail } from '@/components/instrument/rail'
import { NAP } from '@/lib/constants'
import { isRevisionOpen } from '@/data/revision-ficha'
import type { StaticPathname } from '@/i18n/routing'
import { Photo } from '@/components/visuals/photo'

/**
 * 404 dentro de un segmento que sí casó (`notFound()` en un artículo o una
 * ficha). Es un componente de cliente a propósito: `getLocale()` del
 * servidor lee `headers()` cuando el layout no alcanzó a fijar el idioma, y
 * esa llamada vuelve dinámico todo el árbol de `[locale]`. `useLocale` lee
 * el provider del layout, que ya es estático.
 *
 * Las URLs que no casan con ninguna página no llegan aquí. Las responde
 * `app/[locale]/[...rest]/route.ts` con status 404 y HTML propio, para no
 * lanzar `notFound()` —en Next 16.4 eso sirve el shell vacío
 * `__next_error__`.
 */

const COPY = {
  es: {
    title: '404',
    heading: 'Esta página no existe',
    lead: 'El enlace está roto o la URL cambió de lugar. Si llegaste desde Google, avísame y la redirijo: una 404 indexada es un error mío, no tuyo.',
    review: 'Pide tu revisión gratis',
    home: 'Ir al inicio',
    other: 'Otras páginas',
    report: 'reportar el enlace roto',
  },
  en: {
    title: '404',
    heading: "This page doesn't exist",
    lead: "The link is broken, or the URL moved. If you got here from Google, tell me and I'll redirect it: an indexed 404 is my bug, not yours.",
    review: 'Pide tu revisión gratis',
    home: 'Go to homepage',
    other: 'Other pages',
    report: 'report the broken link',
  },
} as const

type Exit = { href: StaticPathname; label: string }

/** Accesos directos a los cuatro servicios: lo útil de una 404. */
const SERVICES: { href: StaticPathname; label: [string, string]; note: [string, string] }[] = [
  { href: '/desarrollo-web', label: ['Desarrollo web', 'Web development'], note: ['Portales y sistemas a la medida', 'Portals and custom systems'] },
  { href: '/automatizacion-ia', label: ['Automatización con IA', 'AI automation'], note: ['Flujos, integraciones e IA', 'Workflows, integrations and AI'] },
  { href: '/dashboards', label: ['Dashboards', 'Dashboards'], note: ['Las cifras del negocio en una pantalla', 'Business figures on one screen'] },
  { href: '/seo-tecnico', label: ['SEO técnico', 'Technical SEO'], note: ['Que Google encuentre lo que vendes', 'Get found on Google'] },
]

export default function LocaleNotFound() {
  const locale = useLocale()
  const en = locale === 'en'
  const t = COPY[en ? 'en' : 'es']
  const tn = useTranslations('nav')

  const review = !en && isRevisionOpen()
  const primary: Exit = en
    ? { href: '/', label: t.home }
    : review
      ? { href: '/revision-ficha-google', label: t.review }
      : { href: '/', label: t.home }
  const secondary: Exit = en
    ? { href: '/contacto', label: tn('contact') }
    : review
      ? { href: '/', label: t.home }
      : { href: '/contacto', label: tn('contact') }

  const links: Exit[] = en
    ? [{ href: '/servicios', label: tn('services') }]
    : [
        { href: '/servicios', label: tn('services') },
        { href: '/blog', label: tn('blog') },
        ...(review
          ? [{ href: '/contacto' as const, label: tn('contact') }]
          : []),
      ]

  return (
    <div
      className="grid"
      style={{ gridTemplateColumns: 'var(--tape-w) minmax(0,1fr)' }}
    >
      <Rail />
      <div className="min-w-0">
        <section className="hero-in ed-404 px-(--gutter) pt-12 pb-16 sm:px-10 sm:pt-16 lg:py-20">
          <div className="min-w-0">
            <p className="stamp">{t.title}</p>
            <h1 className="mt-6 max-w-[18ch] text-hero text-ink">
              {t.heading}
            </h1>
            <p className="ed-voice ed-404-voice">
              {en
                ? 'The first version, at no cost.'
                : 'La primera versión, sin costo.'}
            </p>
            <p className="mt-8 max-w-[52ch] font-human text-lead text-ink-muted sm:mt-10">
              {t.lead}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
              <Link className="btn-primary" href={primary.href}>
                {primary.label}
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <Link className="btn-secondary" href={secondary.href}>
                {secondary.label}
              </Link>
            </div>
            <nav aria-label={t.other} className="mt-6 flex flex-wrap gap-x-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  className="link-stylus inline-flex min-h-11 items-center"
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
              <a
                className="link-stylus inline-flex min-h-11 items-center"
                href={`mailto:${NAP.email}`}
              >
                {t.report}
              </a>
            </nav>
          </div>
          <figure className="ed-404-photo">
            <span className="ed-photo-frame">
              <Photo
                k="cierre-escritorio"
                en={en}
                decorative
                sizes="(min-width: 860px) 36rem, 92vw"
              />
            </span>
            <figcaption>
              {en ? 'Example interface' : 'Interfaz de ejemplo'}
            </figcaption>
          </figure>
          <section className="r5-404-svc" aria-labelledby="svc-404">
            <h2 id="svc-404">
              {en ? 'Or go straight to a service' : 'O ve directo a un servicio'}
            </h2>
            <ul>
              {SERVICES.map((svc) => (
                <li key={svc.href}>
                  <Link href={svc.href}>
                    <strong>{svc.label[en ? 1 : 0]}</strong>
                    <span>{svc.note[en ? 1 : 0]}</span>
                    <i aria-hidden="true">→</i>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </section>
      </div>
    </div>
  )
}
