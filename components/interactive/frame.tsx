import type { ReactNode, Ref } from 'react'
import { AcmeMark, AvStack } from '@/components/acme/acme'

/**
 * El marco de toda demo: una hoja con su rótulo y la etiqueta «Ejemplo
 * ilustrativo» SIEMPRE visible. Los datos de dentro son de ejemplo y lo dice
 * el propio marco, no una nota al pie que nadie lee.
 *
 * Sin hooks a propósito: lo importan tanto componentes de servidor como de
 * cliente.
 */
export function DemoFrame({
  title,
  en,
  children,
  tools,
  className = '',
  compact = false,
  frameRef,
}: {
  title: string
  en: boolean
  children: ReactNode
  /** Controles a la derecha del rótulo (periodo, ejecutar…). */
  tools?: ReactNode
  className?: string
  compact?: boolean
  /** r7: referencia para que la demo cambie sola al entrar en vista. */
  frameRef?: Ref<HTMLDivElement>
}) {
  return (
    <div ref={frameRef} className={`r5-demo ${compact ? 'r5-demo-compact' : ''} ${className}`} data-tilt="soft">
      <div className="r5-demo-bar">
        <p className="r5-demo-title">
          <span className="r5-demo-tag r9-demo-tag">
            <AcmeMark size={16} />
            {en ? 'Distribuidora del Bajío · Example interface' : 'Distribuidora del Bajío · Interfaz de ejemplo'}
          </span>
          <span>{title}</span>
        </p>
        <span className="r9-demo-live" aria-hidden="true">
          <AvStack ids={['ana', 'mei', 'diego']} size={22} />
          <small>
            <i />
            {en ? '3 online' : '3 en línea'}
          </small>
        </span>
        {tools ? <div className="r5-demo-tools">{tools}</div> : null}
      </div>
      <div className="r5-demo-body">{children}</div>
    </div>
  )
}
