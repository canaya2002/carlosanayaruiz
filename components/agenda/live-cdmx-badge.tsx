'use client'

import { useEffect, useState } from 'react'

function getCdmxTime() {
  return new Date().toLocaleTimeString('es-MX', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

interface LiveCdmxBadgeProps {
  en?: boolean
  className?: string
}

export function LiveCdmxBadge({ en, className = '' }: LiveCdmxBadgeProps) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(getCdmxTime())
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-medium text-emerald-800 shadow-sm backdrop-blur-sm ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      <span style={{ fontFamily: 'var(--face-mono, monospace)' }} className="text-xs font-medium text-emerald-700">
        {time
          ? en
            ? `CDMX ${time} · Team responds today`
            : `CDMX ${time} · Responde el equipo hoy`
          : en
            ? 'Available today'
            : 'Disponible hoy'}
      </span>
    </div>
  )
}
