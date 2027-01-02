import '@/app/navy.css'
import type { ReactNode } from 'react'
import { AgendaCta } from '@/components/agenda-cta'
import { DiagnosticLink } from '@/components/sections/diagnostic-link'
import { generateBreadcrumbSchema, generateWebPageSchema, type JsonLdNode } from '@/lib/schema'
import { routeUrl, type RouteKey } from '@/lib/constants'
import type { Locale } from '@/data/types'

/**
 * Marco de prensa, manifiesto, glosario y calculadora: grafo JSON-LD, portada
 * azul marino y cierre propio. Los bloques globales del layout se apagan en
 * lib/cro-paths.ts y en navy.css.
 */
export function NavyPage({
  locale,
  route,
  name,
  description,
  title,
  lead,
  actions,
  aside,
  asideClass = '',
  nodes = [],
  close,
  children,
}: {
  locale: Locale
  route: RouteKey
  name: string
  description: string
  title: string
  lead: string
  actions?: ReactNode
  aside: ReactNode
  asideClass?: string
  nodes?: JsonLdNode[]
  close: { title: string; body: string }
  children: ReactNode
}) {
  const en = locale === 'en'
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema({ locale, route, name, description, hasBreadcrumb: true }),
      generateBreadcrumbSchema(
        [
          { name: en ? 'Home' : 'Inicio', route: 'home' },
          { name, route },
        ],
        locale,
        routeUrl(route, locale)
      ),
      ...nodes,
    ],
  }
  return (
    <div className="nv nv-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
      />
      <section className="nv-hero nv-dark">
        <div className={`nv-wrap nv-hero-grid ${asideClass}`}>
          <div className="nv-hero-copy">
            <h1>{title}</h1>
            <p className="nv-lead">{lead}</p>
            {actions ? <div className="nv-actions">{actions}</div> : null}
          </div>
          {aside}
        </div>
      </section>
      {children}
      <section className="nv-section nv-dark" aria-labelledby="nv-close-title">
        <div className="nv-wrap nv-split nv-close">
          <h2 id="nv-close-title" className="nv-h2">{close.title}</h2>
          <div>
            <p className="nv-body">{close.body}</p>
            <div className="nv-actions">
              <AgendaCta className="btn-primary" location={`${route}-close`}>
                {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </AgendaCta>
              <DiagnosticLink className="nv-link" content={`${route}-close`}>
                {en ? 'Take the diagnostic' : 'Hacer el diagnóstico'}
              </DiagnosticLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
