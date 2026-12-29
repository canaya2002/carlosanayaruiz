import { routing, type Locale } from '@/i18n/routing'
import { SITE_CONFIG } from '@/lib/constants'
import { bookSlug, isBookSlug } from '@/data/books'

/**
 * Every public path in both languages. Dynamic segments (`[slug]`) cover
 * project pages, demos and blog posts. The language switch and hreflang
 * both read this table, so they cannot disagree.
 */
type Row = { es: string; en: string }

function rows(): Row[] {
  return Object.values(routing.pathnames).map((value) => {
    if (typeof value === 'string') return { es: value, en: value }
    return { es: value.es, en: value.en }
  })
}

function segments(path: string): string[] {
  return path.split('/').filter(Boolean)
}

function match(template: string, path: string): Record<string, string> | null {
  const left = segments(template === '/' ? '' : template)
  const right = segments(path === '/' ? '' : path)
  if (left.length !== right.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < left.length; i++) {
    const token = left[i]
    if (token.startsWith('[') && token.endsWith(']')) {
      params[token.slice(1, -1)] = decodeURIComponent(right[i])
    } else if (token !== right[i]) {
      return null
    }
  }
  return params
}

function fill(template: string, params: Record<string, string>): string {
  if (template === '/') return ''
  return template.replace(/\[(.+?)\]/g, (_, key: string) => params[key] ?? '')
}

/** Strip `/es` or `/en` and a trailing slash. `/en/books` → `/books`. */
export function barePath(fullPath: string): string {
  const path = fullPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/'
  const stripped = path.replace(/^\/(es|en)(?=\/|$)/, '') || '/'
  return stripped
}

/**
 * The other language's URL for this path, including the locale prefix.
 * Unknown paths fall back to that language's home, never to a random page.
 */
export function counterpart(fullPath: string, target: Locale): string {
  const bare = barePath(fullPath)
  const list = rows().sort(
    (a, b) => segments(b.es).length - segments(a.es).length
  )
  for (const row of list) {
    for (const locale of ['es', 'en'] as const) {
      const params = match(row[locale], bare)
      if (!params) continue
      if (row.es === '/libros/[slug]' && isBookSlug(params.slug)) {
        params.slug = bookSlug(target)
      }
      const next = fill(row[target], params)
      return `/${target}${next}`
    }
  }
  return `/${target}`
}

/** Absolute hreflang cluster for the page the visitor is on. */
export function hreflangCluster(fullPath: string): Record<string, string> {
  const es = `${SITE_CONFIG.url}${counterpart(fullPath, 'es')}`
  const en = `${SITE_CONFIG.url}${counterpart(fullPath, 'en')}`
  return { es, en, 'x-default': es }
}
