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
  return (
    <div className="deferred-portrait" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) 92vw, 42vw"
        className="portrait-shot"
        unoptimized
      />
    </div>
  )
}
