'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { SOCIAL_LINKS } from '@/lib/constants'
import { AnimatedCount } from '@/components/motion/animated-count'

const CYCLE_MS = 4200
const RESUME_MS = 8000

interface Network {
  id: string
  href: string
  name: string
  handle: string
  brand: string
  dockLabel: { es: string; en: string }
  desc: { es: string; en: string }
  topics: { es: readonly string[]; en: readonly string[] }
  preview: { es: string; en: string }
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
    desc: {
      es: 'Detrás de cámaras de cada proyecto: flujos reales de código, arquitectura en producción y demos en video corto.',
      en: 'Behind the scenes of every project: real code flows, production architecture, and short video demos.',
    },
    topics: {
      es: ['Arquitectura en producción', 'Demos en video', 'Código real'],
      en: ['Production architecture', 'Video demos', 'Real code'],
    },
    preview: {
      es: 'Implementando KDS en tiempo real con Supabase y WebSockets',
      en: 'Implementing real-time KDS with Supabase and WebSockets',
    },
    cta: { es: 'Seguir en Instagram', en: 'Follow on Instagram' },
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
    desc: {
      es: 'Artículos sobre arquitectura de software, automatización con IA y lecciones de proyectos reales en producción.',
      en: 'Articles on software architecture, AI automation, and lessons from real production projects.',
    },
    topics: {
      es: ['SEO técnico', 'Gestión de proyectos', 'Casos reales'],
      en: ['Technical SEO', 'Project management', 'Real cases'],
    },
    preview: {
      es: '5 patrones de arquitectura que redujeron el LCP un 60 %',
      en: '5 architecture patterns that reduced LCP by 60%',
    },
    cta: { es: 'Conectar en LinkedIn', en: 'Connect on LinkedIn' },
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
    desc: {
      es: 'Novedades de la consultoría, logros del equipo y oportunidades de colaboración con la firma.',
      en: 'Consultancy updates, team achievements, and collaboration opportunities with the firm.',
    },
    topics: {
      es: ['Equipo', 'Novedades', 'Colaboración'],
      en: ['Team', 'Updates', 'Collaboration'],
    },
    preview: {
      es: 'Bienvenida al equipo: nueva directora de crecimiento y marketing',
      en: 'Welcome aboard: new Head of Growth and Marketing',
    },
    cta: { es: 'Seguir empresa', en: 'Follow company' },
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
    desc: {
      es: 'Tips rápidos de tecnología, demos de IA en 60 segundos y tendencias de desarrollo que importan.',
      en: 'Quick tech tips, 60-second AI demos, and development trends that matter.',
    },
    topics: {
      es: ['Tips de código', 'Demos de IA', 'Tendencias'],
      en: ['Code tips', 'AI demos', 'Trends'],
    },
    preview: {
      es: 'Automatiza tu deploy en 60 segundos con Vercel',
      en: 'Automate your deploy in 60 seconds with Vercel',
    },
    cta: { es: 'Seguir en TikTok', en: 'Follow on TikTok' },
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
    desc: {
      es: 'Comentarios en tiempo real sobre web, inteligencia artificial, Next.js y herramientas de desarrollo.',
      en: 'Real-time commentary on web, artificial intelligence, Next.js, and developer tooling.',
    },
    topics: {
      es: ['Web en vivo', 'Next.js', 'IA aplicada'],
      en: ['Live web', 'Next.js', 'Applied AI'],
    },
    preview: {
      es: 'El futuro de los Core Web Vitals después de INP',
      en: 'The future of Core Web Vitals after INP',
    },
    cta: { es: 'Seguir en X', en: 'Follow on X' },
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
    desc: {
      es: 'Publicaciones más extensas sobre casos de estudio, novedades tecnológicas y la comunidad.',
      en: 'Longer posts about case studies, tech news, and the community.',
    },
    topics: {
      es: ['Casos de estudio', 'Comunidad', 'Tecnología'],
      en: ['Case studies', 'Community', 'Technology'],
    },
    preview: {
      es: 'Cómo elegimos el stack para un despacho de inmigración',
      en: 'How we chose the stack for an immigration firm',
    },
    cta: { es: 'Seguir en Facebook', en: 'Follow on Facebook' },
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
    desc: {
      es: 'Código abierto, herramientas internas liberadas y proyectos experimentales de IA y automatización.',
      en: 'Open source, released internal tools, and experimental AI and automation projects.',
    },
    topics: {
      es: ['Código abierto', 'Herramientas', 'Experimentos'],
      en: ['Open source', 'Tools', 'Experiments'],
    },
    preview: {
      es: 'Nuevo repo: plantilla Next.js con SEO técnico integrado',
      en: 'New repo: Next.js template with built-in technical SEO',
    },
    cta: { es: 'Explorar GitHub', en: 'Explore GitHub' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
]

interface Star {
  x: number
  y: number
  z: number
  r: number
  baseAlpha: number
  twinkleSpeed: number
  twinkleOffset: number
}

interface Comet {
  angle: number
  speed: number
  brightness: number
}

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    let mouseX = 0.5
    let mouseY = 0.5
    let targetMouseX = 0.5
    let targetMouseY = 0.5
    let running = true

