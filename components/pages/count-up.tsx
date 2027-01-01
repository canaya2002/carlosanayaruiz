/**
 * Cifra real en el HTML servido. El conteo al entrar en vista se retiró:
 * resetear a 0 y animar con rAF dejó cifras negativas en el HTML que
 * Google ejecutó.
 */
export function CountUp({
  value,
  suffix = '',
  className,
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0
  const width = `${String(safe).length + suffix.length}ch`
  return (
    <span
      className={className}
      style={{ display: 'inline-block', minWidth: width, fontVariantNumeric: 'tabular-nums' }}
    >
      {safe}
      {suffix}
    </span>
  )
}
