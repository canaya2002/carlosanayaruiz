import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

function tick(el: HTMLElement) {
  if (el.dataset.countArmed === '1' || el.children.length > 0) return
  const raw = (el.dataset.countFinal ?? el.textContent ?? '').trim()
  const match = raw.match(/^(\d+)/)
  if (!match) return
  el.dataset.countFinal = raw
  el.dataset.countArmed = '1'
  const target = Number(match[1])
  const rest = raw.slice(match[1].length)
  const finalText = `${target}${rest}`
  const proxy = { n: 0 }
  let tween: gsap.core.Tween | null = null

  const snap = () => {
    if (el.dataset.countDone === '1') return
    el.dataset.countDone = '1'
    tween?.eventCallback('onInterrupt', null)
    tween?.kill()
    el.textContent = finalText
  }

  ScrollTrigger.create({
    trigger: el,
    start: 'top 90%',
    end: 'bottom top',
    onEnter: () => {
      if (el.dataset.countDone === '1' || tween) return
      tween = gsap.to(proxy, {
        n: target,
        duration: 1.1,
        ease: 'power2.out',
        onUpdate: () => {
          if (el.dataset.countDone === '1') return
          el.textContent = `${Math.round(proxy.n)}${rest}`
        },
        onComplete: snap,
        onInterrupt: snap,
      })
    },
    onLeave: () => {
      if (tween && el.dataset.countDone !== '1') snap()
    },
  })
}

export function startMotion(): () => void {
  const fine = window.matchMedia('(pointer: fine) and (min-width: 1100px)').matches
  const cleanups: Array<() => void> = []

  if (fine) {
    lenis = new Lenis({ lerp: 0.12, smoothWheel: true, syncTouch: false })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(raf)
    }
    let frame = requestAnimationFrame(raf)
    const onSnap = () => lenis?.scrollTo(0, { immediate: true })
    window.addEventListener('nav-snap', onSnap)
    cleanups.push(() => {
      cancelAnimationFrame(frame)
      window.removeEventListener('nav-snap', onSnap)
      lenis?.destroy()
      lenis = null
    })
  }

  const showcase = document.querySelector('.showcase')
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.showcase button'))
  const meter = document.querySelector<HTMLElement>('.showcase-meter span')
  if (showcase && buttons.length > 0) {
    ScrollTrigger.create({
      trigger: showcase,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        if (showcase.getAttribute('data-lock') === '1') return
        const index = Math.min(buttons.length - 1, Math.floor(self.progress * buttons.length))
        if (buttons[index]?.getAttribute('aria-pressed') !== 'true') buttons[index]?.click()
        if (meter) meter.style.transform = `scaleX(${self.progress})`
      },
    })
  }

  gsap.utils.toArray<HTMLElement>('.bar-chart i').forEach((bar, i) => {
    gsap.fromTo(
      bar,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.8,
        delay: i * 0.04,
        ease: 'power2.out',
        transformOrigin: 'bottom',
        scrollTrigger: { trigger: bar, start: 'top 90%', once: true },
      }
    )
  })

  document.querySelectorAll<HTMLElement>('.stat-row strong, .kpi-row b, .count-num').forEach(tick)

  /* La trayectoria NO se anima desde JS. Antes un `gsap.fromTo` ponía cada
     tarjeta en opacity 0 y esperaba un ScrollTrigger `once` calculado antes de
     que el héroe y la historia fijada asentaran su alto: con enlace directo, un
     scroll rápido o Lenis, las tarjetas se quedaban invisibles y solo se veía
     el título y la línea. El contenido ahora es visible por defecto; la
     entrada vive en CSS (`.pv-track`) ligada a `view()`, que es determinista. */

  const marquee = document.querySelector<HTMLElement>('.stack-marquee ul')
  if (marquee && fine) {
    let velocity = 1
    ScrollTrigger.create({
      onUpdate: (self) => {
        velocity = 1 + Math.min(2.2, Math.abs(self.getVelocity()) / 1800)
      },
    })
    const run = gsap.to(marquee, {
      xPercent: -50,
      ease: 'none',
      duration: 46,
      repeat: -1,
      modifiers: {
        xPercent: (value) => value,
      },
      onUpdate: function () {
        this.timeScale(velocity)
      },
    })
    marquee.style.animation = 'none'
    /* El tween escribe `transform` en línea en cada frame: fuera de vista era
       un recálculo de estilo por frame, para siempre, a miles de píxeles. */
    const seen = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) run.resume()
      else run.pause()
    })
    seen.observe(marquee)
    cleanups.push(() => {
      seen.disconnect()
      run.kill()
    })
  }

  if (fine) {
    /* La inclinación de tarjetas y los botones magnéticos viven en FxRoot. */
    const sprite = document.createElement('span')
    sprite.className = 'cursor-sprite'
    sprite.setAttribute('aria-hidden', 'true')
    document.body.appendChild(sprite)
    const stage = document.querySelector('.product-stage')
    const follow = (event: PointerEvent) => {
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      const inside = event.clientX > rect.left && event.clientX < rect.right && event.clientY > rect.top && event.clientY < rect.bottom
      sprite.classList.toggle('on', inside)
      sprite.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }
    window.addEventListener('pointermove', follow, { passive: true })
    const clickTimer = window.setInterval(() => sprite.classList.toggle('click'), 2400)
    cleanups.push(() => {
      window.removeEventListener('pointermove', follow)
      window.clearInterval(clickTimer)
      sprite.remove()
    })
  }

  ScrollTrigger.refresh()

  return () => {
    document.querySelectorAll<HTMLElement>('[data-count-final]').forEach((el) => {
      if (el.dataset.countDone === '1') return
      el.textContent = el.dataset.countFinal ?? el.textContent
      el.dataset.countDone = '1'
    })
    cleanups.forEach((fn) => fn())
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  }
}
