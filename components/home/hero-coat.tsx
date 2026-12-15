import type { CSSProperties } from 'react'
import { Av, AcmeMark, Thumb, Toast, type PersonId, type ProductId } from '@/components/acme/acme'

/**
 * Ronda 8 — héroe de la portada. El retrato de estudio del abrigo (el que
 * Carlos aprobó) SIN su fondo morado, sobre el degradado vivo del propio
 * sitio, con tres interfaces flotantes construidas en código (inventario,
 * tablero, equipo) en profundidad. Todo es CSS: cero JS en el héroe, cero
 * imágenes salvo el retrato (LCP), nítido a cualquier densidad.
 *
 * Recorte: isnet sobre la versión 2× (Real-ESRGAN) del original 851×1847,
 * contracción del alfa de 4 px, borde recoloreado con el color local del
 * interior y supresión del derrame azul solo en el pelo (v8-inventory/edge8.py).
 */
const v = (n: number) => ({ ['--i' as string]: n }) as CSSProperties

const SRC_AVIF =
  '/carlos-anaya-ruiz-abrigo-sin-fondo-480.avif 480w, /carlos-anaya-ruiz-abrigo-sin-fondo-640.avif 640w, /carlos-anaya-ruiz-abrigo-sin-fondo-880.avif 880w, /carlos-anaya-ruiz-abrigo-sin-fondo-1120.avif 1120w'
const SRC_WEBP =
  '/carlos-anaya-ruiz-abrigo-sin-fondo-480.webp 480w, /carlos-anaya-ruiz-abrigo-sin-fondo-640.webp 640w, /carlos-anaya-ruiz-abrigo-sin-fondo-880.webp 880w, /carlos-anaya-ruiz-abrigo-sin-fondo-1120.webp 1120w'
const SIZES = '(min-width: 1100px) 440px, (min-width: 760px) 44vw, min(22rem, calc(100vw - 2rem))'

export function HeroCoat({ alt, en }: { alt: string; en: boolean }) {
  const t = (es: string, enText: string) => (en ? enText : es)
  return (
    <figure className="hero-studio v8-hero">
      <link rel="preload" as="image" imageSrcSet={SRC_AVIF} imageSizes={SIZES} type="image/avif" fetchPriority="high" />
      <span className="v8-hero-aura" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="v8-hero-orbit" aria-hidden="true" />
      <picture className="v8-hero-pic">
        <source srcSet={SRC_AVIF} sizes={SIZES} type="image/avif" />
        <source srcSet={SRC_WEBP} sizes={SIZES} type="image/webp" />
        <img
          src="/carlos-anaya-ruiz-abrigo-sin-fondo-880.webp"
          width={880}
          height={1100}
          alt={alt}
          className="v8-hero-cut"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </picture>

      <div className="v8-fc v8-fc-inv r8-tilt" aria-hidden="true">
        <div className="v8-fc-head">
          <AcmeMark size={22} className="r9-fc-mark" />
          <b>{t('Inventario', 'Inventory')}</b>
          <span className="v8-live">{t('en vivo', 'live')}</span>
        </div>
        <ul className="v8-inv">
          {(
            [
              [t('Tornillos', 'Bolts'), 82, 'ok', 'tornillos'],
              [t('Cable', 'Cable'), 46, 'ok', 'cable'],
              [t('Bisagras', 'Hinges'), 14, 'low', 'bisagras'],
            ] as [string, number, string, ProductId][]
          ).map(([name, pct, tone, img], i) => (
            <li key={String(name)} style={v(i)} data-tone={tone}>
              <span className="r9-inv-name">
                <Thumb id={img} size={22} />
                {name}
              </span>
              <span className="v8-bar">
                <i style={{ ['--w' as string]: `${pct}%` } as CSSProperties} />
              </span>
              <em>{tone === 'low' ? t('Reordenar', 'Reorder') : `${pct}%`}</em>
            </li>
          ))}
        </ul>
      </div>

      <div className="v8-fc v8-fc-board r8-tilt" aria-hidden="true">
        <div className="v8-fc-head">
          <span className="v8-fc-ico v8-ico-chart" />
          <b>{t('Tablero', 'Dashboard')}</b>
          <span className="v8-fc-tabs">
            <i>7d</i>
            <i data-on="">30d</i>
            <i>12m</i>
          </span>
        </div>
        <div className="v8-kpi">
          <strong>
            <span className="v8-tick">{t('Pedidos', 'Orders')}</span>
            <span className="v8-num">
              +<span className="r9-count" style={{ ['--to' as string]: 18, ['--len' as string]: 2 } as CSSProperties} />%
            </span>
          </strong>
          <svg viewBox="0 0 220 70" className="v8-spark" preserveAspectRatio="none">
            <defs>
              <linearGradient id="v8sg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#5b5bf0" stopOpacity="0.35" />
                <stop offset="1" stopColor="#5b5bf0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="v8-spark-fill" d="M0 58 L22 52 L44 55 L66 40 L88 44 L110 30 L132 34 L154 20 L176 24 L198 12 L220 8 L220 70 L0 70Z" fill="url(#v8sg)" />
            <path className="v8-spark-line" d="M0 58 L22 52 L44 55 L66 40 L88 44 L110 30 L132 34 L154 20 L176 24 L198 12 L220 8" pathLength={1} />
            <circle className="v8-spark-dot" cx="220" cy="8" r="4" />
          </svg>
          <div className="v8-cols">
            {[38, 52, 44, 66, 58, 78, 90].map((h, i) => (
              <i key={i} style={{ ['--h' as string]: `${h}%`, ['--i' as string]: i } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>

      <div className="v8-fc v8-fc-team r8-tilt" aria-hidden="true">
        <div className="v8-fc-head">
          <span className="v8-fc-ico v8-ico-team" />
          <b>{t('Equipo Acme', 'Acme team')}</b>
        </div>
        <ul className="v8-team">
          {(
            [
              ['ana', t('Cotización aprobada', 'Quote approved')],
              ['lucia', t('Factura enviada', 'Invoice sent')],
              ['javier', t('Ruta asignada', 'Route assigned')],
            ] as [PersonId, string][]
          ).map(([who, what], i) => (
            <li key={who} style={v(i)}>
              <Av id={who} size={24} className="r9-fc-av" />
              <span>{what}</span>
              <span className="v8-check" />
            </li>
          ))}
        </ul>
      </div>
      <Toast
        className="r9-hero-toast"
        delay={2.4}
        t={{ icon: 'mail', title: t('Factura enviada a Acme', 'Invoice sent to Acme'), sub: t('F-2291 · $48,320 MXN', 'F-2291 · $48,320 MXN') }}
      />
      <figcaption className="v8-hero-cap">{t('Interfaces de ejemplo', 'Example interfaces')}</figcaption>
    </figure>
  )
}
