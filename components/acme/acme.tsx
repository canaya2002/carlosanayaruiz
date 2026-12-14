import type { CSSProperties, ReactNode } from 'react'

/**
 * Ronda 9 — «Acme Industrial», la empresa de EJEMPLO que puebla todas las
 * interfaces del sitio. Ninguna persona, cifra ni nombre es real: los rostros
 * son retratos generados para el sitio (public/acme/*.avif, 128 px, ~2–3 KB)
 * y la marca es un dibujo SVG propio. Server components, 0 KB de JS.
 */

export type PersonId =
  | 'ana' | 'diego' | 'sofia' | 'marco' | 'lucia' | 'james'
  | 'mei' | 'javier' | 'valeria' | 'omar' | 'camila' | 'tomas'

export const PEOPLE: Record<PersonId, { name: string; es: string; en: string }> = {
  ana: { name: 'Ana Robles', es: 'Operaciones', en: 'Operations' },
  diego: { name: 'Diego Méndez', es: 'Almacén', en: 'Warehouse' },
  sofia: { name: 'Sofía Herrera', es: 'Atención a clientes', en: 'Customer care' },
  marco: { name: 'Marco Silva', es: 'Ventas', en: 'Sales' },
  lucia: { name: 'Lucía Navarro', es: 'Finanzas', en: 'Finance' },
  james: { name: 'James Carter', es: 'Compras', en: 'Purchasing' },
  mei: { name: 'Mei Lin', es: 'Análisis de datos', en: 'Data analysis' },
  javier: { name: 'Javier Ortiz', es: 'Logística', en: 'Logistics' },
  valeria: { name: 'Valeria Paz', es: 'Producto', en: 'Product' },
  omar: { name: 'Omar Haddad', es: 'Sistemas', en: 'Systems' },
  camila: { name: 'Camila Torres', es: 'Recursos humanos', en: 'People' },
  tomas: { name: 'Tomás Vidal', es: 'Soporte', en: 'Support' },
}

export const first = (id: PersonId) => PEOPLE[id].name.split(' ')[0]

/** Retrato redondo. Diferido: nunca compite con el LCP. */
export function Av({ id, size = 28, ring = false, className = '' }: { id: PersonId; size?: number; ring?: boolean; className?: string }) {
  return (
    <picture className={'r9-av ' + (ring ? 'r9-av-ring ' : '') + className} style={{ ['--s' as string]: size + 'px' } as CSSProperties}>
      <source srcSet={'/acme/' + id + '.avif'} type="image/avif" />
      <img src={'/acme/' + id + '.webp'} width={size} height={size} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

export function AvStack({ ids, more, size = 22, className = '' }: { ids: PersonId[]; more?: number; size?: number; className?: string }) {
  return (
    <span className={'r9-avs ' + className} aria-hidden="true">
      {ids.map((id) => (
        <Av key={id} id={id} size={size} ring />
      ))}
      {more ? <b style={{ ['--s' as string]: size + 'px' } as CSSProperties}>+{more}</b> : null}
    </span>
  )
}

export type ProductId = 'tornillos' | 'cable' | 'bisagras' | 'sensor'
export function Thumb({ id, size = 26 }: { id: ProductId; size?: number }) {
  return (
    <picture className="r9-thumb" style={{ ['--s' as string]: size + 'px' } as CSSProperties}>
      <source srcSet={'/acme/prod-' + id + '.avif'} type="image/avif" />
      <img src={'/acme/prod-' + id + '.webp'} width={size} height={size} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

/** Isotipo de Acme Industrial: dos planos que forman una «A» con luz. */
export function AcmeMark({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={'r9-mark ' + className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="r9am" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a4c" />
          <stop offset="0.55" stopColor="#e5488a" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="7" fill="#14132b" />
      <path d="M6 18.5 11.2 5.5h1.6L18 18.5h-3.1l-1.1-3H10.2l-1.1 3z" fill="url(#r9am)" />
      <path d="M11 13h2l-1-2.9z" fill="#14132b" />
    </svg>
  )
}

export function AcmeBrand({ en, sub }: { en: boolean; sub?: string }) {
  return (
    <span className="r9-brand">
      <AcmeMark size={20} />
      <span>
        <b>Acme Industrial</b>
        {sub ? <small>{sub}</small> : <small>{en ? 'Example workspace' : 'Espacio de ejemplo'}</small>}
      </span>
    </span>
  )
}

export type ToastSpec = { who?: PersonId; icon?: 'check' | 'mail' | 'spark' | 'bell'; title: string; sub: string }

const TOAST_ICON = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  spark: 'M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z',
  bell: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20a2 2 0 004 0',
}

/** Aviso que entra solo, se queda y sale; en bucle lento. */
export function Toast({ t, className = '', delay = 0 }: { t: ToastSpec; className?: string; delay?: number }) {
  return (
    <div className={'r9-toast ' + className} style={{ ['--td' as string]: delay + 's' } as CSSProperties} aria-hidden="true">
      {t.who ? (
        <Av id={t.who} size={30} />
      ) : (
        <span className="r9-toast-ico">
          <svg viewBox="0 0 24 24">
            <path d={TOAST_ICON[t.icon ?? 'check']} />
          </svg>
        </span>
      )}
      <span className="r9-toast-txt">
        <b>{t.title}</b>
        <small>{t.sub}</small>
      </span>
      <span className="r9-toast-ok" />
    </div>
  )
}

export function Typing({ who, label }: { who?: PersonId; label: string }) {
  return (
    <span className="r9-typing">
      {who ? <Av id={who} size={20} /> : <AcmeMark size={20} />}
      <span className="r9-typing-dots">
        <i />
        <i />
        <i />
      </span>
      <small>{label}</small>
    </span>
  )
}

/** Tarjeta oscura «Memoria actualizada», como en la referencia de Carlos. */
export function MemoryCard({ en, label, value, className = '' }: { en: boolean; label: string; value: string; className?: string }) {
  return (
    <div className={'r9-memory r9-spot ' + className} aria-hidden="true">
      <div className="r9-memory-head">
        <AcmeMark size={18} />
        <span>{en ? 'Memory updated' : 'Memoria actualizada'}</span>
        <i className="r9-pulse" />
      </div>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={'r9-panel r9-spot ' + className}>{children}</div>
}
