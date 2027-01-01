/**
 * Cifra real, servida en el HTML. Un buscador, un lector de pantalla y una
 * visita sin JavaScript leen el valor final. No hay conteo: el componente
 * anterior hidrataba, ponía 0 y animaba con rAF; si el timestamp del frame
 * quedaba detrás de `performance.now()`, el progreso salía negativo y Google
 * indexó «-305 proyectos» y «USD -1142K».
 */
export function Count({
  value,
  prefix = '',
  suffix = '',
  className = '',
}: {
  value: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const safe = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0
  return (
    <span className={`r5-count ${className}`} style={{ minWidth: `${String(safe).length}ch` }}>
      {prefix}
      {safe}
      {suffix}
    </span>
  )
}
