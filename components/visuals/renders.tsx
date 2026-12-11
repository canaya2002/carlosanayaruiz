import Image from 'next/image'

const GLASS = '/3d/hero-glass-stack.jpg'
const INK = '/3d/ink-band-3d.jpg'
const FLOW = '/3d/flow-3d.jpg'

export function GlassPlate({
  priority = false,
  mirror = false,
  sizes,
}: {
  priority?: boolean
  mirror?: boolean
  sizes: string
}) {
  return (
    <Image
      src={GLASS}
      alt=""
      width={1152}
      height={864}
      sizes={sizes}
      quality={58}
      priority={priority}
      className={mirror ? 'plate-art is-mirror' : 'plate-art'}
    />
  )
}

export function InkArt() {
  return (
    <div className="ink-art" aria-hidden="true">
      <Image
        src={INK}
        alt=""
        width={1280}
        height={720}
        sizes="100vw"
        quality={60}
        className="ink-art-img"
      />
      <span className="ink-scrim" />
      <span className="ink-beam" />
    </div>
  )
}

export function FlowArt({ sizes = '(min-width: 900px) 420px, 92vw' }: { sizes?: string }) {
  return (
    <figure className="flow-art">
      <Image
        src={FLOW}
        alt=""
        width={1024}
        height={1024}
        sizes={sizes}
        quality={60}
        className="flow-plate"
      />
      <svg className="flow-lines" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M30 34 C 42 36, 54 33, 68 32" />
        <path d="M30 38 C 28 50, 28 58, 32 68" />
        <path d="M70 38 C 74 50, 74 58, 70 66" />
        <path d="M34 72 C 46 70, 56 72, 66 70" />
      </svg>
    </figure>
  )
}
