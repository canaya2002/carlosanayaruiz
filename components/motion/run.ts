import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

function splitHeading(el: HTMLElement) {
  if (el.dataset.split === '1' || el.querySelector('.hero-word') || el.children.length > 0) return
  const text = el.textContent?.trim()
  if (!text) return
  el.dataset.split = '1'
  el.textContent = ''
  for (const word of text.split(/\s+/)) {
    const mask = document.createElement('span')
    mask.className = 'word-mask'
    const inner = document.createElement('span')
    inner.className = 'word-rise'
    inner.textContent = word
    mask.appendChild(inner)
    el.appendChild(mask)
    el.appendChild(document.createTextNode(' '))
  }
}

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

  document.querySelectorAll<HTMLElement>('h1, .saas-section h2, .ink-band h2, .page-ink h2, .route-finish h2').forEach((el) => {
    splitHeading(el)
  })
  gsap.utils.toArray<HTMLElement>('.word-rise').forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: 110 },
      {
        yPercent: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      }
    )
  })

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

  const line = document.querySelector<HTMLElement>('.saas-timeline, .role-line')
  if (line) {
    gsap.fromTo(
      line,
      { '--draw': 0 },
      {
        '--draw': 1,
        ease: 'none',
        scrollTrigger: { trigger: line, start: 'top 75%', end: 'bottom 60%', scrub: true },
      }
    )
  }
  gsap.utils.toArray<HTMLElement>('.saas-timeline li').forEach((card, i) => {
    gsap.fromTo(
      card,
      { x: i % 2 === 0 ? -24 : 24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true },
      }
    )
  })

  const marquee = document.querySelector<HTMLElement>('.stack-marquee ul')
  if (marquee && fine) {
    let velocity = 1
    ScrollTrigger.create({
      onUpdate: (self) => {
        velocity = 1 + Math.min(2.2, Math.abs(self.getVelocity()) / 1800)
      },
    })
    gsap.to(marquee, {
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
  }

  if (fine) {
    const cards = document.querySelectorAll<HTMLElement>(
      '.saas-steps li, .stat-row li, .saas-timeline li, .entry, .tilt-card'
    )
    const onMove = (event: PointerEvent) => {
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '.saas-steps li, .stat-row li, .saas-timeline li, .entry, .tilt-card'
      )
      cards.forEach((el) => {
        if (el !== card) {
          el.style.transform = ''
          el.style.setProperty('--mx', '50%')
          el.style.setProperty('--my', '50%')
        }
      })
      if (!card) return
      const rect = card.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      card.style.setProperty('--mx', `${px * 100}%`)
      card.style.setProperty('--my', `${py * 100}%`)
      card.style.transform = `perspective(800px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 6}deg) translateY(-3px)`
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    cleanups.push(() => window.removeEventListener('pointermove', onMove))

    const onBtn = (event: PointerEvent) => {
      const btn = (event.target as HTMLElement | null)?.closest<HTMLElement>('.btn-primary')
      document.querySelectorAll<HTMLElement>('.btn-primary').forEach((el) => {
        if (el !== btn) el.style.translate = ''
      })
      if (!btn) return
      const rect = btn.getBoundingClientRect()
      const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width
      const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height
      btn.style.translate = `${x * 6}px ${y * 4}px`
    }
    window.addEventListener('pointermove', onBtn, { passive: true })
    cleanups.push(() => window.removeEventListener('pointermove', onBtn))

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
