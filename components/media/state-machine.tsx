'use client'

import { useState } from 'react'

export type MachineId = 'distribuidoras' | 'manufactura' | 'despachos' | 'aliados'

const MACHINES: Record<
  MachineId,
  { es: string; en: string; steps: { es: string; en: string }[] }
> = {
  distribuidoras: {
    es: 'Distribuidoras',
    en: 'Distributors',
    steps: [
      { es: 'Pedido B2B', en: 'B2B order' },
      { es: 'Validación de crédito', en: 'Credit check' },
      { es: 'CONTPAQi / Aspel / SAP', en: 'CONTPAQi / Aspel / SAP' },
      { es: 'Timbrado CFDI 4.0', en: 'CFDI 4.0 stamping' },
    ],
  },
  manufactura: {
    es: 'Manufactura',
    en: 'Manufacturing',
    steps: [
      { es: 'Explosión BOM', en: 'BOM explosion' },
      { es: 'Control de merma', en: 'Scrap control' },
      { es: 'Costeo real', en: 'Actual costing' },
      { es: 'Orden a planta', en: 'Plant order' },
    ],
  },
  despachos: {
    es: 'Despachos contables',
    en: 'Accounting firms',
    steps: [
      { es: 'Carga masiva XML', en: 'Bulk XML load' },
      { es: 'Detector PAC MAS0810247C0', en: 'PAC detector MAS0810247C0' },
      { es: 'Conciliación', en: 'Reconciliation' },
      { es: 'Póliza', en: 'Journal entry' },
    ],
  },
  aliados: {
    es: 'Aliados',
    en: 'Partners',
    steps: [
      { es: 'Deal Registration', en: 'Deal registration' },
      { es: 'Co-venta sandbox', en: 'Co-sell sandbox' },
      { es: 'Firma NOM-151', en: 'NOM-151 signature' },
      { es: 'Pago SPEI a 5 días', en: 'SPEI payment in 5 days' },
    ],
  },
}

export function StateMachine({ id, en }: { id: MachineId; en: boolean }) {
  const machine = MACHINES[id]
  const [active, setActive] = useState(0)
  const step = machine.steps[active]

  return (
    <section className="state-machine" aria-labelledby={`machine-${id}`}>
      <p className="stamp">{en ? machine.en : machine.es}</p>
      <h2 id={`machine-${id}`}>{en ? 'Operating states' : 'Estados de la operación'}</h2>
      <ol className="state-machine-steps">
        {machine.steps.map((item, index) => (
          <li key={item.es}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              {en ? item.en : item.es}
            </button>
          </li>
        ))}
      </ol>
      <p className="state-machine-now" aria-live="polite">
        {en ? 'Selected state' : 'Estado seleccionado'}: {en ? step.en : step.es}
      </p>
    </section>
  )
}
