'use client'

import dynamic from 'next/dynamic'

const ScrollSequence = dynamic(
  () => import('@/components/media/scroll-sequence').then((mod) => mod.ScrollSequence),
  { ssr: false }
)
const Showreel = dynamic(() => import('@/components/media/showreel').then((mod) => mod.Showreel), {
  ssr: false,
})
const ModelViewer = dynamic(
  () => import('@/components/media/model-viewer').then((mod) => mod.ModelViewer),
  { ssr: false }
)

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
