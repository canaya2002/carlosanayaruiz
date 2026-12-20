'use client'

import { AnimatedCount } from '@/components/motion/animated-count'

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
        <AnimatedCount target={projectCount} />{' '}
        {en ? 'projects' : 'proyectos'}
      </strong>
      <span aria-hidden="true"> · </span>
      <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
        <AnimatedCount target={companyCount} />{' '}
        {en ? 'companies' : 'empresas'}
      </strong>
    </p>
  )
}
