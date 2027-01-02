'use client'

import { ScrollSequence } from '@/components/media/scroll-sequence'
import { Showreel } from '@/components/media/showreel'
import { ModelViewer } from '@/components/media/model-viewer'

export function HomeMedia({ en }: { en: boolean }) {
  return (
    <>
      <ScrollSequence en={en} />
      <Showreel en={en} />
      <section className="model-pair" aria-label={en ? 'System models' : 'Modelos del sistema'}>
        <ModelViewer
          src="/3d/models/sistema-modular-erp.glb"
          label={en ? 'Modular ERP model' : 'Modelo de ERP modular'}
        />
        <ModelViewer
          src="/3d/models/arquitectura-flujo-ia.glb"
          label={en ? 'AI flow architecture' : 'Arquitectura de flujo de IA'}
        />
      </section>
    </>
  )
}
