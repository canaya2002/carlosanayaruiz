'use client'

import { Suspense, use, useSyncExternalStore, type ReactNode } from 'react'

/**
 * Hidratación diferida para bloques bajo el pliegue, sin tocar el HTML.
 *
 * El servidor pinta el bloque completo, igual que siempre: SEO, lectura sin
 * JS y `content-visibility` no cambian. Lo que se difiere es el trabajo de
 * React en el cliente: mientras el bloque esté lejos del viewport, su límite
 * de Suspense queda «deshidratado» (el HTML del servidor, intacto y visible)
 * y React no recorre ni uno de sus nodos. Medido en /es: la hidratación
 * recorría ~2 100 nodos al cargar y ~1 600 eran de bloques que nadie veía.
 *
 * Se abre con lo primero que ocurra:
 *   1. el bloque se acerca al viewport (IntersectionObserver, 600 px de
 *      margen) → se hidrata en tiempo ocioso (`requestIdleCallback`);
 *   2. el usuario lo toca, lo enfoca o pulsa una tecla dentro → se abre en
 *      ESE MISMO evento, antes de que React lo procese, para que la
 *      hidratación selectiva lo resuelva en síncrono y no se pierda el clic.
 *
 * Solo actúa durante la hidratación inicial. En una navegación de cliente el
 * bloque se monta normal (`useSyncExternalStore` distingue los dos casos).
 */
type Thenable = Promise<void> & { status?: string; value?: undefined }
type Gate = { promise: Thenable; opened: boolean; open: () => void }

const gates = new Map<string, Gate>()
const INTERACTIONS = ['pointerdown', 'keydown', 'focusin', 'touchstart'] as const

function gateFor(target: string): Gate {
  const existing = gates.get(target)
  if (existing) return existing

  let resolve!: () => void
  const promise = new Promise<void>((r) => (resolve = r)) as Thenable
  let io: IntersectionObserver | null = null
  let scheduled = false
  const onInteract = (event: Event) => {
    const el = document.querySelector(target)
    if (el && event.target instanceof Node && el.contains(event.target)) gate.open()
  }
  const gate: Gate = {
    promise,
    opened: false,
    open: () => {
      if (gate.opened) return
      gate.opened = true
      // `use()` lee el estado del thenable en síncrono: así un clic que abre la
      // puerta hidrata el bloque en el mismo evento, sin esperar un microtask.
      promise.status = 'fulfilled'
      promise.value = undefined
      resolve()
      io?.disconnect()
      INTERACTIONS.forEach((type) => window.removeEventListener(type, onInteract, true))
    },
  }
  gates.set(target, gate)

  const el = document.querySelector(target)
  if (!el || typeof IntersectionObserver === 'undefined') {
    gate.open()
    return gate
  }
  INTERACTIONS.forEach((type) => window.addEventListener(type, onInteract, { capture: true, passive: true }))
  io = new IntersectionObserver(
    (entries) => {
      if (scheduled || !entries.some((entry) => entry.isIntersecting)) return
      scheduled = true
      if (window.requestIdleCallback) window.requestIdleCallback(gate.open, { timeout: 500 })
      else window.setTimeout(gate.open, 50)
    },
    { rootMargin: '600px 0px' }
  )
  io.observe(el)
  return gate
}

const noop = () => () => {}

function Wait({ target, children }: { target: string; children: ReactNode }) {
  // true SOLO mientras React hidrata HTML del servidor.
  const hydrating = useSyncExternalStore(
    noop,
    () => false,
    () => true
  )
  if (hydrating && typeof window !== 'undefined') {
    const gate = gateFor(target)
    if (!gate.opened) use(gate.promise as Promise<void>)
  }
  return children
}

/** `target`: selector ÚNICO del elemento raíz del bloque (lo que se observa). */
export function HydrateNear({ target, children }: { target: string; children: ReactNode }) {
  return (
    <Suspense>
      <Wait target={target}>{children}</Wait>
    </Suspense>
  )
}
