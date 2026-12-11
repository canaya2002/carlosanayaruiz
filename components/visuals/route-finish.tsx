import { AgendaCta } from '@/components/agenda-cta'
import { ProductUi } from '@/components/visuals/product-ui'
import type { Locale } from '@/data/types'

/** Closing band for every page that is not the home. The home already has one. */
export function RouteFinish({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section className="route-finish page-ink">
      <div className="page-ink-copy">
        <h2>{en ? 'The first version, at no cost.' : 'La primera versión, sin costo.'}</h2>
        <p>
          {en
            ? 'A portal, an internal tool, or an automation. You can open it before anyone pays.'
            : 'Un portal, una herramienta interna o una automatización. La puedes abrir antes de que nadie pague.'}
        </p>
        <AgendaCta className="btn-primary" location="route-finish">
          {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
          <span className="btn-arrow" aria-hidden="true">→</span>
        </AgendaCta>
      </div>
      <div className="ink-window" aria-hidden="true">
        <ProductUi kind="flow" en={en} />
      </div>
    </section>
  )
}
