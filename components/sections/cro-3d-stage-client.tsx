'use client'

import dynamic from 'next/dynamic'
import type { Cro3DStageProps } from './cro-3d-stage'

const Cro3DStageDynamic = dynamic(() => import('./cro-3d-stage'), {
  ssr: false,
  loading: () => <div className="cro-3d-loading" aria-hidden="true" />,
})

export function Cro3DStage(props: Cro3DStageProps) {
  return <Cro3DStageDynamic {...props} />
}
