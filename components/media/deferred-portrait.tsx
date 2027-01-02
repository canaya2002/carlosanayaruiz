'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export function DeferredPortrait({
  src,
  alt,
  width,
  height,
}: {
  src: string
  alt: string
  width: number
  height: number
}) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const reveal = () => setShow(true)
    if (window.matchMedia('(min-width: 760px)').matches) {
      reveal()
      return
    }
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(reveal, 400)
      return () => window.clearTimeout(timer)
    }
    window.addEventListener('load', reveal, { once: true })
    return () => window.removeEventListener('load', reveal)
  }, [])

  return (
    <div className="deferred-portrait" style={{ aspectRatio: `${width} / ${height}` }}>
      {show ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 92vw, 42vw"
          className="portrait-shot"
          unoptimized
        />
      ) : null}
    </div>
  )
}
