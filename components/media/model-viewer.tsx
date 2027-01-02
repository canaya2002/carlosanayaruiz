'use client'

import { useEffect, useRef } from 'react'

export function ModelViewer({
  src,
  label,
}: {
  src: string
  label: string
}) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = host.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false
    let frame = 0
    let renderer: { dispose: () => void; domElement: HTMLCanvasElement } | null = null
    let ktx2: { dispose: () => void } | null = null

    const io = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      io.disconnect()
      void (async () => {
        const THREE = await import('three')
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
        const { KTX2Loader } = await import('three/examples/jsm/loaders/KTX2Loader.js')
        const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js')
        if (disposed || !host.current) return
        const width = host.current.clientWidth || 320
        const height = Math.round(width * 0.72)
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100)
        camera.position.set(0, 0.4, 3.2)
        const nextRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        nextRenderer.setSize(width, height)
        nextRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
        if ('init' in nextRenderer && typeof nextRenderer.init === 'function') {
          await nextRenderer.init()
        }
        host.current.appendChild(nextRenderer.domElement)
        renderer = nextRenderer
        scene.add(new THREE.HemisphereLight(0xf4f0e6, 0x0c2340, 1.1))
        const ktx2Loader = new KTX2Loader()
        ktx2Loader.setTranscoderPath('/basis/')
        ktx2Loader.detectSupport(nextRenderer)
        ktx2 = ktx2Loader
        const loader = new GLTFLoader()
        loader.setKTX2Loader(ktx2Loader)
        loader.setMeshoptDecoder(MeshoptDecoder)
        const gltf = await loader.loadAsync(src)
        if (disposed) return
        const box = new THREE.Box3().setFromObject(gltf.scene)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        gltf.scene.position.sub(center)
        const radius = Math.max(size.x, size.y, size.z, 0.001)
        camera.position.set(0, radius * 0.15, radius * 2.2)
        camera.lookAt(0, 0, 0)
        scene.add(gltf.scene)
        const tick = () => {
          if (disposed) return
          gltf.scene.rotation.y += 0.003
          nextRenderer.render(scene, camera)
          frame = requestAnimationFrame(tick)
        }
        tick()
      })()
    }, { rootMargin: '160px' })
    io.observe(node)
    return () => {
      disposed = true
      io.disconnect()
      cancelAnimationFrame(frame)
      ktx2?.dispose()
      renderer?.dispose()
      renderer?.domElement.remove()
    }
  }, [src])

  return <div ref={host} className="model-viewer" role="img" aria-label={label} />
}