    const stars: Star[] = Array.from({ length: 50 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 0.7,
      r: 0.5 + Math.random() * 1.5,
      baseAlpha: 0.15 + Math.random() * 0.55,
      twinkleSpeed: 0.5 + Math.random() * 2,
      twinkleOffset: Math.random() * Math.PI * 2,
    }))

    const comets: Comet[] = [
      { angle: 0, speed: 0.18, brightness: 0.9 },
      { angle: (Math.PI * 2) / 3, speed: 0.14, brightness: 0.7 },
      { angle: (Math.PI * 4) / 3, speed: 0.21, brightness: 0.6 },
    ]

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const handleMouse = (e: MouseEvent) => {
      targetMouseX = e.clientX / window.innerWidth
      targetMouseY = e.clientY / window.innerHeight
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })

    const tick = (time: number) => {
      if (!running) return
      const t = time * 0.001

      mouseX += (targetMouseX - mouseX) * 0.06
      mouseY += (targetMouseY - mouseY) * 0.06

      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const orx = Math.min(w * 0.32, 200)
      const ory = Math.min(h * 0.3, 120)

      for (const star of stars) {
        const parallax = (1 - star.z) * 12
        const px = star.x * w + (mouseX - 0.5) * parallax * 2
        const py = star.y * h + (mouseY - 0.5) * parallax * 2
        const twinkle =
          0.5 +
          0.5 * Math.sin(t * star.twinkleSpeed + star.twinkleOffset)
        const alpha = star.baseAlpha * twinkle
        ctx.beginPath()
        ctx.arc(px, py, star.r * star.z, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 190, 255, ${alpha})`
        ctx.fill()
      }

      ctx.save()
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)'
      ctx.lineWidth = 1
      ctx.shadowColor = 'rgba(139, 92, 246, 0.3)'
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.ellipse(cx, cy, orx * 1.35, ory * 1.35, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(cx, cy, orx * 0.85, ory * 0.85, 0.35, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      for (const comet of comets) {
        comet.angle += comet.speed * 0.016
        const trailLen = 6
        for (let j = trailLen; j >= 0; j--) {
          const a = comet.angle - j * 0.08
          const px = cx + Math.cos(a) * orx * 1.35
          const py = cy + Math.sin(a) * ory * 1.35
          const alpha = comet.brightness * (1 - j / trailLen) * 0.7
          const r = j === 0 ? 2.5 : 1.5 - j * 0.15
          ctx.beginPath()
          ctx.arc(px, py, Math.max(r, 0.4), 0, Math.PI * 2)
          ctx.fillStyle = `rgba(167, 139, 250, ${alpha})`
          ctx.fill()
        }
      }

      requestAnimationFrame(tick)
    }

    const raf = requestAnimationFrame(tick)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="orbit-canvas"
      aria-hidden="true"
    />
  )
}

export function PublicBuild({ en }: { en: boolean }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pauseRef = useRef(false)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!pauseRef.current) {
        setActive((p) => (p + 1) % NETWORKS.length)
      }
    }, CYCLE_MS)
    return () => clearInterval(id)
  }, [])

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

  const togglePause = useCallback(() => {
    clearTimeout(resumeTimer.current)
    if (pauseRef.current) {
      pauseRef.current = false
      setPaused(false)
    } else {
      pauseRef.current = true
      setPaused(true)
    }
  }, [])

  const net = NETWORKS[active]
  const topics = en ? net.topics.en : net.topics.es

  return (
    <section
      className="trust-public orbit-band"
      aria-labelledby="publico-title"
    >
      <div className="orbit-top-fade" aria-hidden="true" />

      <img
        src="/visuals/orbit-nebula-studio.webp"
        alt=""
        aria-hidden="true"
        className="orbit-nebula-bg"
      />

      <StarCanvas />

      <div className="orbit-stage">
        <div className="orbit-status" aria-hidden="true">
          <span className="orbit-status-dot" />
          <span>
            {en
              ? 'Building in public · 7 channels'
              : 'Construyendo en público · 7 canales'}
          </span>
        </div>

        <h2 className="orbit-title" id="publico-title">
          {en ? 'Building in public' : 'Construimos en público'}
        </h2>

        <div className="orbit-layout">
          <div className="orbit-arena" aria-hidden="true">
            <div className="orbit-ring orbit-ring-outer" />
            <div className="orbit-ring orbit-ring-inner" />
            <div className="orbit-floor" />

            <div className="orbit-core" data-orbit-core="true">
              <span className="orbit-core-aura" />
              <span className="orbit-core-num">
                <AnimatedCount target={25000} suffix="+" />
              </span>
              <span className="orbit-core-label">
                {en ? 'followers' : 'seguidores'}
              </span>
            </div>

            {NETWORKS.map((n, i) => (
              <button
                key={n.id}
                type="button"
                className="orbit-node"
                data-orbit-node="true"
                data-brand={n.brand}
                data-active={i === active ? '' : undefined}
                style={{ '--i': i } as React.CSSProperties}
                onClick={() => selectNetwork(i)}
                aria-label={n.name}
              >
                <span className="orbit-icon" data-brand={n.brand}>
                  {n.icon}
                </span>
              </button>
            ))}
          </div>

          <div className="spotlight" aria-live="polite">
            <div className="spotlight-progress" key={`bar-${active}`}>
              <div
                className="spotlight-bar"
                style={
                  paused ? { animationPlayState: 'paused' } : undefined
                }
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`spot-${active}`}
                className="spotlight-content"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 28,
                  mass: 0.8,
                }}
              >
                <div className="spotlight-head">
                  <span
                    className="spotlight-badge"
                    data-brand={net.brand}
                  >
                    {net.icon}
                  </span>
                  <div>
                    <div className="spotlight-name-row">
                      <h3 className="spotlight-name">{net.name}</h3>
                      <span className="spotlight-active">
                        {en ? 'Active channel' : 'Canal activo'}
                      </span>
                    </div>
                    <p className="spotlight-handle">{net.handle}</p>
                  </div>
                </div>

                <p className="spotlight-desc">
                  {en ? net.desc.en : net.desc.es}
                </p>

                <div className="spotlight-chips">
                  {topics.map((t) => (
                    <span key={t} className="spotlight-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="spotlight-preview">
                  <div className="spotlight-preview-bar" />
                  <p className="spotlight-preview-text">
                    {en ? net.preview.en : net.preview.es}
                  </p>
                  <div className="spotlight-preview-shimmer" />
                </div>

                <div className="spotlight-controls">
                  <a
                    href={net.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="spotlight-cta"
                  >
                    {en ? net.cta.en : net.cta.es}
                    <span aria-hidden="true"> →</span>
                  </a>
                  <button
                    type="button"
                    className="spotlight-pause"
                    onClick={togglePause}
                    aria-label={
                      paused
                        ? en
                          ? 'Resume'
                          : 'Reanudar'
                        : en
                          ? 'Pause'
                          : 'Pausar'
                    }
                  >
                    {paused ? (
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M6.3 2.84A1.5 1.5 0 0 0 4 4.11v11.78a1.5 1.5 0 0 0 2.3 1.27l9.344-5.891a1.5 1.5 0 0 0 0-2.538L6.3 2.841Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M5.75 3a.75.75 0 0 0-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 0 0 .75-.75V3.75A.75.75 0 0 0 7.25 3h-1.5ZM12.75 3a.75.75 0 0 0-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 0 0 .75-.75V3.75a.75.75 0 0 0-.75-.75h-1.5Z" />
                      </svg>
                    )}
                    <span>
                      {paused
                        ? en
                          ? 'Resume'
                          : 'Reanudar'
                        : en
                          ? 'Pause'
                          : 'Pausar'}
                    </span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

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
              className="dock-pill"
              data-active={i === active ? '' : undefined}
              data-brand={n.brand}
              onClick={() => selectNetwork(i)}
            >
              {i === active && (
                <motion.span
                  className="dock-pill-active"
                  layoutId="social-dock-active"
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
              <span className="dock-icon" data-brand={n.brand}>
                {n.icon}
              </span>
              <span>{en ? n.dockLabel.en : n.dockLabel.es}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="orbit-bottom-fade" aria-hidden="true" />
    </section>
  )
}
