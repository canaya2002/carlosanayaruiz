'use client'

import { useEffect, useRef, useState } from 'react'

const DESKTOP_FRAMES = 120
const MOBILE_FRAMES = 72

function frameSrc(kind: 'desktop' | 'mobile', index: number, ext: 'avif' | 'webp') {
  return `/3d/sequences/${kind}/frame_${String(index).padStart(3, '0')}.${ext}`
}

export function ScrollSequence({ en }: { en: boolean }) {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [poster, setPoster] = useState(false)
  useEffect(() => {
    const node = root.current
    if (!node) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setPoster(true)
        io.disconnect()
      },
      { rootMargin: '200px' }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const node = root.current
    const surface = canvas.current
    if (!node || !surface) return

    const mobile = window.matchMedia('(max-width: 759px)').matches
    const kind = mobile ? 'mobile' : 'desktop'
    const total = mobile ? MOBILE_FRAMES : DESKTOP_FRAMES
    const last = total - 1
    const images: HTMLImageElement[] = []
    let trigger: { kill: () => void } | null = null
    let cancelled = false

    const draw = (index: number) => {
      const image = images[index]
      if (!image?.complete || !image.naturalWidth) return
      const ctx = surface.getContext('2d')
      if (!ctx) return
      const width = surface.clientWidth
      const height = surface.clientHeight
      if (surface.width !== width || surface.height !== height) {
        surface.width = width
        surface.height = height
      }
      ctx.drawImage(image, 0, 0, width, height)
    }

    const load = (index: number) =>
      new Promise<void>((resolve) => {
        const image = new Image()
        image.decoding = 'async'
        image.onload = () => resolve()
        image.onerror = () => resolve()
        image.src = frameSrc(kind, index, 'avif')
        images[index] = image
      })

    const start = async () => {
      if (motion.matches) {
        await load(last)
        if (!cancelled) draw(last)
        return
      }
      await load(0)
      if (cancelled) return
      draw(0)
      const rest = []
      for (let i = 1; i < total; i++) rest.push(load(i))
      await Promise.all(rest)
      if (cancelled) return
      const gsap = (await import('gsap')).default
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)
      const state = { frame: 0 }
      const tween = gsap.to(state, {
        frame: last,
        ease: 'none',
        scrollTrigger: {
          trigger: node,
          start: 'top top',
          end: '+=180%',
          scrub: 0.4,
          pin: true,
        },
        onUpdate: () => draw(Math.round(state.frame)),
      })
      trigger = tween.scrollTrigger ?? null
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        void start()
      },
      { rootMargin: '200px' }
    )
    io.observe(node)
    return () => {
      cancelled = true
      io.disconnect()
      trigger?.kill()
    }
  }, [])

  const posterKind = 'desktop'
  return (
    <section ref={root} className="scroll-sequence" aria-labelledby="sequence-title">
      <div className="scroll-sequence-copy">
        <p className="stamp">{en ? 'From chaos to a system' : 'Del caos al sistema'}</p>
        <h2 id="sequence-title">
          {en ? 'The operation, frame by frame' : 'La operación, cuadro por cuadro'}
        </h2>
      </div>
      {poster ? (
        <picture>
          <source media="(max-width: 759px)" srcSet="/3d/sequences/mobile/frame_000.avif" type="image/avif" />
          <img
            className="scroll-sequence-poster"
            src={`/3d/sequences/${posterKind}/frame_000.avif`}
            alt=""
            width={1920}
            height={1080}
            decoding="async"
          />
        </picture>
      ) : null}
      <canvas ref={canvas} className="scroll-sequence-canvas" aria-hidden="true" />
    </section>
  )
}
