'use client'

import { type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import type { CroSolutionId } from '@/data/cro-solutions'

/**
 * v5 — héroe de las landings comerciales: hermana gemela de HeroCoat.
 * El recorte con alfa de Carlos emerge de un aura orgánica azul→violeta
 * (sin marco, sin caja), con dos tarjetas de cristal y un aviso oscuro
 * construidos en código con las métricas de cada nicho.
 *
 * Solo transform/opacity. La foto NO se anima: es el candidato a LCP.
 */

type Bi = { es: string; en: string }
type Row = { label: Bi; value: Bi; pct: number }

type Spec = {
  photo: 'abrigo' | 'retrato'
  left: { title: Bi; rows: [Row, Row, Row] }
  right: { title: Bi; big: Bi; spark: string }
  toast: Bi
}

const same = (s: string): Bi => ({ es: s, en: s })

const SPARK_UP = 'M0 58 L22 52 L44 55 L66 40 L88 44 L110 30 L132 34 L154 20 L176 24 L198 12 L220 8'
const SPARK_DOWN = 'M0 10 L22 16 L44 13 L66 28 L88 24 L110 38 L132 34 L154 48 L176 44 L198 56 L220 60'
const SPARK_FLAT = 'M0 52 L30 46 L60 50 L90 34 L120 38 L150 22 L180 26 L220 10'

const SPECS: Record<CroSolutionId, Spec> = {
  despachos: {
    photo: 'abrigo',
    left: {
      title: { es: 'Conciliación CFDI · en vivo', en: 'CFDI reconciliation · live' },
      rows: [
        { label: same('XML 4.0'), value: same('100%'), pct: 100 },
        { label: { es: 'Lista 69-B', en: '69-B list' }, value: { es: '0 alertas', en: '0 alerts' }, pct: 100 },
        { label: { es: 'Expedientes', en: 'Case files' }, value: same('117'), pct: 78 },
      ],
    },
    right: {
      title: { es: 'Ahorro real', en: 'Real savings' },
      big: { es: '-51% tiempo', en: '-51% time' },
      spark: SPARK_DOWN,
    },
    toast: {
      es: '500 documentos procesados · 44% menos costo',
      en: '500 documents processed · 44% lower cost',
    },
  },
  distribuidoras: {
    photo: 'retrato',
    left: {
      title: { es: 'Portal B2B · 24/7', en: 'B2B portal · 24/7' },
      rows: [
        { label: { es: 'Pedido B2B', en: 'B2B order' }, value: { es: 'Activo', en: 'Active' }, pct: 100 },
        { label: { es: 'Crédito', en: 'Credit' }, value: { es: 'Reglas OK', en: 'Rules OK' }, pct: 88 },
        { label: same('ERP Sync'), value: { es: 'En línea', en: 'Online' }, pct: 100 },
      ],
    },
    right: {
      title: { es: 'Recaptura', en: 'Re-keying' },
      big: { es: '0 manual', en: '0 manual' },
      spark: SPARK_DOWN,
    },
    toast: {
      es: 'Conectado a CONTPAQi, SAP B1 y Odoo sin migrar',
      en: 'Connected to CONTPAQi, SAP B1 & Odoo, no migration',
    },
  },
  manufactura: {
    photo: 'abrigo',
    left: {
      title: { es: 'Cotizador · planta', en: 'Quoter · plant' },
      rows: [
        { label: { es: 'Material', en: 'Material' }, value: { es: 'Cal. 14', en: 'Gauge 14' }, pct: 70 },
        { label: { es: 'Corte + Doblez', en: 'Cut + Bend' }, value: { es: 'OK', en: 'OK' }, pct: 100 },
        { label: { es: 'Margen', en: 'Margin' }, value: { es: 'Protegido', en: 'Protected' }, pct: 86 },
      ],
    },
    right: {
      title: { es: 'Trazabilidad', en: 'Traceability' },
      big: { es: '100% órdenes', en: '100% orders' },
      spark: SPARK_UP,
    },
    toast: {
      es: 'De Excel frágil a cotización técnica en minutos',
      en: 'From fragile Excel to technical quotes in minutes',
    },
  },
  'primera-version': {
    photo: 'retrato',
    left: {
      title: { es: 'Sprint 5 días · $0', en: '5-day sprint · $0' },
      rows: [
        { label: { es: 'Día 1', en: 'Day 1' }, value: { es: 'Alcance', en: 'Scope' }, pct: 100 },
        { label: { es: 'Día 3', en: 'Day 3' }, value: { es: 'Prototipo', en: 'Prototype' }, pct: 62 },
        { label: { es: 'Día 5', en: 'Day 5' }, value: { es: 'Demo real', en: 'Live demo' }, pct: 28 },
      ],
    },
    right: {
      title: { es: 'Costo inicial', en: 'Upfront cost' },
      big: { es: '$0 MXN', en: '$0 MXN' },
      spark: SPARK_FLAT,
    },
    toast: {
      es: '3 cupos/mes · 100% IP tuya desde el día 1',
      en: '3 slots/month · 100% your IP from day 1',
    },
  },
}

const PHOTOS = {
  abrigo: {
    avif: [480, 640, 880, 1120].map((w) => `/carlos-anaya-ruiz-abrigo-sin-fondo-${w}.avif ${w}w`).join(', '),
    webp: [480, 640, 880, 1120].map((w) => `/carlos-anaya-ruiz-abrigo-sin-fondo-${w}.webp ${w}w`).join(', '),
    fallback: '/carlos-anaya-ruiz-abrigo-sin-fondo-880.webp',
    w: 880,
    h: 1100,
  },
  retrato: {
    avif: [400, 640, 851, 1111].map((w) => `/carlos-anaya-ruiz-retrato-sin-fondo-${w}.avif ${w}w`).join(', '),
    webp: [400, 640, 851, 1111].map((w) => `/carlos-anaya-ruiz-retrato-sin-fondo-${w}.webp ${w}w`).join(', '),
    fallback: '/carlos-anaya-ruiz-retrato-sin-fondo-851.webp',
    w: 851,
    h: 1084,
  },
}

const SIZES = '(min-width: 1100px) 440px, (min-width: 760px) 44vw, min(20rem, calc(100vw - 2rem))'

/** Tarjeta de cristal con inclinación orgánica al pasar el puntero. */
function GlassCard({
  className,
  delay,
  children,
  reduced,
}: {
  className: string
  delay: number
  children: ReactNode
  reduced: boolean
}) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 220, damping: 20 })
  const sy = useSpring(ry, { stiffness: 220, damping: 20 })

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      className={`cp-fc ${className}`}
      initial={reduced ? false : { opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.2, 0.75, 0.15, 1] }}
    >
      <motion.div
        className="cp-fc-body"
        style={reduced ? undefined : { rotateX: sx, rotateY: sy, transformPerspective: 900 }}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function CroHeroPortrait({ id, en, alt }: { id: CroSolutionId; en: boolean; alt: string }) {
  const reduced = !!useReducedMotion()
  const spec = SPECS[id]
  const photo = PHOTOS[spec.photo]
  const L = (b: Bi) => (en ? b.en : b.es)

  // Parálax suave: el aura sube menos que el retrato → dos planos.
  const { scrollY } = useScroll()
  const auraY = useTransform(scrollY, [0, 700], [0, 26])
  const cutY = useTransform(scrollY, [0, 700], [0, -22])

  return (
    <div className="cp-wrap">
      <link rel="preload" as="image" imageSrcSet={photo.avif} imageSizes={SIZES} type="image/avif" fetchPriority="high" />
      <div className="cp-stage">
        <motion.div className="cp-layer" style={reduced ? undefined : { y: auraY }} aria-hidden="true">
          <span className="cp-aura">
            <i />
            <i />
            <i />
          </span>
          <span className="cp-orbit" />
        </motion.div>
        <motion.div className="cp-layer cp-pic" style={reduced ? undefined : { y: cutY }}>
          <picture>
            <source srcSet={photo.avif} sizes={SIZES} type="image/avif" />
            <source srcSet={photo.webp} sizes={SIZES} type="image/webp" />
            <img
              src={photo.fallback}
              width={photo.w}
              height={photo.h}
              alt={alt}
              className="cp-cut"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </motion.div>
      </div>

      <div className="cp-fcs">
        <GlassCard className="cp-fc-left" delay={0.35} reduced={reduced}>
          <div className="cp-fc-head">
            <span className="cp-fc-ico" aria-hidden="true" />
            <b>{L(spec.left.title)}</b>
          </div>
          <ul className="cp-rows">
            {spec.left.rows.map((r, i) => (
              <li key={i} style={{ ['--i' as string]: i } as CSSProperties}>
                <span className="cp-row-top">
                  <span>{L(r.label)}</span>
                  <em>{L(r.value)}</em>
                </span>
                <span className="cp-bar">
                  <i style={{ ['--w' as string]: `${r.pct}%` } as CSSProperties} />
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="cp-fc-right" delay={0.55} reduced={reduced}>
          <div className="cp-fc-head">
            <span className="cp-fc-ico cp-ico-chart" aria-hidden="true" />
            <b>{L(spec.right.title)}</b>
          </div>
          <strong className="cp-big">{L(spec.right.big)}</strong>
          <svg viewBox="0 0 220 70" className="cp-spark" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`cp-sg-${id}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#5b5bf0" stopOpacity="0.35" />
                <stop offset="1" stopColor="#5b5bf0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="cp-spark-fill" d={`${spec.right.spark} L220 70 L0 70Z`} fill={`url(#cp-sg-${id})`} />
            <path className="cp-spark-line" d={spec.right.spark} pathLength={1} />
          </svg>
        </GlassCard>
      </div>

      <div className="cp-toast" role="note">
        <span className="cp-toast-ck" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.2 4.2L19 7" />
          </svg>
        </span>
        <span>{L(spec.toast)}</span>
      </div>
    </div>
  )
}
