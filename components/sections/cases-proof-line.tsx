'use client'

export function CasesProofLine({
  projectCount,
  companyCount,
  en,
}: {
  projectCount: number
  companyCount: number
  en: boolean
}) {
  return (
    <p className="proof-line">
      <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
        {projectCount} {en ? 'projects' : 'proyectos'}
      </strong>
      <span aria-hidden="true"> · </span>
      <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
        {companyCount} {en ? 'companies' : 'empresas'}
      </strong>
    </p>
  )
}
