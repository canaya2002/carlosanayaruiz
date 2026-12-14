import type { ReactNode } from 'react'
import { HydrateNear } from '@/components/motion/hydrate-near'
import { Demo, type DemoKind } from './demo'
import { Tilt } from './tilt'

/**
 * La sección «Pruébalo» de una página interna: rótulo, título, una línea de
 * contexto y la demo. Se hidrata al acercarse (el HTML servido ya trae la
 * demo completa en su estado inicial), así que no suma trabajo a la carga ni
 * toca el LCP de la cabecera.
 */
export function DemoSection({
  id,
  kind,
  en,
  title,
  lead,
  aside,
  className = '',
}: {
  /** Ancla ÚNICA en la página: también es el selector de `HydrateNear`. */
  id: string
  kind: DemoKind
  en: boolean
  title: string
  lead: string
  /** Lo que va debajo de la demo (por ejemplo, un enlace o una nota). */
  aside?: ReactNode
  className?: string
}) {
  return (
    <HydrateNear target={`#${id}`}>
      <section
        id={id}
        className={`r5-demo-section border-t border-hairline px-(--gutter) pb-24 pt-14 sm:px-10 ${className}`}
        aria-labelledby={`${id}-title`}
      >
        <div className="r5-demo-copy r5-rise">
          <p className="stamp">{en ? 'Try it' : 'Pruébalo'}</p>
          <h2 id={`${id}-title`} className="mt-5 max-w-[18ch] text-d1 text-ink">
            {title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-lead text-ink-muted">{lead}</p>
          {aside ? <div className="mt-8">{aside}</div> : null}
        </div>
        <div className="r5-demo-stage r5-rise">
          <Demo kind={kind} en={en} />
        </div>
        <Tilt />
      </section>
    </HydrateNear>
  )
}
