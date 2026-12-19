import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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
  const cleanups: Array<() => void> = []

  const onSnap = () => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  window.addEventListener('nav-snap', onSnap)
  cleanups.push(() => {
    window.removeEventListener('nav-snap', onSnap)
  })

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