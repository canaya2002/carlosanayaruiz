import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import type { CaseProject } from '@/data/case-register'
import { projectAnchor } from '@/data/case-register'
import type { StaticPathname } from '@/i18n/routing'

/** Sectores del registro que tienen página de industria. */
const INDUSTRY_FOR_SECTOR: Record<string, StaticPathname> = {
  Salud: '/salud',
  Health: '/salud',
  Logística: '/logistica',
  Logistics: '/logistica',
  'Logística de envíos': '/logistica',
  'Shipping logistics': '/logistica',
  'Logística multitransportista': '/logistica',
  'Multi-carrier logistics': '/logistica',
  Legal: '/servicios-profesionales',
  'Consultoría TI': '/servicios-profesionales',
  'IT consulting': '/servicios-profesionales',
  'Software contable': '/servicios-profesionales',
  'Accounting software': '/servicios-profesionales',
  'Retail B2B': '/distribuidores',
  'B2B retail': '/distribuidores',
  'Comercio exterior': '/distribuidores',
  'Foreign trade': '/distribuidores',
  'Seguimiento de una obra': '/construccion',
  'Construction project tracker': '/construccion',
}

export function ProjectSheet({
  project,
  en,
}: {
  project: CaseProject
  en: boolean
}) {
  const text = en
    ? {
        sector: project.sector.en,
        problem: project.problem.en,
        built: project.built.en,
        deliverables: project.deliverables.en,
        outcome: project.outcome.en,
        role: project.role.en,
        duration: project.duration.en,
        problemLabel: 'Problem',
        builtLabel: 'What I built',
        deliverLabel: 'Deliverables',
        stackLabel: 'Stack',
        outcomeLabel: 'Outcome',
        roleLabel: 'Role',
        durationLabel: 'Duration',
      }
    : {
        sector: project.sector.es,
        problem: project.problem.es,
        built: project.built.es,
        deliverables: project.deliverables.es,
        outcome: project.outcome.es,
        role: project.role.es,
        duration: project.duration.es,
        problemLabel: 'Problema',
        builtLabel: 'Lo que construí',
        deliverLabel: 'Entregables',
        stackLabel: 'Tecnología',
        outcomeLabel: 'Resultado',
        roleLabel: 'Rol',
        durationLabel: 'Duración',
      }

  const industry = INDUSTRY_FOR_SECTOR[text.sector]
  return (
    <article className="project-sheet" id={projectAnchor(project.n)}>
      <p className="case-meta">
        <span>
          {industry ? (
            <Link href={industry}>{text.sector}</Link>
          ) : (
            text.sector
          )}
        </span>
        <span>{project.year}</span>
      </p>
      <h2>
        {text.sector}
        <span className="group-count"> {project.year}</span>
      </h2>
      <dl>
        <div>
          <dt>{text.problemLabel}</dt>
          <dd>{text.problem}</dd>
        </div>
        <div>
          <dt>{text.builtLabel}</dt>
          <dd>{text.built}</dd>
        </div>
        <div>
          <dt>{text.deliverLabel}</dt>
          <dd>
            <ul>
              {text.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>{text.stackLabel}</dt>
          <dd>{project.stack.join(' · ')}</dd>
        </div>
        <div>
          <dt>{text.outcomeLabel}</dt>
          <dd>{text.outcome}</dd>
        </div>
        <div>
          <dt>{text.roleLabel}</dt>
          <dd>{text.role}</dd>
        </div>
        <div>
          <dt>{text.durationLabel}</dt>
          <dd>{text.duration}</dd>
        </div>
      </dl>
    </article>
  )
}

export function SectorLink({
  en,
  slug,
  hash,
  children,
}: {
  en: boolean
  slug: { es: string; en: string }
  hash?: string
  children: ReactNode
}) {
  return (
    <Link
      href={{
        pathname: '/casos/[giro]',
        params: { giro: en ? slug.en : slug.es },
        ...(hash ? { hash } : {}),
      }}
    >
      {children}
    </Link>
  )
}
