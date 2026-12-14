import { Visual, type VisualKind } from '@/components/visuals/scenes'

/**
 * Ronda 8: una interfaz en código por sección en las páginas internas
 * (sobre-mi, servicios). Flota a la derecha del texto en escritorio, con
 * inclinación 3D al pasar el cursor y entrada guiada por el scroll.
 */
export function SectionScene({ kind, en }: { kind: VisualKind; en: boolean }) {
  return (
    <div className="v8-sec-scene r8-tilt" aria-hidden="true">
      <span className="v8-sec-orb" />
      <Visual kind={kind} en={en} compact />
    </div>
  )
}
