import { AcmeMark, AvStack, Toast } from '@/components/acme/acme'

/**
 * Ronda 10: tarjeta oscura de cierre con un ejemplo ficticio (Distribuidora del Bajío):
 * avance de la primera versión en 5 días y avisos que entran y salen solos.
 * Decorativa: aria-hidden, sin botones, y quieta con prefers-reduced-motion.
 */
export function FinishDeck({ en }: { en: boolean }) {
  const days = en ? ['Call', 'Process', 'Build', 'Tune', 'Open'] : ['Llamada', 'Proceso', 'Construcción', 'Ajustes', 'Abrir']
  return (
    <div className="r10-cta-deck" aria-hidden="true">
      <div className="r10-fin r9-spot">
        <div className="r10-fin-head">
          <AcmeMark size={22} />
          <span>
            <b>{en ? 'First version' : 'Primera versión'}</b>
            <small>Distribuidora del Bajío · {en ? 'example' : 'ejemplo'}</small>
          </span>
          <AvStack ids={['ana', 'diego', 'valeria']} size={20} />
        </div>
        <ol className="r10-fin-days">
          {days.map((d, i) => (
            <li key={d} style={{ ['--i' as string]: i } as React.CSSProperties}>
              <i />
              <small>{d}</small>
            </li>
          ))}
        </ol>
        <div className="r10-fin-bar"><i /></div>
        <p className="r10-fin-foot">
          <span>{en ? 'Day 5' : 'Día 5'}</span>
          <b>{en ? 'Ready to open' : 'Lista para abrir'}</b>
        </p>
      </div>
      <Toast
        className="r10-cta-toast"
        t={{ who: 'ana', title: en ? 'First version ready' : 'Primera versión lista', sub: en ? 'Distribuidora del Bajío · example' : 'Distribuidora del Bajío · ejemplo' }}
      />
      <Toast
        className="r10-cta-toast"
        delay={4}
        t={{ icon: 'spark', title: en ? 'Closed price, in writing' : 'Precio cerrado, por escrito', sub: en ? 'Only if it is useful' : 'Solo si te sirve' }}
      />
    </div>
  )
}
