import type { ArtKind } from '@/data/cases'

/**
 * Mockup ilustrativo. Sin logos. El color es el índigo del sitio.
 * El texto accesible lo pone `label`; la viñeta visible es la figcaption.
 */
export function CaseArt({ kind, label }: { kind: ArtKind; label: string }) {
  return (
    <svg
      className="case-art"
      viewBox="0 0 320 180"
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <rect width="320" height="180" rx="14" fill="#f4f3f0" />
      <rect x="12" y="12" width="296" height="156" rx="10" fill="#fff" stroke="#e7e5e0" />
      <circle cx="28" cy="28" r="3" fill="#e7e5e0" />
      <circle cx="38" cy="28" r="3" fill="#e7e5e0" />
      <circle cx="48" cy="28" r="3" fill="#c7c4bc" />
      <rect x="64" y="24" width="72" height="8" rx="4" fill="#f4f3f0" />
      {body(kind)}
    </svg>
  )
}

function body(kind: ArtKind) {
  if (kind === 'payments') {
    return (
      <>
        <rect x="24" y="48" width="78" height="36" rx="8" fill="#eef2ff" />
        <rect x="112" y="48" width="78" height="36" rx="8" fill="#f4f3f0" />
        <rect x="200" y="48" width="96" height="36" rx="8" fill="#f4f3f0" />
        <rect x="32" y="60" width="40" height="6" rx="3" fill="#4f46e5" />
        <rect x="120" y="60" width="48" height="6" rx="3" fill="#c7c4bc" />
        <rect x="208" y="60" width="56" height="6" rx="3" fill="#c7c4bc" />
        <path d="M40 120h240" stroke="#e7e5e0" />
        <path d="M40 148c40-28 70-8 110-20s70 8 130-16" fill="none" stroke="#4f46e5" strokeWidth="2" />
      </>
    )
  }
  if (kind === 'erp') {
    return (
      <>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x="24" y={48 + row * 34} width="272" height="26" rx="6" fill={row === 0 ? '#eef2ff' : '#fafafa'} />
            <rect x="34" y={57 + row * 34} width="70" height="8" rx="3" fill={row === 0 ? '#4f46e5' : '#c7c4bc'} />
            <rect x="180" y={57 + row * 34} width="96" height="8" rx="3" fill="#e7e5e0" />
          </g>
        ))}
      </>
    )
  }
  if (kind === 'hr') {
    return (
      <>
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <circle cx="40" cy={58 + row * 28} r="10" fill={row === 1 ? '#4f46e5' : '#e7e5e0'} />
            <rect x="60" y={52 + row * 28} width="90" height="7" rx="3" fill="#c7c4bc" />
            <rect x="200" y={50 + row * 28} width="72" height="16" rx="8" fill={row === 1 ? '#eef2ff' : '#f4f3f0'} />
          </g>
        ))}
      </>
    )
  }
  if (kind === 'invoice') {
    return (
      <>
        <rect x="24" y="48" width="160" height="104" rx="8" fill="#fafafa" stroke="#e7e5e0" />
        <rect x="36" y="60" width="80" height="8" rx="3" fill="#4f46e5" />
        <rect x="36" y="80" width="128" height="6" rx="3" fill="#e7e5e0" />
        <rect x="36" y="94" width="110" height="6" rx="3" fill="#e7e5e0" />
        <rect x="36" y="108" width="90" height="6" rx="3" fill="#e7e5e0" />
        <rect x="200" y="48" width="96" height="28" rx="8" fill="#eef2ff" />
        <rect x="200" y="86" width="96" height="28" rx="8" fill="#f4f3f0" />
        <rect x="200" y="124" width="96" height="28" rx="8" fill="#f4f3f0" />
      </>
    )
  }
  if (kind === 'logistics') {
    return (
      <>
        <path d="M36 90h248" stroke="#e7e5e0" strokeWidth="2" />
        {[36, 118, 200, 276].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="90" r="8" fill={i === 2 ? '#4f46e5' : '#fff'} stroke="#4f46e5" strokeWidth="2" />
            <rect x={x - 22} y={i % 2 === 0 ? 52 : 112} width="44" height="16" rx="6" fill="#f4f3f0" />
          </g>
        ))}
      </>
    )
  }
  if (kind === 'insurance') {
    return (
      <>
        <rect x="24" y="48" width="88" height="108" rx="8" fill="#fafafa" stroke="#e7e5e0" />
        <rect x="36" y="62" width="64" height="6" rx="3" fill="#c7c4bc" />
        <rect x="36" y="76" width="48" height="6" rx="3" fill="#e7e5e0" />
        <rect x="36" y="90" width="56" height="6" rx="3" fill="#e7e5e0" />
        <rect x="128" y="48" width="168" height="34" rx="8" fill="#eef2ff" />
        <rect x="128" y="92" width="168" height="28" rx="8" fill="#f4f3f0" />
        <rect x="128" y="128" width="120" height="28" rx="8" fill="#f4f3f0" />
      </>
    )
  }
  if (kind === 'chat') {
    return (
      <>
        <rect x="24" y="48" width="150" height="28" rx="10" fill="#f4f3f0" />
        <rect x="146" y="84" width="150" height="28" rx="10" fill="#eef2ff" />
        <rect x="24" y="120" width="120" height="28" rx="10" fill="#f4f3f0" />
        <rect x="250" y="120" width="46" height="28" rx="10" fill="#4f46e5" />
      </>
    )
  }
  if (kind === 'contract') {
    return (
      <>
        <rect x="70" y="46" width="180" height="112" rx="8" fill="#fafafa" stroke="#e7e5e0" />
        <rect x="88" y="62" width="100" height="8" rx="3" fill="#4f46e5" />
        <rect x="88" y="82" width="144" height="6" rx="3" fill="#e7e5e0" />
        <rect x="88" y="96" width="128" height="6" rx="3" fill="#e7e5e0" />
        <rect x="88" y="110" width="110" height="6" rx="3" fill="#e7e5e0" />
        <path d="M88 136c20 8 36-6 52 0s28 6 48-4" fill="none" stroke="#4f46e5" strokeWidth="2" />
      </>
    )
  }
  if (kind === 'education') {
    return (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={28 + i * 56}
            y={120 - (i === 2 ? 48 : 20 + (i % 3) * 16)}
            width="36"
            height={i === 2 ? 48 : 20 + (i % 3) * 16}
            rx="6"
            fill={i === 2 ? '#4f46e5' : '#e7e5e0'}
          />
        ))}
        <rect x="28" y="48" width="140" height="22" rx="8" fill="#eef2ff" />
      </>
    )
  }
  return (
    <>
      <rect x="24" y="48" width="130" height="104" rx="8" fill="#fafafa" stroke="#e7e5e0" />
      {[0, 1, 2, 3].map((row) => (
        <rect key={row} x="36" y={60 + row * 20} width={90 - row * 8} height="8" rx="3" fill="#e7e5e0" />
      ))}
      <rect x="170" y="48" width="126" height="48" rx="8" fill="#eef2ff" />
      <rect x="170" y="106" width="126" height="46" rx="8" fill="#fff5f5" stroke="#fecaca" />
    </>
  )
}
