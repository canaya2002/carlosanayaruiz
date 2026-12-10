'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'

const RULES: [RegExp, string, number][] = [
  [/\/(servicios|services|seo-tecnico|technical-seo|desarrollo-web|web-development|automatizacion-ia|ai-automation|dashboards)(\/|$)/, 'services', 1],
  [/\/(proyectos|projects|premios|awards|certificaciones|certifications|cv)(\/|$)/, 'path', 2],
  [/\/(sobre-mi|about)(\/|$)/, 'about', 3],
  [/\/blog(\/|$)/, 'blog', 4],
  [/\/(libros|books)(\/|$)/, 'resources', 5],
  [/\/(contacto|contact|agenda)(\/|$)/, 'contact', 6],
  [/\/(privacidad|privacy|terminos|terms|revision-ficha-google|google-profile-review)(\/|$)/, 'legal', 7],
]

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}`
const FRAG = `precision mediump float;uniform vec2 u_res;uniform float u_time;uniform float u_mode;uniform vec3 u_a;uniform vec3 u_b;uniform vec3 u_c;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}void main(){vec2 uv=gl_FragCoord.xy/u_res;float t=u_time;vec3 col=mix(u_c,u_a,uv.y);if(u_mode<0.5){vec2 q=uv-vec2(0.78,0.46);float orb=exp(-5.5*dot(q,q));vec2 q2=uv-vec2(0.42,0.72);float orb2=exp(-7.0*dot(q2,q2));float wave=0.5+0.5*sin(uv.x*5.0+uv.y*2.2+t*0.35);vec3 indigo=vec3(0.28,0.16,0.92);vec3 violet=vec3(0.58,0.22,0.98);vec3 glow=vec3(0.78,0.55,1.0);col=mix(indigo,violet,wave);col+=glow*orb*1.15;col+=vec3(0.45,0.25,1.0)*orb2*0.8;float side=smoothstep(0.05,0.78,uv.x);col=mix(vec3(0.93,0.90,1.0),col,0.28+0.72*side);gl_FragColor=vec4(col,1.0);return;}else if(u_mode<1.5){float y=uv.y+sin(uv.x*8.0+t*0.6)*0.045;float line=smoothstep(0.018,0.0,abs(fract(y*7.0)-0.5));col=mix(u_c,u_b,line);col=mix(col,u_a,smoothstep(0.0,1.0,uv.x)*0.35);}else if(u_mode<2.5){float d=abs(uv.y-(0.72-uv.x*0.35+sin(uv.x*6.0+t*0.4)*0.03));col=mix(u_c,u_a,smoothstep(0.08,0.0,d));col+=u_b*smoothstep(0.02,0.0,d);}else if(u_mode<3.5){col=mix(u_c,u_b,uv.x*0.6+0.2*sin(t*0.2+uv.y*3.0));col+= (hash(uv*u_res)-0.5)*0.04;}else if(u_mode<4.5){col=u_c+(hash(gl_FragCoord.xy)-0.5)*0.035;}else if(u_mode<5.5){vec2 g=abs(fract(uv*vec2(18.0,10.0))-0.5);float grid=smoothstep(0.48,0.5,max(g.x,g.y));col=mix(u_c,u_a,grid);}else if(u_mode<6.5){vec2 p=uv-vec2(0.72,0.28);float s=smoothstep(0.55,0.0,length(p));col=mix(u_a,u_b,s);}else{col=mix(u_c,u_a,uv.y*0.35);}col=mix(col,vec3(0.97),0.18+0.22*uv.y);gl_FragColor=vec4(col,1.0);}`

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace('#', '')
  if (h.length < 6) return [0.31, 0.27, 0.9]
  const n = parseInt(h.slice(0, 6), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function VibeStage() {
  const path = usePathname() || '/'
  const hit = RULES.find(([re]) => re.test(path))
  const vibe = hit?.[1] ?? 'home'
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(0)
  const colorRef = useRef({
    a: [0.31, 0.27, 0.9] as [number, number, number],
    b: [0.49, 0.23, 0.93] as [number, number, number],
    c: [0.95, 0.95, 0.98] as [number, number, number],
  })

  useLayoutEffect(() => {
    modeRef.current = hit?.[2] ?? 0
    document.documentElement.dataset.vibe = vibe
    const cs = getComputedStyle(document.documentElement)
    colorRef.current = {
      a: hexToRgb(cs.getPropertyValue('--vibe-a')),
      b: hexToRgb(cs.getPropertyValue('--vibe-b')),
      c: hexToRgb(cs.getPropertyValue('--vibe-c')),
    }
  }, [path])

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      return shader
    }
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.bindAttribLocation(program, 0, 'a')
    gl.linkProgram(program)
    gl.useProgram(program)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const loc = {
      res: gl.getUniformLocation(program, 'u_res'),
      time: gl.getUniformLocation(program, 'u_time'),
      mode: gl.getUniformLocation(program, 'u_mode'),
      a: gl.getUniformLocation(program, 'u_a'),
      b: gl.getUniformLocation(program, 'u_b'),
      c: gl.getUniformLocation(program, 'u_c'),
    }

    let frame = 0
    let running = true
    const live = !reduce && !coarse && window.innerWidth >= 960
    const draw = (now: number) => {
      if (!running) return
      const dpr = Math.min(window.devicePixelRatio || 1, live ? 1.5 : 1)
      const w = Math.max(1, Math.floor(window.innerWidth * dpr))
      const h = Math.max(1, Math.floor(window.innerHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      const col = colorRef.current
      gl.useProgram(program)
      gl.uniform2f(loc.res, w, h)
      gl.uniform1f(loc.time, now * 0.001)
      gl.uniform1f(loc.mode, modeRef.current)
      gl.uniform3fv(loc.a, col.a)
      gl.uniform3fv(loc.b, col.b)
      gl.uniform3fv(loc.c, col.c)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (live) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const onVis = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(frame)
      } else if (!reduce) {
        running = true
        frame = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVis)

    const clearTilt = (el: HTMLElement) => {
      el.style.transform = ''
    }
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.('.saas-card') as HTMLElement | null
      document.querySelectorAll<HTMLElement>('.saas-card.is-hot').forEach((el) => {
        if (el !== card) {
          el.classList.remove('is-hot')
          clearTilt(el)
        }
      })
      if (card) {
        const r = card.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        card.style.setProperty('--mx', `${px * 100}%`)
        card.style.setProperty('--my', `${py * 100}%`)
        card.style.transform = `perspective(700px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 7}deg) translateY(-4px)`
        card.classList.add('is-hot')
      }
      const btn = (e.target as HTMLElement | null)?.closest?.('.btn-primary') as HTMLElement | null
      document.querySelectorAll<HTMLElement>('.btn-primary.is-mag').forEach((el) => {
        if (el !== btn) {
          el.classList.remove('is-mag')
          el.style.transform = ''
        }
      })
      if (btn) {
        const r = btn.getBoundingClientRect()
        const x = (e.clientX - (r.left + r.width / 2)) / r.width
        const y = (e.clientY - (r.top + r.height / 2)) / r.height
        btn.style.transform = `translate(${x * 7}px, ${y * 5}px)`
        btn.classList.add('is-mag')
      }
    }
    const onLeave = () => {
      document.querySelectorAll<HTMLElement>('.saas-card.is-hot, .btn-primary.is-mag').forEach((el) => {
        el.classList.remove('is-hot', 'is-mag')
        el.style.transform = ''
      })
    }
    if (!reduce && !coarse) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerleave', onLeave)
    }

    return () => {
      running = false
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="vibe-canvas" data-vibe-id={vibe} aria-hidden="true" />
      <div className="vibe-wash" aria-hidden="true" />
    </>
  )
}
