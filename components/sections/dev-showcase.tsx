import { Link } from '@/i18n/navigation'
import { DiagnosticLink } from '@/components/sections/diagnostic-link'
import { SOCIAL_LINKS } from '@/lib/constants'

/**
 * El puente entre quien programa y quien compra: curso, código público y
 * diagnóstico. `from` sale en `utm_content` y dice en qué página estaba.
 * El curso se anuncia en preparación porque todavía no abre
 * (data/teaching-courses.ts).
 */
export function DevShowcase({
  en,
  from,
  hide,
}: {
  en: boolean
  from: string
  /** La página que ya es el destino de una de las filas. */
  hide?: 'curso' | 'diagnostico'
}) {
  const row = (title: string, note: string, arrow: string) => (
    <>
      <span className="channel-id" aria-hidden="true">—</span>
      <span>
        <span className="text-d3">{title}</span>
        <span className="channel-note mt-1 block max-w-[52ch] text-sm text-ink-muted">{note}</span>
        <span className="channel-pen mt-3" aria-hidden="true" />
      </span>
      <span aria-hidden="true">{arrow}</span>
    </>
  )
  const cls = 'channel group border-hairline text-ink'
  return (
    <ul className="dev-showcase">
      {hide === 'diagnostico' ? null : (
        <li>
          <DiagnosticLink content={from} className={cls}>
            {row(
              en ? 'B2B diagnostic' : 'Diagnóstico B2B',
              en
                ? 'Four questions to decide which process to automate first in your company.'
                : 'Cuatro preguntas para decidir qué proceso de tu empresa automatizar primero.',
              '→'
            )}
          </DiagnosticLink>
        </li>
      )}
      {hide === 'curso' ? null : (
        <li>
          <Link prefetch={false} href="/cursos" className={cls}>
            {row(
              en ? 'Python and automation course' : 'Curso de Python y automatización',
              en
                ? 'In preparation. See the planned syllabus and ask to be notified.'
                : 'En preparación. Revisa el temario previsto y pide que te avise.',
              '→'
            )}
          </Link>
        </li>
      )}
      <li>
        <a href={SOCIAL_LINKS.github} target="_blank" rel="me noopener noreferrer" className={cls}>
          {row(
            'GitHub',
            en ? 'Public repositories, for your technical team to review.' : 'Repositorios públicos, para que los revise tu equipo técnico.',
            '↗'
          )}
        </a>
      </li>
      <li>
        <a href={SOCIAL_LINKS.pypi} target="_blank" rel="me noopener noreferrer" className={cls}>
          {row(
            'PyPI',
            en ? 'Python packages published under Carlos’s profile.' : 'Paquetes de Python publicados en el perfil de Carlos.',
            '↗'
          )}
        </a>
      </li>
    </ul>
  )
}
