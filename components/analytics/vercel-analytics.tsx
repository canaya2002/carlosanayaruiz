'use client'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { useTracking } from '@/lib/use-tracking'

export function VercelAnalytics() {
  const on = useTracking(true)
  if (!on) return null
  return (
    <>
      <SpeedInsights />
      <Analytics />
    </>
  )
}
