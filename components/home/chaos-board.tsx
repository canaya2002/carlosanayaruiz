const TILES = [
  { id: 'wa', es: 'WhatsApp sin control', en: 'WhatsApp with no owner' },
  { id: 'xl', es: 'Excel duplicado', en: 'Duplicated Excel' },
  { id: 'erp', es: 'CONTPAQi aislado', en: 'CONTPAQi on its own' },
  { id: 'cfdi', es: 'CFDI y cobranza', en: 'CFDI and collections' },
] as const

export function ChaosBoard({ en }: { en: boolean }) {
  return (
    <section className="v6-chaos" aria-labelledby="v6-chaos-title">
      <p className="v6-kicker">{en ? '(Operation)' : '(Operación)'}</p>
      <h2 id="v6-chaos-title">{en ? 'From operational chaos to a system' : 'Del caos operativo al sistema'}</h2>
      <ol className="v6-tiles">
        {TILES.map((tile) => (
          <li key={tile.id} className="v6-tile">
            {en ? tile.en : tile.es}
          </li>
        ))}
      </ol>
      <ol className="v6-arch">
        <li>{en ? 'Intake' : 'Entrada'}</li>
        <li>{en ? 'Rules' : 'Reglas'}</li>
        <li>ERP</li>
        <li>CFDI</li>
      </ol>
    </section>
  )
}
