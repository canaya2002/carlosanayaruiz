'use client'

import { useEffect } from 'react'

/** Marca el documento cuando React ya hidrató. La gate falla si no aparece. */
export function HydrationMark() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true'
  }, [])
  return null
}
