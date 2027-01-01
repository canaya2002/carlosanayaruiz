import { Link } from '@/i18n/navigation'

const ITEMS = [
  {
    href: '/soluciones/automatizacion-despachos-contables' as const,
    tagEs: 'Despachos · Desde $25,000 MXN',
    tagEn: 'Accounting Firms · From $25,000 MXN',
    titleEs: 'Automatización para Despachos Contables y Fiscales',
    titleEn: 'Automation for Accounting & Tax Firms',
    noteEs: 'Portal de documentos, expedientes y conciliación CFDI.',
    noteEn: 'Document portal, case files and CFDI reconciliation.',
  },
  {
    href: '/soluciones/portal-pedidos-cobranza-distribuidoras' as const,
    tagEs: 'Distribuidoras · Desde $45,000 MXN',
    tagEn: 'Distributors · From $45,000 MXN',
    titleEs: 'Portal de Pedidos B2B y Cobranza sin Cambiar ERP',
    titleEn: 'B2B Order Portal & Collections Without Changing ERP',
    noteEs: 'Conecta CONTPAQi, Aspel SAE o SAP B1 y elimina recapturas.',
    noteEn: 'Connects CONTPAQi, Aspel SAE, or SAP B1—no ERP migration.',
  },
  {
    href: '/soluciones/cotizador-produccion-manufactura' as const,
    tagEs: 'Manufactura · Desde $50,000 MXN',
    tagEn: 'Manufacturing · From $50,000 MXN',
    titleEs: 'Cotizador Técnico y Control de Producción en Planta',
    titleEn: 'Technical Quoting & Plant Production Control',
    noteEs: 'Reemplaza Excels críticos y da visibilidad en tiempo real.',
    noteEn: 'Replaces fragile Excel sheets with live floor visibility.',
  },
  {
    href: '/primera-version-5-dias' as const,
    tagEs: 'Oferta · $0 · 3 cupos al mes',
    tagEn: 'Offer · $0 · 3 slots / month',
    titleEs: 'Primera Versión Funcional en 5 Días Hábiles',
    titleEn: 'Working First Version in 5 Business Days',
    noteEs: 'Reglas, carta de alcance de 1 página, pagos 30/40/30; la propiedad intelectual del desarrollo se transfiere al cliente al liquidar el pago total, según contrato.',
    noteEn: 'Rules, 1-page scope letter, 30/40/30 milestones; the intellectual property in the development is transferred to the client upon full payment, in accordance with the contract.',
  },
]

export function CroHubStrip({ en }: { en: boolean }) {
  return (
    <section className="cro-hub-strip" aria-labelledby="cro-hub-heading">
      <div className="cro-wrap">
        <p className="cro-kicker">
          {en ? 'B2B Solutions for Mexico · Direct ROI' : 'Soluciones B2B en México · Enfoque comercial'}
        </p>
        <h2 id="cro-hub-heading" className="cro-h2">
          {en
            ? 'Specialized solutions by industry & our 5-day first version'
            : 'Soluciones por industria y primera versión en 5 días'}
        </h2>
        <div className="cro-related-grid">
          {ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="cro-related-card">
              <small>{en ? item.tagEn : item.tagEs}</small>
              <strong>{en ? item.titleEn : item.titleEs}</strong>
              <span>{en ? item.noteEn : item.noteEs}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
