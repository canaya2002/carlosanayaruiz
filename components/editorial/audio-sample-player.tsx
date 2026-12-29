'use client'

import { useRef, useState } from 'react'

const clock = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/**
 * Muestra del audiolibro. Con `preload="none"` no se descarga nada hasta
 * pulsar. Las barras son el volumen real del archivo y hacen de barra de
 * avance: encima va un `<input type="range">` nativo, así que teclado y lector
 * de pantalla funcionan sin código propio.
 */
export function AudioSamplePlayer({
  src,
  seconds,
  peaks,
  en,
}: {
  src: string
  seconds: number
  peaks: readonly number[]
  en: boolean
}) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(seconds)
  const head = (time / length) * peaks.length

  const toggle = async () => {
    const node = audio.current
    if (!node) return
    if (!node.paused) {
      node.pause()
      return
    }
    try {
      setFailed(false)
      await node.play()
    } catch (error) {
      // Pausar antes de que arranque también rechaza la promesa; no es un fallo.
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true)
    }
  }

  return (
    <div className="bk-player" data-playing={playing || undefined}>
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setTime(0)
          if (audio.current) audio.current.currentTime = 0
        }}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) setLength(event.currentTarget.duration)
        }}
      />
      <button
        type="button"
        className="bk-play"
        onClick={toggle}
        aria-label={
          playing
            ? en ? 'Pause sample' : 'Pausar la muestra'
            : en ? 'Play sample' : 'Reproducir la muestra'
        }
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 4.5v15l12-7.5z" />}
        </svg>
      </button>
      <div className="bk-wave">
        <div className="bk-wave-bars" aria-hidden="true">
          {peaks.map((peak, index) => (
            <span
              key={index}
              data-on={index < head || undefined}
              data-near={(playing && Math.abs(index - head) < 5) || undefined}
              style={{ height: `${peak}%`, animationDelay: `${(index % 5) * -130}ms` }}
            />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={length}
          step={0.1}
          value={time}
          aria-label={en ? 'Position in the sample' : 'Posición en la muestra'}
          aria-valuetext={`${clock(time)} ${en ? 'of' : 'de'} ${clock(length)}`}
          onChange={(event) => {
            const next = Number(event.target.value)
            setTime(next)
            if (audio.current) audio.current.currentTime = next
          }}
        />
      </div>
      <p className="bk-clock">
        {clock(time)} <span>/ {clock(length)}</span>
      </p>
      <p className="bk-player-error" role="status">
        {failed
          ? en ? 'The sample could not be played. Try again.' : 'No se pudo reproducir la muestra. Inténtalo de nuevo.'
          : null}
      </p>
    </div>
  )
}
