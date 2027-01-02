'use client'

import { useEffect, useRef, useState } from 'react'

export function Showreel({ en }: { en: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const node = stage.current
    if (!node) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: '200px' }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <section className="showreel" aria-labelledby="showreel-title">
      <p className="stamp">{en ? 'Showreel' : 'Showreel'}</p>
      <h2 id="showreel-title">{en ? 'The work, in motion' : 'El trabajo, en movimiento'}</h2>
      <div ref={stage} className="showreel-stage">
        <video
          ref={video}
          className="showreel-video"
          poster={near ? '/video/showreel-poster.avif' : undefined}
          preload="none"
          controls={playing}
          playsInline
          onPlay={() => setPlaying(true)}
        >
          {near ? (
            <>
              <source src="/video/showreel.webm" type="video/webm" />
              <source src="/video/showreel.mp4" type="video/mp4" />
            </>
          ) : null}
        </video>
        {playing ? null : (
          <button
            type="button"
            className="showreel-play"
            onClick={() => {
              const node = video.current
              if (!node) return
              node.muted = false
              void node.play()
            }}
          >
            {en ? 'Play the showreel' : 'Reproducir el showreel'}
          </button>
        )}
      </div>
    </section>
  )
}
