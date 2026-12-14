'use client'

import { usePathname } from 'next/navigation'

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
 * The palette selectors read `data-vibe-id` from this node through the
 * sibling combinator (`.vibe-canvas[data-vibe-id] ~ .vibe-root …`).
 *
 * It used to be mirrored onto `<html data-vibe>` in a layout effect, with
 * `html:has([data-vibe-id])` as the pre-hydration fallback. Both were costly:
 * `:has()` on the root is re-evaluated on DOM mutations anywhere in the
 * document, and flipping an attribute on `<html>` during hydration forced a
 * full-document style recalc right after first paint.
 *
 * The full-viewport shader is not mounted: it was the violet field
 * behind every section, and it ran a paint loop on the home page.
 */
export function VibeStage() {
  const path = usePathname() || '/'
  const vibe = RULES.find(([re]) => re.test(path))?.[1] ?? 'home'

  return <div className="vibe-canvas" data-vibe-id={vibe} hidden />
}
