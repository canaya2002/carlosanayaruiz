'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'

const RULES: [RegExp, string][] = [
  [/\/(servicios|services|seo-tecnico|technical-seo|desarrollo-web|web-development|automatizacion-ia|ai-automation|dashboards)(\/|$)/, 'services'],
  [/\/(proyectos|projects|premios|awards|certificaciones|certifications|cv)(\/|$)/, 'path'],
  [/\/(sobre-mi|about)(\/|$)/, 'about'],
  [/\/(blog)(\/|$)/, 'blog'],
  [/\/(libros|books|recursos|resources)(\/|$)/, 'resources'],
  [/\/(contacto|contact|agenda)(\/|$)/, 'contact'],
  [/\/(privacidad|privacy|terminos|terms|revision-ficha-google|google-profile-review)(\/|$)/, 'legal'],
]

/**
 * The attribute stays so the palette selectors keep matching.
 * The full-viewport shader is not mounted: it was the violet field
 * behind every section, and it ran a paint loop on the home page.
 */
export function VibeStage() {
  const path = usePathname() || '/'
  const vibe = RULES.find(([re]) => re.test(path))?.[1] ?? 'home'

  useLayoutEffect(() => {
    document.documentElement.dataset.vibe = vibe
  }, [vibe])

  return <div className="vibe-canvas" data-vibe-id={vibe} hidden />
}
