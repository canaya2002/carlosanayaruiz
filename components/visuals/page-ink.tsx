import type { ReactNode } from 'react'
import { InkArt } from '@/components/visuals/renders'
import type { UiKind } from '@/components/visuals/product-ui'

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
      <InkArt />
      <div className="page-ink-copy">
        <h2>{title}</h2>
        <p>{body}</p>
        {action}
      </div>
    </section>
  )
}
