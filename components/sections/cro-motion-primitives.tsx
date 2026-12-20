'use client'

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react'
import { useRef, useState, useCallback, type ReactNode, type CSSProperties } from 'react'

// ─── 1. BlurReveal ──────────────────────────────────────────────────────────

interface BlurRevealProps {
  children: ReactNode
  delay?: number
  once?: boolean
  hero?: boolean
  className?: string
}

export function BlurReveal({
  children,
  delay = 0,
  once = true,
  hero = false,
  className,
}: BlurRevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  const initial = { opacity: 0, y: 20, filter: 'blur(10px)' }
  const animate = { opacity: 1, y: 0, filter: 'blur(0px)' }
  const transition = { delay, duration: 0.6, ease: [0.2, 0.75, 0.15, 1] as const }

  if (hero) {
    return (
      <motion.div
        className={className}
        initial={initial}
        animate={animate}
        transition={transition}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once, amount: 0.15 }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}

// ─── 2. SpotlightTiltCard ───────────────────────────────────────────────────

interface SpotlightTiltCardProps {
  children: ReactNode
  dark?: boolean
  className?: string
  style?: CSSProperties
}

export function SpotlightTiltCard({
  children,
  dark = false,
  className,
  style,
}: SpotlightTiltCardProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [lit, setLit] = useState(false)
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 })

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current || reduced) return
      const rect = ref.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const maxTilt = 8
      rotateY.set((dx / (rect.width / 2)) * maxTilt)
      rotateX.set(-(dy / (rect.height / 2)) * maxTilt)
      const px = ((e.clientX - rect.left) / rect.width) * 100
      const py = ((e.clientY - rect.top) / rect.height) * 100
      setSpotPos({ x: px, y: py })
    },
    [reduced, rotateX, rotateY]
  )

  const handleMouseEnter = useCallback(() => {
    if (!reduced) setLit(true)
  }, [reduced])

  const handleMouseLeave = useCallback(() => {
    setLit(false)
    rotateX.set(0)
    rotateY.set(0)
  }, [rotateX, rotateY])

  const spotlightColor = dark
    ? 'radial-gradient(300px circle at var(--mx) var(--my), rgba(109,40,217,0.25) 0%, rgba(37,99,235,0.1) 50%, transparent 70%)'
    : 'radial-gradient(300px circle at var(--mx) var(--my), rgba(139,92,246,0.3) 0%, rgba(99,102,241,0.1) 50%, transparent 70%)'

  if (reduced) {
    return (
      <div
        className={className}
        style={{
          backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          ...style,
        }}
      >
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: 'preserve-3d',
        backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {lit && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1,
            background: spotlightColor.replace('var(--mx)', `${spotPos.x}%`).replace('var(--my)', `${spotPos.y}%`),
            transition: 'background 0.05s linear',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
    </motion.div>
  )
}

// ─── 3. ParallaxAura ────────────────────────────────────────────────────────

interface ParallaxAuraProps {
  className?: string
}

export function ParallaxAura({ className }: ParallaxAuraProps) {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])

  const orb1Style: CSSProperties = {
    position: 'absolute',
    top: '10%',
    left: '15%',
    width: '45%',
    height: '45%',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(109,40,217,0.35) 0%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  }

  const orb2Style: CSSProperties = {
    position: 'absolute',
    top: '40%',
    right: '10%',
    width: '40%',
    height: '40%',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)',
    filter: 'blur(80px)',
    pointerEvents: 'none',
  }

  const orb3Style: CSSProperties = {
    position: 'absolute',
    bottom: '5%',
    left: '30%',
    width: '35%',
    height: '35%',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)',
    filter: 'blur(50px)',
    pointerEvents: 'none',
  }

  if (reduced) {
    return (
      <div className={className} style={{ position: 'relative' }}>
        <div style={orb1Style} />
        <div style={orb2Style} />
        <div style={orb3Style} />
      </div>
    )
  }

  return (
    <div className={className} style={{ position: 'relative' }}>
      <motion.div style={{ ...orb1Style, y: y1 }} />
      <motion.div style={{ ...orb2Style, y: y2 }} />
      <motion.div style={{ ...orb3Style, y: y3 }} />
    </div>
  )
}

