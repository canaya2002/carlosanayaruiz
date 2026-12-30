'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { getAttribution } from '@/components/analytics/attribution'
import { withSessionUtm } from '@/lib/diagnostic-utm'

const noop = () => () => {}

/** Las UTM en texto plano: una cadena es estable entre lecturas, un objeto no. */
export function useDiagnosticUtm(content: string): Record<string, string> {
  const query = useSyncExternalStore(
    noop,
    () => new URLSearchParams(withSessionUtm(content, getAttribution())).toString(),
    () => new URLSearchParams(withSessionUtm(content, {})).toString()
  )
  return Object.fromEntries(new URLSearchParams(query))
}

/** Enlace a /diagnostico con UTM limpias que respetan el origen de la visita. */
export function DiagnosticLink({
  content,
  className,
  children,
}: {
  content: string
  className?: string
  children: ReactNode
}) {
  const query = useDiagnosticUtm(content)
  return (
    <Link prefetch={false} className={className} href={{ pathname: '/diagnostico', query }}>
      {children}
    </Link>
  )
}
