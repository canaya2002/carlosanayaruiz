import type { ReactNode } from 'react'
import { InkArt } from '@/components/visuals/renders'
import type { PhotoKey } from '@/data/photos'
import { Visual, type VisualKind } from '@/components/visuals/scenes'

const INK_SCENE: Record<'seo' | 'portal' | 'flow' | 'board', VisualKind> = {
  seo: 'lighthouse',
  portal: 'portal-orders',
  flow: 'pipeline-invoices',
  board: 'kpi-ops',
}
type UiKind = 'seo' | 'portal' | 'flow' | 'board'

/** Cada banda interna con su propia foto: el cierre de la página ya usa la de noche. */
const INK_PHOTO: Record<UiKind, PhotoKey> = {
  seo: 'story-seo',
  portal: 'caso-envios',
  flow: 'caso-facturas',
  board: 'practica-equipo',
}

export function PageInk({
  title,
  body,
  en,
  kind,
  action,
}: {
  title: string
  body: string
  en: boolean
  kind: UiKind
  action: ReactNode
}) {
  return (
    <section className="page-ink" data-ui={kind} data-lang={en ? 'en' : 'es'}>
      <InkArt photo={INK_PHOTO[kind]} />
      <div className="v8-ink-float r8-tilt" aria-hidden="true">
        <Visual kind={INK_SCENE[kind]} en={en} compact />
      </div>
      <div className="page-ink-copy">
        <h2>{title}</h2>
        <p>{body}</p>
        {action}
      </div>
    </section>
  )
}
