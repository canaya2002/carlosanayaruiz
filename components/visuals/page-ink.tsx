import type { ReactNode } from 'react'
import { ProductUi, type UiKind } from '@/components/visuals/product-ui'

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
    <section className="page-ink">
      <div className="page-ink-copy">
        <h2>{title}</h2>
        <p>{body}</p>
        {action}
      </div>
      <div className="ink-window" aria-hidden="true">
        <ProductUi kind={kind} en={en} />
      </div>
    </section>
  )
}
