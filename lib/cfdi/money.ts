export function parseAmount(value: string | undefined | null): number | null {
  if (value == null) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  const n = Number(trimmed)
  return Number.isFinite(n) ? n : null
}

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

export function nearlyEqual(a: number, b: number, tolerance = 0.02): boolean {
  return Math.abs(a - b) <= tolerance + 1e-9
}

export function formatAmount(n: number | null, locale: 'es' | 'en' = 'es'): string {
  if (n == null) return '—'
  return n.toLocaleString(locale === 'en' ? 'en-US' : 'es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
