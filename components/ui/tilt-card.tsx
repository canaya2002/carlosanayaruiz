'use client'

import { useRef, useEffect, useCallback, type ReactNode, type ElementType } from 'react'

type TiltCardProps<T extends ElementType = 'div'> = {
  as?: T
  maxTilt?: number
  children: ReactNode
  className?: string
  [key: string]: unknown
}

export function TiltCard<T extends ElementType = 'div'>({
  as,
  maxTilt = 7,
  children,
  className,
  ...rest
}: TiltCardProps<T>) {
  const ref = useRef<HTMLElement>(null)
  const raf = useRef(0)
  const enabled = useRef(false)

  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine)')
    const rm = matchMedia('(prefers-reduced-motion: reduce)')
    const check = () => { enabled.current = mq.matches && !rm.matches }
    check()
    mq.addEventListener('change', check)
    rm.addEventListener('change', check)
    return () => {
      mq.removeEventListener('change', check)
      rm.removeEventListener('change', check)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!enabled.current || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--ry', `${(nx * maxTilt).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-ny * maxTilt).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`)
      el.dataset.tilting = 'true'
    })
  }, [maxTilt])

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(raf.current)
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    delete el.dataset.tilting
  }, [])

  const Tag = (as || 'div') as ElementType
  return (
    <Tag
      ref={ref}
      className={`tilt-3d${className ? ` ${className}` : ''}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
