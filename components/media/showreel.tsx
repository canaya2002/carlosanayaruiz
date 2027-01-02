'use client'

import { useRef, useState } from 'react'

export function Showreel({ en }: { en: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <section className="showreel" aria-labelledby="showreel-title">
      <p className="stamp">{en ? 'Showreel' : 'Showreel'}</p>
      <h2 id="showreel-title">{en ? 'The work, in motion' : 'El trabajo, en movimiento'}</h2>
      <div className="showreel-stage">
        <video
          ref={video}
          className="showreel-video"
          poster="/video/showreel-poster.avif"
          preload="none"
          controls={playing}
          playsInline
          onPlay={() => setPlaying(true)}
        >
          <source src="/video/showreel.webm" type="video/webm" />
          <source src="/video/showreel.mp4" type="video/mp4" />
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
