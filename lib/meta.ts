import { advertisingAllowed, isDryRun } from '@/lib/measure-gate'

type FbqParams = Record<string, string | number | boolean>

type FbqFn = (...args: unknown[]) => void

type FbqWindow = Window & { fbq?: FbqFn }

/**
 * Events queued before the base snippet executes (afterInteractive).
 * Once the snippet runs, window.fbq is a stub queue that replays calls
 * when fbevents.js loads, so we only cover the window before that.
 */
const pending: Array<{ event: string; params?: FbqParams }> = []
let polling = false

function flushPending(fbq: FbqFn) {
  if (!advertisingAllowed() || isDryRun()) {
    pending.length = 0
    return
  }
  while (pending.length > 0) {
    const item = pending.shift()!
    if (item.params) fbq('track', item.event, item.params)
    else fbq('track', item.event)
  }
}

function schedulePoll(deadline: number) {
  if (polling) return
  polling = true
  const check = () => {
    const fbq = (window as FbqWindow).fbq
    if (typeof fbq === 'function') {
      polling = false
      flushPending(fbq)
      return
    }
    if (Date.now() > deadline) {
      pending.length = 0
      polling = false
      return
    }
    setTimeout(check, 200)
  }
  setTimeout(check, 200)
}

/**
 * Fire a Meta Pixel (CAR_Web_Pixel) standard event. Safe to call before the
 * base snippet loads: events are queued and flushed once window.fbq exists.
 * No-ops when advertising consent is missing or in dry-run mode, same gate as
 * GA4/GTM and the TikTok Pixel.
 */
export function fbqTrack(event: string, params?: FbqParams): void {
  if (typeof window === 'undefined' || !advertisingAllowed() || isDryRun()) return
  const fbq = (window as FbqWindow).fbq
  if (typeof fbq === 'function') {
    if (params) fbq('track', event, params)
    else fbq('track', event)
    return
  }
  pending.push({ event, params })
  schedulePoll(Date.now() + 10_000)
}
