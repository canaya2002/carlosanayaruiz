'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import Image from 'next/image'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'motion/react'
import { SOCIAL_LINKS } from '@/lib/constants'

const CYCLE_MS = 4200
const RESUME_MS = 8000

function glowVars(hex: string) {
  const dark = hex === '#000000' || hex === '#181717' || hex === '#0F172A'
  const c = dark ? '100,116,139' : hexToRgb(hex)
  return {
    '--social-accent': hex === '#000000' || hex === '#181717' ? '#475569' : hex,
    '--social-glow': `rgba(${c},0.16)`,
    '--social-glow-b': `rgba(${c},0.10)`,
    '--social-glow-c': `rgba(${c},0.11)`,
    '--social-halo': `rgba(${c},0.22)`,
    '--social-shadow': `rgba(${c},0.18)`,
  } as React.CSSProperties
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '')
  const n = parseInt(h, 16)
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
}

interface FeedItem {
  title: { es: string; en: string }
  meta: { es: string; en: string }
  href: string
  external?: boolean
  repoName?: string
  lang?: string
  cover?: string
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
  brandColor: string
}

const NETWORKS: readonly Network[] = [
  {
    id: 'instagram',
    href: SOCIAL_LINKS.instagram,
    name: 'Instagram',
    handle: '@carlosanayadev',
    brand: 'instagram',
    brandColor: '#E4405F',
    dockLabel: { es: 'Instagram', en: 'Instagram' },
    feed: [
      { title: { es: 'Automatizar la facturación CFDI 4.0: cómo funciona, costo y ejemplo', en: 'Automating CFDI 4.0 invoicing: how it works, cost & example' }, meta: { es: 'Automatización · Dic 2026', en: 'Automation · Dec 2026' }, href: '/es/blog/automatizar-facturacion-cfdi-4-0', cover: '/blog/automatizar-facturacion-cfdi-4-0-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'Reporte de ventas en Excel vs dashboard: cuándo dar el salto', en: 'Excel sales reports vs live dashboards: when to make the switch' }, meta: { es: 'Datos · Dic 2026', en: 'Data · Dec 2026' }, href: '/es/blog/reporte-de-ventas-excel-vs-dashboard', cover: '/blog/reporte-de-ventas-excel-vs-dashboard-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FD5949" />
            <stop offset="45%" stopColor="#D6249F" />
            <stop offset="100%" stopColor="#285AEB" />
          </linearGradient>
        </defs>
        <path fill="url(#ig-brand-grad)" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    href: SOCIAL_LINKS.linkedin,
    name: 'LinkedIn',
    handle: 'Carlos Anaya Ruiz',
    brand: 'linkedin',
    brandColor: '#0A66C2',
    dockLabel: { es: 'LinkedIn Personal', en: 'LinkedIn Personal' },
    feed: [
      { title: { es: 'Integración con SAP Business One: opciones, tiempos y costos', en: 'SAP Business One integration: options, timelines & costs' }, meta: { es: 'Arquitectura · Dic 2026', en: 'Architecture · Dec 2026' }, href: '/es/blog/integracion-sap-business-one', cover: '/blog/integracion-sap-business-one-portada-carlos-anaya-ruiz.webp' },
      { title: { es: '¿ERP o software a la medida? Cómo decidir según tu operación', en: 'ERP vs custom software: how to decide for your operation' }, meta: { es: 'Consultoría · Dic 2026', en: 'Consultancy · Dec 2026' }, href: '/es/blog/erp-o-software-a-la-medida', cover: '/blog/erp-o-software-a-la-medida-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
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
    brandColor: '#0A66C2',
    dockLabel: { es: 'LinkedIn Empresa', en: 'LinkedIn Company' },
    feed: [
      { title: { es: 'Cómo elegir una empresa de desarrollo de software en México', en: 'How to choose a custom software consultancy in Mexico' }, meta: { es: 'Guía · Dic 2026', en: 'Guide · Dec 2026' }, href: '/es/blog/como-elegir-empresa-desarrollo-software', cover: '/blog/como-elegir-empresa-desarrollo-software-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'Portal de proveedores: qué es, módulos y cuánto cuesta', en: 'Supplier portals: modules, architecture & real cost' }, meta: { es: 'Portales · Dic 2026', en: 'Portals · Dec 2026' }, href: '/es/blog/portal-de-proveedores', cover: '/blog/portal-de-proveedores-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir página →', en: 'Open page →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#0A66C2" d="M12 2L3 6v15h6v-5h6v5h6V6l-9-4zm-4 11H6v-2h2v2zm0-4H6V7h2v2zm5 4h-2v-2h2v2zm0-4h-2V7h2v2zm5 4h-2v-2h2v2zm0-4h-2V7h2v2z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    href: SOCIAL_LINKS.tiktok,
    name: 'TikTok',
    handle: '@carlosanayaruiz',
    brand: 'tiktok',
    brandColor: '#000000',
    dockLabel: { es: 'TikTok', en: 'TikTok' },
    feed: [
      { title: { es: 'RAG explicado: cómo darle a la IA el conocimiento de tu empresa', en: 'RAG explained: giving AI your company\'s real knowledge' }, meta: { es: 'IA Aplicada · Blog', en: 'Applied AI · Blog' }, href: '/es/blog/que-es-rag-inteligencia-artificial', cover: '/blog/que-es-rag-inteligencia-artificial-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'ChatGPT vs Claude vs Gemini: cuál conviene a tu negocio', en: 'ChatGPT vs Claude vs Gemini: which fits your business' }, meta: { es: 'IA Aplicada · Blog', en: 'Applied AI · Blog' }, href: '/es/blog/chatgpt-vs-claude-vs-gemini-empresas', cover: '/blog/chatgpt-vs-claude-vs-gemini-empresas-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#25F4EE" d="M15.8 5.2a4.3 4.3 0 0 1-1.06-2.8h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.06c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V8.41a7.35 7.35 0 0 0 4.3 1.38V6.7s-1.88.09-3.24-1.5Z" />
        <path fill="#FE2C55" d="M17.2 6.4a4.3 4.3 0 0 1-1.06-2.8h-3.09V16a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48v-3.16c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.61a7.35 7.35 0 0 0 4.3 1.38V7.9s-1.88.09-3.24-1.5Z" />
        <path fill="#0F172A" d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    href: SOCIAL_LINKS.x,
    name: 'X',
    handle: '@CarlosAnayaRuiz',
    brand: 'x',
    brandColor: '#000000',
    dockLabel: { es: 'X', en: 'X' },
    feed: [
      { title: { es: 'Deploy en Vercel sin sorpresas en la factura', en: 'Deploying on Vercel without billing surprises' }, meta: { es: 'Infraestructura · Dic 2026', en: 'Infrastructure · Dec 2026' }, href: '/es/blog/deploy-vercel-costos-control', cover: '/blog/deploy-vercel-costos-control-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'Inngest: jobs en background sin administrar servidores', en: 'Inngest: serverless background jobs without managing servers' }, meta: { es: 'Backend · Dic 2026', en: 'Backend · Dec 2026' }, href: '/es/blog/inngest-jobs-background-serverless', cover: '/blog/inngest-jobs-background-serverless-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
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
    brandColor: '#1877F2',
    dockLabel: { es: 'Facebook', en: 'Facebook' },
    feed: [
      { title: { es: 'Cómo integrar CONTPAQi con tu tienda en línea o tu CRM', en: 'Integrating CONTPAQi with your online store or CRM' }, meta: { es: 'Integraciones · Dic 2026', en: 'Integrations · Dec 2026' }, href: '/es/blog/integrar-contpaqi-tienda-en-linea-crm', cover: '/blog/integrar-contpaqi-tienda-en-linea-crm-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'Cómo automatizar la cobranza y las cuentas por cobrar', en: 'Automating accounts receivable and payment follow-ups' }, meta: { es: 'Automatización · Dic 2026', en: 'Automation · Dec 2026' }, href: '/es/blog/automatizar-cobranza-cuentas-por-cobrar', cover: '/blog/automatizar-cobranza-cuentas-por-cobrar-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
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
    brandColor: '#181717',
    dockLabel: { es: 'GitHub', en: 'GitHub' },
    feed: [
      { repoName: 'canaya2002/cfdi-mx', title: { es: 'Librería y CLI en Python sin dependencias para parsear y validar XML de CFDI 4.0 (SAT México).', en: 'Zero-dependency Python library & CLI to parse, validate and export CFDI 4.0 XML.' }, meta: { es: 'Python', en: 'Python' }, href: 'https://github.com/canaya2002/cfdi-mx', external: true, lang: 'Python' },
      { repoName: 'canaya2002/carlosanayaruiz', title: { es: 'Código fuente de carlosanayaruiz.com: Next.js, TypeScript, i18n y demos interactivas.', en: 'Source code of carlosanayaruiz.com: Next.js, TypeScript, i18n and live demos.' }, meta: { es: 'TypeScript', en: 'TypeScript' }, href: 'https://github.com/canaya2002/carlosanayaruiz', external: true, lang: 'TypeScript' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    id: 'medium',
    href: SOCIAL_LINKS.medium,
    name: 'Medium',
    handle: '@carlosanayaruiz',
    brand: 'medium',
    brandColor: '#000000',
    dockLabel: { es: 'Medium', en: 'Medium' },
    feed: [
      { title: { es: 'Cómo medir el ROI de un dashboard: lo que revela y lo que esconde', en: 'Measuring dashboard ROI: what it reveals and what it hides' }, meta: { es: 'Datos · Dic 2026', en: 'Data · Dec 2026' }, href: '/es/blog/como-medir-roi-dashboard', cover: '/blog/power-bi-vs-dashboard-a-la-medida-portada-carlos-anaya-ruiz.webp' },
      { title: { es: 'Next.js App Router: guía completa para producción', en: 'Next.js App Router: full guide for production' }, meta: { es: 'Frontend · Dic 2026', en: 'Frontend · Dec 2026' }, href: '/es/blog/nextjs-app-router-guia-completa', cover: '/blog/nextjs-app-router-guia-completa-portada-carlos-anaya-ruiz.webp' },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
      </svg>
    ),
  },
  {
    id: 'crunchbase',
    href: SOCIAL_LINKS.crunchbase,
    name: 'Crunchbase',
    handle: 'Carlos Anaya Ruiz',
    brand: 'crunchbase',
    brandColor: '#0288D1',
    dockLabel: { es: 'Crunchbase', en: 'Crunchbase' },
    feed: [
      { title: { es: 'Perfil de la consultora: equipo, servicios y proyectos verificados.', en: 'Consultancy profile: verified team, services and projects.' }, meta: { es: 'Perfil corporativo', en: 'Corporate profile' }, href: SOCIAL_LINKS.crunchbase, external: true },
      { title: { es: 'Software a la medida para empresas de cualquier país.', en: 'Custom software for businesses in any country.' }, meta: { es: 'Consultora · México', en: 'Consultancy · Mexico' }, href: SOCIAL_LINKS.crunchbase, external: true },
    ],
    cta: { es: 'Abrir perfil →', en: 'Open profile →' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 0H2.4A2.4 2.4 0 0 0 0 2.4v19.2A2.4 2.4 0 0 0 2.4 24h19.2a2.4 2.4 0 0 0 2.4-2.4V2.4A2.4 2.4 0 0 0 21.6 0zM7.045 14.465a2.175 2.175 0 0 1-3.258-2.457c.37-.903 1.275-1.44 2.228-1.371l-.003-.062V7.2h1.2v7.2h-.06l-.107.065zm9.21 1.03A3.42 3.42 0 1 1 18.78 12a3.42 3.42 0 0 1-2.527 3.495zM15 12a1.98 1.98 0 1 0 1.98-1.98A1.98 1.98 0 0 0 15 12z" />
      </svg>
    ),
  },
]

function langColor(lang: string) {
  if (lang === 'Python') return '#3572A5'
  if (lang === 'TypeScript') return '#3178C6'
  return '#888'
}

function useDockMagnification() {
  const mouseX = useMotionValue(-1000)
  const dockRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback(
    (e: React.PointerEvent) => {
      const rect = dockRef.current?.getBoundingClientRect()
      if (!rect) return
      mouseX.set(e.clientX - rect.left)
    },
    [mouseX]
  )

  const handleLeave = useCallback(() => {
    mouseX.set(-1000)
  }, [mouseX])

  return { mouseX, dockRef, handleMove, handleLeave }
}

function DockIcon({
  mouseX,
  children,
  ...buttonProps
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>
  children: React.ReactNode
} & Omit<React.ComponentProps<typeof motion.button>, 'style'> & { style?: React.CSSProperties }) {
  const ref = useRef<HTMLButtonElement>(null)

  const distance = useTransform(mouseX, (val: number) => {
    const el = ref.current
    if (!el) return 200
    const rect = el.getBoundingClientRect()
    const parent = el.parentElement?.getBoundingClientRect()
    if (!parent) return 200
    const center = rect.left - parent.left + rect.width / 2
    return Math.abs(val - center)
  })

  const scale = useTransform(distance, [0, 80, 180], [1.3, 1.08, 1])
  const y = useTransform(distance, [0, 80, 180], [-6, -2, 0])
  const springScale = useSpring(scale, { stiffness: 300, damping: 24 })
  const springY = useSpring(y, { stiffness: 300, damping: 24 })

  return (
    <motion.button
      ref={ref}
      {...buttonProps}
      style={{ ...buttonProps.style, scale: springScale, y: springY }}
    >
      {children}
    </motion.button>
  )
}

export function PublicBuild({ en }: { en: boolean }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pauseRef = useRef(false)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { mouseX, dockRef, handleMove, handleLeave } = useDockMagnification()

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

  useEffect(() => {
    if (typeof window === 'undefined') return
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

  const net = NETWORKS[active]
  const feedItems = useMemo(() => net.feed, [net])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const rawY = useTransform(scrollYProgress, [0, 0.3], [40, 0])
  const rawOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1])
  const entranceY = useSpring(rawY, { stiffness: 120, damping: 20 })
  const entranceOpacity = useSpring(rawOpacity, { stiffness: 120, damping: 20 })

  const sectionStyle = useMemo(
    () => glowVars(net.brandColor),
    [net.brandColor]
  )

  return (
    <section
      ref={sectionRef}
      className="trust-public social-band"
      aria-labelledby="publico-title"
      style={sectionStyle}
    >
      {/* Aurora atmosphere */}
      <div className="v5-social-aurora" aria-hidden="true">
        <span
          style={{
            width: 400,
            height: 400,
            top: '-10%',
            right: '5%',
            background: `rgba(${hexToRgb(net.brandColor === '#000000' || net.brandColor === '#181717' ? '#475569' : net.brandColor)}, 0.2)`,
          }}
        />
        <span
          style={{
            width: 300,
            height: 300,
            bottom: '5%',
            left: '-5%',
            background: `rgba(${hexToRgb(net.brandColor === '#000000' || net.brandColor === '#181717' ? '#475569' : net.brandColor)}, 0.14)`,
          }}
        />
      </div>

      <motion.div
        className="social-stage"
        style={{ y: entranceY, opacity: entranceOpacity }}
      >
        {/* ── Header ── */}
        <div className="social-header">
          <div className="social-status" aria-hidden="true">
            <span className="social-status-dot" />
            <span>
              {en
                ? 'Building in public · 9 channels'
                : 'Construyendo en público · 9 canales'}
            </span>
          </div>

          <h2 className="social-title" id="publico-title">
            {en ? 'Building in public' : 'Construimos en público'}
          </h2>

          <div className="social-counter">
            <span
              className="social-counter-num"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              25,000+
            </span>
            <span className="social-counter-label">
              {en
                ? 'followers across platforms'
                : 'seguidores en todas las plataformas'}
            </span>
          </div>
        </div>

        {/* ── Interactive hub ── */}
        <div
          className="social-hub"
          onMouseEnter={hoverPause}
          onMouseLeave={hoverResume}
          onFocus={hoverPause}
          onBlur={hoverResume}
        >
          {/* ── Icon dock (3×3 grid) ── */}
          <div
            ref={dockRef}
            className="social-dock"
            role="tablist"
            aria-label={en ? 'Social networks' : 'Redes sociales'}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
          >
            {NETWORKS.map((n, i) => (
              <DockIcon
                key={n.id}
                mouseX={mouseX}
                type="button"
                role="tab"
                aria-selected={i === active}
                className="social-icon-btn"
                data-active={i === active ? '' : undefined}
                data-brand={n.brand}
                onClick={() => selectNetwork(i)}
                aria-label={en ? n.dockLabel.en : n.dockLabel.es}
                style={{ '--i': i } as React.CSSProperties}
              >
                {i === active && (
                  <motion.span
                    className="social-active-ring v5-ring"
                    layoutId="social-active-ring"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className="social-icon-svg" data-brand={n.brand}>
                  {n.icon}
                </span>
                <span className="social-icon-label">
                  {en ? n.dockLabel.en : n.dockLabel.es}
                </span>
              </DockIcon>
            ))}
          </div>

          {/* ── Cycle progress ── */}
          <div className="social-progress" key={`bar-${active}`}>
            <div
              className="social-progress-fill"
              style={
                paused ? { animationPlayState: 'paused' } : undefined
              }
            />
          </div>

          {/* ── Spotlight panel ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`feed-${active}`}
              className="social-spotlight"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26, mass: 0.8 }}
            >
              <div
                className="v5-spot-glare"
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at 30% 20%, rgba(${hexToRgb(net.brandColor === '#000000' || net.brandColor === '#181717' ? '#475569' : net.brandColor)}, 0.06) 0%, transparent 60%)`,
                }}
              />
              <div className="social-spotlight-head">
                <span className="social-spotlight-badge" data-brand={net.brand}>
                  {net.icon}
                </span>
                <div className="social-spotlight-info">
                  <div className="social-spotlight-name-row">
                    <h3 className="social-spotlight-name">{net.name}</h3>
                    <span className="social-spotlight-handle">
                      {net.handle}
                    </span>
                  </div>
                  <a
                    href={net.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="social-spotlight-cta"
                  >
                    {en ? net.cta.en : net.cta.es}
                  </a>
                </div>
              </div>

              <div className="social-spotlight-feed">
                {feedItems.map((item, idx) => {
                  const isExt = item.external
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      {...(isExt
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="social-feed-card"
                    >
                      {item.cover && (
                        <span className="social-feed-thumb">
                          <Image
                            src={item.cover}
                            alt=""
                            width={480}
                            height={270}
                            sizes="(min-width: 640px) 240px, 90vw"
                            loading="lazy"
                            unoptimized
                          />
                        </span>
                      )}
                      <span className="social-feed-body">
                        {item.repoName && (
                          <span className="social-feed-repo">
                            <svg
                              viewBox="0 0 16 16"
                              width="14"
                              height="14"
                              aria-hidden="true"
                              fill="currentColor"
                            >
                              <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                            </svg>
                            {item.repoName}
                          </span>
                        )}
                        <span className="social-feed-pill">
                          {item.lang
                            ? item.lang
                            : (en ? item.meta.en : item.meta.es)}
                        </span>
                        <span className="social-feed-title">
                          {en ? item.title.en : item.title.es}
                        </span>
                        <span className="social-feed-meta">
                          {item.lang && (
                            <span className="social-feed-lang">
                              <span
                                className="social-lang-dot"
                                style={{ background: langColor(item.lang) }}
                              />
                              {item.lang}
                            </span>
                          )}
                          {!item.lang && (en ? 'Read article' : 'Leer artículo')}
                          {isExt && (
                            <svg
                              className="social-feed-ext"
                              viewBox="0 0 12 12"
                              width="11"
                              height="11"
                              aria-hidden="true"
                            >
                              <path
                                d="M3.5 1h7.5v7.5m0-7.5L3 9"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                      </span>
                      <span className="social-feed-arrow" aria-hidden="true">→</span>
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Founder strip ── */}
        <div className="social-founder-strip">
          <span className="social-founder-name">Carlos Anaya Ruiz</span>
          <span className="social-founder-role">
            {en
              ? 'Tech Entrepreneur · Engineer · Influencer'
              : 'Emprendedor tech · Ingeniero · Influencer'}
          </span>
          <span className="social-founder-stats">
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
              40+
            </span>{' '}
            {en ? 'projects' : 'proyectos'}
            <span aria-hidden="true"> · </span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
              25
            </span>{' '}
            {en ? 'companies' : 'empresas'}
            <span aria-hidden="true"> · </span>
            {en ? 'First version in 5 days' : 'Primera versión en 5 días'}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