// ─── 4. SprintTimeline ──────────────────────────────────────────────────────

interface SprintStep {
  day: string
  title: string
  detail: string
}

interface SprintTimelineProps {
  steps: SprintStep[]
  en: boolean
}

export function SprintTimeline({ steps }: SprintTimelineProps) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)

  const panelInitial = { opacity: 0, y: 8, filter: 'blur(4px)' }
  const panelAnimate = { opacity: 1, y: 0, filter: 'blur(0px)' }
  const panelExit = { opacity: 0, y: -8, filter: 'blur(4px)' }
  const panelTransition = { duration: 0.3, ease: [0.2, 0.75, 0.15, 1] as const }

  return (
    <div className="cxr-timeline">
      <div className="cxr-timeline-tabs" role="tablist">
        {steps.map((step, i) => (
          <button
            key={step.day}
            role="tab"
            aria-selected={active === i}
            aria-controls={`sprint-panel-${i}`}
            id={`sprint-tab-${i}`}
            className="cxr-timeline-tab"
            onClick={() => setActive(i)}
            style={{ position: 'relative' }}
          >
            {active === i && !reduced && (
              <motion.span
                layoutId="sprint-pill"
                className="cxr-timeline-pill"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 'inherit',
                  zIndex: 0,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            {active === i && reduced && (
              <span
                className="cxr-timeline-pill"
                style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', zIndex: 0 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{step.day}</span>
          </button>
        ))}
      </div>

      <div
        className="cxr-timeline-panel"
        role="tabpanel"
        id={`sprint-panel-${active}`}
        aria-labelledby={`sprint-tab-${active}`}
      >
        {reduced ? (
          <div>
            <div className="cxr-timeline-day">{steps[active].day}</div>
            <div className="cxr-timeline-title">{steps[active].title}</div>
            <div className="cxr-timeline-detail">{steps[active].detail}</div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={panelInitial}
              animate={panelAnimate}
              exit={panelExit}
              transition={panelTransition}
            >
              <div className="cxr-timeline-day">{steps[active].day}</div>
              <div className="cxr-timeline-title">{steps[active].title}</div>
              <div className="cxr-timeline-detail">{steps[active].detail}</div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}

// ─── 5. AnimatedFaq ─────────────────────────────────────────────────────────

interface FaqItem {
  question: string
  answer: string
}

interface AnimatedFaqProps {
  items: FaqItem[]
  en?: boolean
}

export function AnimatedFaq({ items }: AnimatedFaqProps) {
  const reduced = useReducedMotion()
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const toggle = useCallback((i: number) => {
    setOpenIdx(prev => (prev === i ? null : i))
  }, [])

  return (
    <div className="cx-faq">
      {items.map((item, i) => {
        const isOpen = openIdx === i
        return (
          <div key={i} className="cxr-faq-item">
            <button
              className="cxr-faq-question"
              aria-expanded={isOpen}
              onClick={() => toggle(i)}
            >
              <span>{item.question}</span>
              <motion.span
                className="cxr-faq-icon"
                animate={reduced ? undefined : { rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                aria-hidden
              >
                +
              </motion.span>
            </button>

            {reduced ? (
              isOpen && (
                <div className="cxr-faq-answer">
                  <p>{item.answer}</p>
                </div>
              )
            ) : (
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="cxr-faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.2, 0.75, 0.15, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <motion.p
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -4, opacity: 0 }}
                      transition={{ duration: 0.25, delay: 0.05, ease: [0.2, 0.75, 0.15, 1] }}
                    >
                      {item.answer}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        )
      })}
    </div>
  )
}
