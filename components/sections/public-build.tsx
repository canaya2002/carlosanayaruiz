'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SOCIAL_LINKS } from '@/lib/constants'
import { AnimatedCount } from '@/components/motion/animated-count'

const CYCLE_MS = 4200
const RESUME_MS = 8000

interface FeedItem {
  title: { es: string; en: string }
  meta: { es: string; en: string }
  href: string
  external?: boolean
  repoName?: string
  lang?: string
}

interface Network {
  id: string
  href: string
  name: string
  handle: string
  brand: string
  dockLabel: { es: string; en: string }
  feed: [FeedItem, FeedItem]
  cta: { es: string; en: string }
  icon: React.ReactNode
}

const NETWORKS: readonly Network[] = [
  {
    id: 'instagram',
    href: SOCIAL_LINKS.instagram,
    name: 'Instagram',
    handle: '@carlosanayadev',
    brand: 'instagram',
    dockLabel: { es: 'Instagram', en: 'Instagram' },
    feed: [
      { title: { es: 'Automatizar la facturación CFDI 4.0: cómo funciona, costo y ejemplo', en: 'Automating CFDI 4.0 invoicing: how it works, cost & example' }, meta: { es: 'Automatización · Dic 2026', en: 'Automation · Dec 2026' }, href: '/es/blog/automatizar-facturacion-cfdi-4-0' },
      { title: { es: 'Reporte de ventas en Excel vs dashboard: cuándo dar el salto', en: 'Excel sales reports vs live dashboards: when to make the switch' }, meta: { es: 'Datos · Dic 2026', en: 'Data · Dec 2026' }, href: '/es/blog/reporte-de-ventas-excel-vs-dashboard' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    href: SOCIAL_LINKS.linkedin,
    name: 'LinkedIn',
    handle: 'Carlos Anaya Ruiz',
    brand: 'linkedin',
    dockLabel: { es: 'LinkedIn', en: 'LinkedIn' },
    feed: [
      { title: { es: 'Integración con SAP Business One: opciones, tiempos y costos', en: 'SAP Business One integration: options, timelines & costs' }, meta: { es: 'Arquitectura · Dic 2026', en: 'Architecture · Dec 2026' }, href: '/es/blog/integracion-sap-business-one' },
      { title: { es: '¿ERP o software a la medida? Cómo decidir según tu operación', en: 'ERP vs custom software: how to decide for your operation' }, meta: { es: 'Consultoría · Dic 2026', en: 'Consultancy · Dec 2026' }, href: '/es/blog/erp-o-software-a-la-medida' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    id: 'linkedin-co',
    href: SOCIAL_LINKS.linkedinCompany,
    name: 'LinkedIn',
    handle: 'Consultora Carlos Anaya Ruiz',
    brand: 'linkedin-co',
    dockLabel: { es: 'LinkedIn Empresa', en: 'LinkedIn Company' },
    feed: [
      { title: { es: 'Cómo elegir una empresa de desarrollo de software en México', en: 'How to choose a custom software consultancy in Mexico' }, meta: { es: 'Guía · Dic 2026', en: 'Guide · Dec 2026' }, href: '/es/blog/como-elegir-empresa-desarrollo-software' },
      { title: { es: 'Portal de proveedores: qué es, módulos y cuánto cuesta', en: 'Supplier portals: modules, architecture & real cost' }, meta: { es: 'Portales · Dic 2026', en: 'Portals · Dec 2026' }, href: '/es/blog/portal-de-proveedores' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    href: SOCIAL_LINKS.tiktok,
    name: 'TikTok',
    handle: '@carlosanayaruiz',
    brand: 'tiktok',
    dockLabel: { es: 'TikTok', en: 'TikTok' },
    feed: [
      { title: { es: 'RAG explicado: cómo darle a la IA el conocimiento de tu empresa', en: 'RAG explained: giving AI your company\'s real knowledge' }, meta: { es: 'IA Aplicada · Blog', en: 'Applied AI · Blog' }, href: '/es/blog/que-es-rag-inteligencia-artificial' },
      { title: { es: 'ChatGPT vs Claude vs Gemini: cuál conviene a tu negocio', en: 'ChatGPT vs Claude vs Gemini: which fits your business' }, meta: { es: 'IA Aplicada · Blog', en: 'Applied AI · Blog' }, href: '/es/blog/chatgpt-vs-claude-vs-gemini-empresas' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    href: SOCIAL_LINKS.x,
    name: 'X',
    handle: '@CarlosAnayaRuiz',
    brand: 'x',
    dockLabel: { es: 'X', en: 'X' },
    feed: [
      { title: { es: 'Deploy en Vercel sin sorpresas en la factura', en: 'Deploying on Vercel without billing surprises' }, meta: { es: 'Infraestructura · Dic 2026', en: 'Infrastructure · Dec 2026' }, href: '/es/blog/deploy-vercel-costos-control' },
      { title: { es: 'Inngest: jobs en background sin administrar servidores', en: 'Inngest: serverless background jobs without managing servers' }, meta: { es: 'Backend · Dic 2026', en: 'Backend · Dec 2026' }, href: '/es/blog/inngest-jobs-background-serverless' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    href: SOCIAL_LINKS.facebook,
    name: 'Facebook',
    handle: 'carlosanayasr',
    brand: 'facebook',
    dockLabel: { es: 'Facebook', en: 'Facebook' },
    feed: [
      { title: { es: 'Cómo integrar CONTPAQi con tu tienda en línea o tu CRM', en: 'Integrating CONTPAQi with your online store or CRM' }, meta: { es: 'Integraciones · Dic 2026', en: 'Integrations · Dec 2026' }, href: '/es/blog/integrar-contpaqi-tienda-en-linea-crm' },
      { title: { es: 'Cómo automatizar la cobranza y las cuentas por cobrar', en: 'Automating accounts receivable and payment follow-ups' }, meta: { es: 'Automatización · Dic 2026', en: 'Automation · Dec 2026' }, href: '/es/blog/automatizar-cobranza-cuentas-por-cobrar' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
      </svg>
    ),
  },
  {
    id: 'github',
    href: SOCIAL_LINKS.github,
    name: 'GitHub',
    handle: 'canaya2002',
    brand: 'github',
    dockLabel: { es: 'GitHub', en: 'GitHub' },
    feed: [
      { repoName: 'canaya2002/cfdi-mx', title: { es: 'Librería y CLI en Python sin dependencias para parsear y validar XML de CFDI 4.0 (SAT México).', en: 'Zero-dependency Python library & CLI to parse, validate and export CFDI 4.0 XML.' }, meta: { es: 'Python', en: 'Python' }, href: 'https://github.com/canaya2002/cfdi-mx', external: true, lang: 'Python' },
      { repoName: 'canaya2002/carlosanayaruiz', title: { es: 'Código fuente de carlosanayaruiz.com: Next.js, TypeScript, i18n y demos interactivas.', en: 'Source code of carlosanayaruiz.com: Next.js, TypeScript, i18n and live demos.' }, meta: { es: 'TypeScript', en: 'TypeScript' }, href: 'https://github.com/canaya2002/carlosanayaruiz', external: true, lang: 'TypeScript' },
    ],
    cta: { es: 'Abrir →', en: 'Open →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
]

/* ── 3D Ring definitions ── */
interface Ring3D {
  rollDeg: number
  pitchDeg: number
  orbs: number[]
  speed: number
}

const RINGS: Ring3D[] = [
  { rollDeg: -32, pitchDeg: 50, orbs: [0, 120, 240], speed: 18 },
  { rollDeg: 32, pitchDeg: 50, orbs: [60, 240], speed: -14 },
  { rollDeg: 8, pitchDeg: 54, orbs: [150, 330], speed: 22 },
]

function getOrbNetworkIndex(ringIdx: number, orbIdxInRing: number): number {
  const map: number[][] = [[0, 1, 2], [3, 4], [5, 6]]
  return map[ringIdx][orbIdxInRing]
}

function toRad(d: number) { return (d * Math.PI) / 180 }

function rotateY(x: number, y: number, z: number, a: number): [number, number, number] {
  const c = Math.cos(a), s = Math.sin(a)
  return [x * c + z * s, y, -x * s + z * c]
}

function rotateX(x: number, y: number, z: number, a: number): [number, number, number] {
  const c = Math.cos(a), s = Math.sin(a)
  return [x, y * c - z * s, y * s + z * c]
}

function rotateZ(x: number, y: number, z: number, a: number): [number, number, number] {
  const c = Math.cos(a), s = Math.sin(a)
  return [x * c - y * s, x * s + y * c, z]
}

function projectPoint(
  x3: number, y3: number, z3: number,
  focal: number
): { x: number; y: number; scale: number } {
  const s = focal / (focal - z3)
  return { x: x3 * s, y: y3 * s, scale: s }
}

function getRingPoint(
  angleDeg: number, ring: Ring3D,
  radiusX: number, radiusY: number, focal: number
) {
  const a = toRad(angleDeg)
  let x = Math.cos(a) * radiusX
  let y = Math.sin(a) * radiusY
  let z = 0
  ;[x, y, z] = rotateX(x, y, z, toRad(ring.pitchDeg))
  ;[x, y, z] = rotateZ(x, y, z, toRad(ring.rollDeg))
  const proj = projectPoint(x, y, z, focal)
  return { ...proj, z }
}

/* ── Atom Canvas (back + front layers) ── */
function AtomCanvas({ layer, isVisible }: { layer: 'back' | 'front'; isVisible: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isVisibleRef = useRef(isVisible)

  useEffect(() => {
    isVisibleRef.current = isVisible
  }, [isVisible])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let w = 0, h = 0, dpr = 1

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const cometPhases = RINGS.map((_, ri) =>
      [0, 1, 2].map(ci => (ri * 137 + ci * 97) % 360)
    )

    const startTime = performance.now()

    const drawFrame = (elapsed: number) => {
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const radiusX = Math.min(w * 0.38, 220)
      const radiusY = radiusX
      const focal = 600

      for (let ri = 0; ri < RINGS.length; ri++) {
        const ring = RINGS[ri]
        const baseAngle = reducedMotion ? 0 : elapsed * ring.speed

        /* Build all segments */
        const segments: { x: number; y: number; z: number }[] = []
        for (let deg = 0; deg <= 360; deg += 2) {
          const pt = getRingPoint(deg + baseAngle, ring, radiusX, radiusY, focal)
          segments.push({ x: cx + pt.x, y: cy + pt.y, z: pt.z })
        }

        /* Batch contiguous runs by layer into subpaths — 2 passes per ring, zero shadowBlur */
        const frontAlphaBase = layer === 'front' ? 0.35 : 0.12
        const frontAlphaRange = layer === 'front' ? 0.25 : 0.08

        /* Collect contiguous runs */
        type Run = { points: { x: number; y: number }[]; alpha: number }
        const runs: Run[] = []
        let currentRun: Run | null = null

        for (let i = 1; i < segments.length; i++) {
          const prev = segments[i - 1]
          const cur = segments[i]
          const avgZ = (prev.z + cur.z) / 2
          const isBack = avgZ < 0
          const belongs = (layer === 'back' && isBack) || (layer === 'front' && !isBack)

          if (!belongs) {
            currentRun = null
            continue
          }

          const alpha = frontAlphaBase + frontAlphaRange * (1 - Math.abs(avgZ) / (radiusX * 0.5))

          if (!currentRun) {
            currentRun = { points: [{ x: prev.x, y: prev.y }, { x: cur.x, y: cur.y }], alpha }
            runs.push(currentRun)
          } else {
            currentRun.points.push({ x: cur.x, y: cur.y })
            /* blend alpha toward new value */
            currentRun.alpha = (currentRun.alpha + alpha) * 0.5
          }
        }

        /* Pass 1: wide soft glow stroke */
        ctx.lineWidth = 4.5
        ctx.lineCap = 'round'
        for (const run of runs) {
          ctx.beginPath()
          ctx.moveTo(run.points[0].x, run.points[0].y)
          for (let p = 1; p < run.points.length; p++) {
            ctx.lineTo(run.points[p].x, run.points[p].y)
          }
          ctx.strokeStyle = `rgba(139, 92, 246, ${run.alpha * 0.25})`
          ctx.stroke()
        }

        /* Pass 2: crisp core stroke */
        ctx.lineWidth = 1.5
        for (const run of runs) {
          ctx.beginPath()
          ctx.moveTo(run.points[0].x, run.points[0].y)
          for (let p = 1; p < run.points.length; p++) {
            ctx.lineTo(run.points[p].x, run.points[p].y)
          }
          ctx.strokeStyle = `rgba(139, 92, 246, ${run.alpha})`
          ctx.stroke()
        }

        /* Draw comets — zero shadowBlur, 2 concentric circles per comet head */
        if (!reducedMotion) {
          for (let ci = 0; ci < 3; ci++) {
            const cometAngle = cometPhases[ri][ci] + elapsed * ring.speed * 2.5
            for (let trail = 0; trail < 8; trail++) {
              const tDeg = cometAngle - trail * 4
              const pt = getRingPoint(tDeg, ring, radiusX, radiusY, focal)
              const isBack = pt.z < 0
              if ((layer === 'back' && !isBack) || (layer === 'front' && isBack)) continue

              const a = (1 - trail / 8) * 0.7 * (layer === 'back' ? 0.4 : 1)
              const coreR = Math.max((1.6 - trail * 0.15) * pt.scale, 0.3)

              if (trail === 0) {
                /* Soft outer halo — 2.2x radius, 0.22x alpha */
                ctx.beginPath()
                ctx.arc(cx + pt.x, cy + pt.y, coreR * 2.2, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(196, 167, 255, ${a * 0.22})`
                ctx.fill()
              }

              /* Crisp inner core */
              ctx.beginPath()
              ctx.arc(cx + pt.x, cy + pt.y, coreR, 0, Math.PI * 2)
              ctx.fillStyle = `rgba(196, 167, 255, ${a})`
              ctx.fill()
            }
          }
        }
      }
    }

    if (reducedMotion) {
      /* Draw exactly one static frame, no rAF */
      drawFrame(0)
      return () => {
        ro.disconnect()
      }
    }

    const tick = (now: number) => {
      if (!isVisibleRef.current || document.hidden) {
        /* Paused — reschedule without drawing */
        rafId = requestAnimationFrame(tick)
        return
      }
      const elapsed = (now - startTime) * 0.001
      drawFrame(elapsed)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    const onVisibilityChange = () => {
      /* Nothing extra needed — tick already checks document.hidden */
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [layer])

  return (
    <canvas
      ref={canvasRef}
      className={`orbit-canvas-3d orbit-canvas-3d--${layer}`}
      aria-hidden="true"
    />
  )
}

/* ── Static initial orb positions for SSR / first paint ── */
function computeStaticOrbPositions(w: number, h: number) {
  const radiusX = Math.min(w * 0.38, 220)
  const radiusY = radiusX
  const focal = 600
  const result: { x: number; y: number; z: number; scale: number; netIdx: number }[] = []
  for (let ri = 0; ri < RINGS.length; ri++) {
    const ring = RINGS[ri]
    for (let oi = 0; oi < ring.orbs.length; oi++) {
      const pt = getRingPoint(ring.orbs[oi], ring, radiusX, radiusY, focal)
      result.push({ x: pt.x, y: pt.y, z: pt.z, scale: pt.scale, netIdx: getOrbNetworkIndex(ri, oi) })
    }
  }
  return result
}

/* ── Orbiting 3D Brand Orbs — zero setState per frame ── */
function useOrbAnimation(
  containerSize: { w: number; h: number },
  orbRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>,
  isVisible: boolean,
  activeRef: React.MutableRefObject<number>
) {
  const isVisibleRef = useRef(isVisible)
  useEffect(() => { isVisibleRef.current = isVisible }, [isVisible])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (containerSize.w === 0) return

    const { w, h } = containerSize
    const radiusX = Math.min(w * 0.38, 220)
    const radiusY = radiusX
    const focal = 600

    if (reducedMotion) {
      /* Apply static positions once */
      for (let ri = 0; ri < RINGS.length; ri++) {
        const ring = RINGS[ri]
        for (let oi = 0; oi < ring.orbs.length; oi++) {
          const flatIdx = RINGS.slice(0, ri).reduce((s, r) => s + r.orbs.length, 0) + oi
          const el = orbRefs.current[flatIdx]
          if (!el) continue
          const pt = getRingPoint(ring.orbs[oi], ring, radiusX, radiusY, focal)
          const depthScale = Math.max(0.84, Math.min(1.18, 0.84 + (pt.scale - 0.7) * 0.85))
          const opacity = pt.z < 0 ? 0.82 : 1
          const zIdx = pt.z < 0 ? 2 : 8
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) scale(${depthScale})`
          el.style.opacity = String(opacity)
          el.style.zIndex = String(zIdx)
          const netIdx = getOrbNetworkIndex(ri, oi)
          el.dataset.active = netIdx === activeRef.current ? '' : undefined as unknown as string
          if (netIdx !== activeRef.current) delete el.dataset.active
        }
      }
      return
    }

    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      if (!isVisibleRef.current || document.hidden) {
        rafId = requestAnimationFrame(tick)
        return
      }

      const elapsed = (now - startTime) * 0.001

      for (let ri = 0; ri < RINGS.length; ri++) {
        const ring = RINGS[ri]
        const baseAngle = elapsed * ring.speed

        for (let oi = 0; oi < ring.orbs.length; oi++) {
          const flatIdx = RINGS.slice(0, ri).reduce((s, r) => s + r.orbs.length, 0) + oi
          const el = orbRefs.current[flatIdx]
          if (!el) continue

          const angleDeg = ring.orbs[oi] + baseAngle
          const pt = getRingPoint(angleDeg, ring, radiusX, radiusY, focal)
          const depthScale = Math.max(0.84, Math.min(1.18, 0.84 + (pt.scale - 0.7) * 0.85))
          const opacity = pt.z < 0 ? 0.82 : 1
          const zIdx = pt.z < 0 ? 2 : 8

          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) scale(${depthScale})`
          el.style.opacity = String(opacity)
          el.style.zIndex = String(zIdx)

          const netIdx = getOrbNetworkIndex(ri, oi)
          if (netIdx === activeRef.current) {
            el.dataset.active = ''
          } else {
            delete el.dataset.active
          }
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [containerSize, orbRefs, activeRef])
}

/* ── Language dot color for GitHub ── */
function langColor(lang: string) {
  if (lang === 'Python') return '#3572A5'
  if (lang === 'TypeScript') return '#3178C6'
  return '#888'
}

/* ── Main Component ── */
export function PublicBuild({ en }: { en: boolean }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pauseRef = useRef(false)
  const activeRef = useRef(0)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const arenaRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [arenaSize, setArenaSize] = useState({ w: 0, h: 0 })
  const [isVisible, setIsVisible] = useState(false)

  /* Keep activeRef in sync with active state */
  useEffect(() => {
    activeRef.current = active
  }, [active])

  /* Section-level IntersectionObserver */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '150px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* Arena size observer */
  useEffect(() => {
    const el = arenaRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setArenaSize({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /* Auto-cycle — pauses when !isVisible or document.hidden */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(() => {
      if (!pauseRef.current && isVisible && !document.hidden) {
        setActive((p) => (p + 1) % NETWORKS.length)
      }
    }, CYCLE_MS)

    return () => clearInterval(id)
  }, [isVisible])

  const selectNetwork = useCallback((i: number) => {
    setActive(i)
    pauseRef.current = true
    setPaused(true)
    clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => {
      pauseRef.current = false
      setPaused(false)
    }, RESUME_MS)
  }, [])

  const hoverPause = useCallback(() => {
    pauseRef.current = true
    setPaused(true)
    clearTimeout(resumeTimer.current)
  }, [])

  const hoverResume = useCallback(() => {
    pauseRef.current = false
    setPaused(false)
    clearTimeout(resumeTimer.current)
  }, [])

  /* Static initial orb positions for SSR / first paint */
  const staticOrbPositions = useMemo(() => {
    if (arenaSize.w === 0) return []
    return computeStaticOrbPositions(arenaSize.w, arenaSize.h)
  }, [arenaSize])

  /* Refs for direct DOM mutation — one per orb */
  const totalOrbs = RINGS.reduce((s, r) => s + r.orbs.length, 0)
  const orbRefs = useRef<(HTMLButtonElement | null)[]>(Array(totalOrbs).fill(null))

  /* rAF-based orb animation — zero setState */
  useOrbAnimation(arenaSize, orbRefs, isVisible, activeRef)

  const net = NETWORKS[active]
  const feedItems = useMemo(() => net.feed, [net])

  /* Build flat orb list for rendering */
  const orbList = useMemo(() => {
    const list: { netIdx: number; flatIdx: number; initialX: number; initialY: number; initialZ: number; initialScale: number }[] = []
    let flatIdx = 0
    for (let ri = 0; ri < RINGS.length; ri++) {
      const ring = RINGS[ri]
      for (let oi = 0; oi < ring.orbs.length; oi++) {
        const sp = staticOrbPositions[flatIdx]
        list.push({
          netIdx: getOrbNetworkIndex(ri, oi),
          flatIdx,
          initialX: sp?.x ?? 0,
          initialY: sp?.y ?? 0,
          initialZ: sp?.z ?? 0,
          initialScale: sp?.scale ?? 1,
        })
        flatIdx++
      }
    }
    return list
  }, [staticOrbPositions])

  return (
    <section ref={sectionRef} className="trust-public orbit-band" aria-labelledby="publico-title">
      <div className="orbit-top-fade" aria-hidden="true" />

      {/* Deep obsidian stage with radial studio lighting */}
      <div className="orbit-studio-bg" aria-hidden="true" />

      <div className="orbit-stage">
        <div className="orbit-status" aria-hidden="true">
          <span className="orbit-status-dot" />
          <span>
            {en ? 'Building in public · 7 channels' : 'Construyendo en público · 7 canales'}
          </span>
        </div>

        <h2 className="orbit-title" id="publico-title">
          {en ? 'Building in public' : 'Construimos en público'}
        </h2>

        <div className="orbit-layout">
          {/* 3D Atom Arena */}
          <div className="orbit-arena" ref={arenaRef}>
            <AtomCanvas layer="back" isVisible={isVisible} />

            <div className="orbit-core" data-orbit-core="true" aria-hidden="true">
              <span className="orbit-core-aura" />
              <span className="orbit-core-highlight" />
              <span className="orbit-core-num">
                <AnimatedCount target={25000} suffix="+" />
              </span>
              <span className="orbit-core-label">
                {en ? 'FOLLOWERS' : 'SEGUIDORES'}
              </span>
            </div>

            <AtomCanvas layer="front" isVisible={isVisible} />

            {orbList.map((orb) => {
              const n = NETWORKS[orb.netIdx]
              const depthScale = Math.max(0.84, Math.min(1.18, 0.84 + (orb.initialScale - 0.7) * 0.85))
              const opacity = orb.initialZ < 0 ? 0.82 : 1
              const zIdx = orb.initialZ < 0 ? 2 : 8

              return (
                <button
                  key={`orb-${orb.flatIdx}`}
                  ref={(el) => { orbRefs.current[orb.flatIdx] = el }}
                  type="button"
                  className="orbit-node"
                  data-orbit-node="true"
                  data-brand={n.brand}
                  data-active={orb.netIdx === active ? '' : undefined}
                  onClick={() => selectNetwork(orb.netIdx)}
                  aria-label={n.name}
                  style={{
                    transform: `translate3d(${orb.initialX}px, ${orb.initialY}px, 0) scale(${depthScale})`,
                    opacity,
                    zIndex: zIdx,
                  }}
                >
                  <span className="orbit-icon" data-brand={n.brand}>
                    {n.icon}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Feed Panel */}
          <div
            className="spotlight"
            aria-live="polite"
            onMouseEnter={hoverPause}
            onMouseLeave={hoverResume}
            onFocus={hoverPause}
            onBlur={hoverResume}
          >
            <div className="spotlight-progress" key={`bar-${active}`}>
              <div
                className="spotlight-bar"
                style={paused ? { animationPlayState: 'paused' } : undefined}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`spot-${active}`}
                className="spotlight-content"
                initial={{ opacity: 0, filter: 'blur(8px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                {/* Compact Header */}
                <div className="spotlight-head">
                  <span className="spotlight-badge" data-brand={net.brand}>
                    {net.icon}
                  </span>
                  <div className="spotlight-head-info">
                    <div className="spotlight-name-row">
                      <h3 className="spotlight-name">{net.name}</h3>
                      <span className="spotlight-handle">{net.handle}</span>
                    </div>
                    <a
                      href={net.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="spotlight-open-btn"
                    >
                      {en ? net.cta.en : net.cta.es}
                    </a>
                  </div>
                </div>

                {/* Feed Cards */}
                <div className="spotlight-feed">
                  {feedItems.map((item, idx) => {
                    const isExt = item.external
                    return (
                      <a
                        key={idx}
                        href={item.href}
                        {...(isExt ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="spotlight-card"
                      >
                        {item.repoName && (
                          <span className="spotlight-card-repo">
                            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
                              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                            </svg>
                            {item.repoName}
                          </span>
                        )}
                        <span className="spotlight-card-title">
                          {en ? item.title.en : item.title.es}
                        </span>
                        <span className="spotlight-card-meta">
                          {item.lang && (
                            <span className="spotlight-card-lang">
                              <span className="spotlight-lang-dot" style={{ background: langColor(item.lang) }} />
                              {item.lang}
                            </span>
                          )}
                          {!item.lang && (en ? item.meta.en : item.meta.es)}
                          {isExt && (
                            <svg className="spotlight-card-ext" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
                              <path d="M3.5 1h7.5v7.5m0-7.5L3 9" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </span>
                      </a>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Dock */}
        <div
          className="orbit-dock"
          role="tablist"
          aria-label={en ? 'Social networks' : 'Redes sociales'}
        >
          {NETWORKS.map((n, i) => (
            <button
              key={n.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className="dock-medallion"
              data-active={i === active ? '' : undefined}
              data-brand={n.brand}
              onClick={() => selectNetwork(i)}
            >
              {i === active && (
                <motion.span
                  className="dock-medallion-glow"
                  layoutId="social-dock-glow"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="dock-medallion-icon" data-brand={n.brand}>
                {n.icon}
              </span>
              <span className="dock-medallion-label">
                {en ? n.dockLabel.en : n.dockLabel.es}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="orbit-bottom-fade" aria-hidden="true" />
    </section>
  )
}
