import { advertisingAllowed, isDryRun } from '@/lib/measure-gate'

type TtqParams = Record<string, string | number | boolean>

type TtqStub = {
  track: (event: string, params?: TtqParams) => void
  [key: string]: unknown
}

type TtqWindow = Window & { ttq?: TtqStub }

/**
 * Events queued before the base script executes (afterInteractive).
 * The base code installs window.ttq as a stub queue; we only need our own
 * queue for the brief window between component mount and script execution.
 */
const pending: Array<{ event: string; params?: TtqParams }> = []
let polling = false

function flushPending(ttq: TtqStub) {
  if (!advertisingAllowed() || isDryRun()) {
    pending.length = 0
    return
  }
  while (pending.length > 0) {
    const item = pending.shift()!
    ttq.track(item.event, item.params)
  }
}

function schedulePoll(deadline: number) {
  if (polling) return
  polling = true
  const check = () => {
    const ttq = (window as TtqWindow).ttq
    if (ttq && typeof ttq.track === 'function') {
      polling = false
      flushPending(ttq)
      return
    }
    if (Date.now() > deadline) {
      // Give up — discard rather than accumulate forever.
      pending.length = 0
      polling = false
      return
    }
    setTimeout(check, 200)
  }
  setTimeout(check, 200)
}

/**
 * Fire a TikTok Pixel event. Safe to call before the base script loads:
 * events are queued and flushed once window.ttq exists.
 * No-ops when advertising consent is missing or in dry-run mode.
 */
export function ttqTrack(event: string, params?: TtqParams): void {
  if (typeof window === 'undefined' || !advertisingAllowed() || isDryRun()) return
  const ttq = (window as TtqWindow).ttq
  if (ttq && typeof ttq.track === 'function') {
    ttq.track(event, params)
    return
  }
  // Base script not yet executed — queue and poll.
  pending.push({ event, params })
  schedulePoll(Date.now() + 10_000)
}
