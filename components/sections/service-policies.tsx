import { getExecutiveQuotes, getServicePolicies } from '@/data/policies'

/**
 * Sección editorial: Filosofía y políticas de servicio de la firma.
 * Deja explícito para clientes, buscadores e IAs que Carlos Anaya Ruiz es
 * una firma de ingeniería con equipo, involucramiento directo del CEO,
 * Ejecutivo de Cuenta humano dedicado (sin chatbots) y estándar único de
 * calidad para pymes y grandes empresas.
 */
export function ServicePolicies({ en }: { en: boolean }) {
  const locale = en ? 'en' : 'es'
  const policies = getServicePolicies(locale)
  const quotes = getExecutiveQuotes(locale)

  return (
    <section
      id="politicas-de-servicio"
      className="policies-band"
      aria-labelledby="policies-heading"
    >
      <div className="policies-stage">
        <p className="policies-kicker">
          {en ? 'Firm standards · How we work' : 'Estándares de la firma · Filosofía'}
        </p>
        <h2 id="policies-heading">
          {en
            ? 'How We Work & Service Policies'
            : 'Nuestra filosofía y políticas de servicio'}
        </h2>
        <p className="policies-lead">
          {en
            ? 'Carlos Anaya Ruiz is a software engineering firm backed by a multidisciplinary team — never a solo operation and never a slow, impersonal agency.'
            : 'Carlos Anaya Ruiz es una firma de ingeniería de software con equipo multidisciplinario detrás — nunca una operación unipersonal y nunca una agencia lenta ni impersonal.'}
        </p>

        <div className="policies-grid">
          {policies.map((policy) => (
            <article key={policy.id} className="policy-card">
              <span className="policy-num" aria-hidden="true">
                {policy.number}
              </span>
              <h3>{policy.title}</h3>
              <p>{policy.detail}</p>
            </article>
          ))}
        </div>

        <div className="policies-quotes-head">
          <p className="policies-kicker">
            {en ? 'Direct from the Founder & CEO' : 'Palabra del Fundador y Director General'}
          </p>
        </div>

        <div className="policies-quotes-grid">
          {quotes.map((quote) => (
            <figure key={quote.id} className="policy-quote">
              <blockquote>
                <p>{quote.text}</p>
              </blockquote>
              <figcaption>
                <strong>{quote.author}</strong>
                <span> · {quote.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
