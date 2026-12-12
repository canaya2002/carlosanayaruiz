import { sendGAEvent, sendGTMEvent } from '@next/third-parties/google'

export { GA_ID, GTM_ID } from '@/lib/measure-ids'

type Params = Record<string, string | number | boolean | undefined>

/**
 * One event, two pipes. `sendGTMEvent` pushes the object GTM reads.
 * `sendGAEvent` pushes the gtag command GA4 reads. The container is empty,
 * so the gtag command is what actually records the hit.
 */
export function track(event: string, params: Params = {}) {
  const clean = Object.fromEntries(
    Object.entries(params).filter((entry) => entry[1] !== undefined)
  )
  sendGTMEvent({ event, ...clean })
  sendGAEvent('event', event, clean)
}
