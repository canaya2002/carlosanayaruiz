import { AgendaCta } from '@/components/agenda-cta'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { InkArt } from '@/components/visuals/renders'
import { FinishDeck } from '@/components/acme/finish-deck'
import type { Locale } from '@/data/types'

/** Closing band for every page that is not the home. The home already has one. */
export function RouteFinish({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section className="route-finish page-ink">
      <InkArt />
      <FinishDeck en={en} />
      <div className="page-ink-copy">
        <p className="ink-line">{en ? 'The first version, at no cost.' : 'La primera versión, sin costo.'}</p>
        <p>
          {en
            ? 'A portal, an internal tool, or an automation. You can open it before anyone pays.'
            : 'Un portal, una herramienta interna o una automatización. La puedes abrir antes de que nadie pague.'}
        </p>
        <div className="wa-row">
          <AgendaCta className="btn-primary" location="route-finish">
            {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </AgendaCta>
          <WhatsAppCta placement="route-finish" variant="ink" />
        </div>
      </div>
    </section>
  )
}
