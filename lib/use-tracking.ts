'use client'

import { useEffect, useState } from 'react'
import { TRACKING_CHANGE, trackingConsented } from '@/lib/tracking-pref'
import { advertisingAllowed, isDryRun, measurementAllowed } from '@/lib/measure-gate'

export function useTracking(vercel = false): boolean {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const sync = () => {
      setOn(vercel ? trackingConsented() : measurementAllowed() && !isDryRun())
    }
    sync()
    window.addEventListener(TRACKING_CHANGE, sync)
    return () => window.removeEventListener(TRACKING_CHANGE, sync)
  }, [vercel])
  return on
}

export function useAdvertisingTracking(): boolean {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const sync = () => {
      setOn(advertisingAllowed() && !isDryRun())
    }
    sync()
    window.addEventListener(TRACKING_CHANGE, sync)
    return () => window.removeEventListener(TRACKING_CHANGE, sync)
  }, [])
  return on
}
