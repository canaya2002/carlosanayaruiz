'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export type Cro3DStageProps = {
  variant: 'despachos' | 'distribuidoras' | 'manufactura' | 'primera-version'
  className?: string
}

// ─── helpers ──────────────────────────────────────────────────────────────────

function buildScene(
  scene: THREE.Scene,
  variant: Cro3DStageProps['variant']
): { tick: (t: number) => void; dispose: () => void } {
  const disposables: Array<THREE.BufferGeometry | THREE.Material | THREE.Object3D> = []

  function track<T extends THREE.BufferGeometry | THREE.Material>(x: T): T {
    disposables.push(x as unknown as THREE.Object3D)
    return x
  }

  // ── despachos ──────────────────────────────────────────────────────────────
  if (variant === 'despachos') {
    const group = new THREE.Group()
    scene.add(group)

    // 5 document planes
    const planePositions: [number, number, number][] = [
      [-0.6, 0.2, -0.3],
      [-0.3, 0.1, 0],
      [0, 0, 0.3],
      [0.3, -0.1, 0.2],
      [0.6, -0.2, -0.1],
    ]
    const planeOpacities = [0.10, 0.13, 0.17, 0.14, 0.20]
    const planeColors = [0x3b5bff, 0x7c3aed, 0x5a70ff, 0x6a3aed, 0x4b5bff]
    const planes: THREE.Mesh[] = []

    planePositions.forEach(([x, y, z], i) => {
      const geo = track(new THREE.PlaneGeometry(1.1, 1.5))
      const mat = track(
        new THREE.MeshPhysicalMaterial({
          color: planeColors[i],
          transparent: true,
          opacity: planeOpacities[i],
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      )
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      mesh.rotation.set(
        (i - 2) * 0.07,
        (i - 2) * 0.12,
        (i - 2) * 0.05
      )
      group.add(mesh)
      planes.push(mesh)
    })

    // Central octahedron
    const coreGeo = track(new THREE.OctahedronGeometry(0.35))
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3b5bff,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.5,
        metalness: 0.4,
        roughness: 0.3,
      })
    )
    const core = new THREE.Mesh(coreGeo, coreMat)
    group.add(core)

    // 2 torus rings
    const ringAngles = [0.4, 1.1]
    const rings: THREE.Mesh[] = []
    ringAngles.forEach((angle, i) => {
      const geo = track(new THREE.TorusGeometry(0.7, 0.012, 8, 64))
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: 0x7c3aed,
          transparent: true,
          opacity: 0.7,
          emissive: 0x7c3aed,
          emissiveIntensity: 0.3,
        })
      )
      const ring = new THREE.Mesh(geo, mat)
      ring.rotation.set(angle, angle * 0.5 + i * 0.3, 0)
      group.add(ring)
      rings.push(ring)
    })

    function tick(t: number) {
      core.rotation.y = t * 0.4
      core.rotation.x = t * 0.2
      ;(coreMat as THREE.MeshStandardMaterial).emissiveIntensity =
        0.5 + Math.sin(t * 1.5) * 0.15

      rings.forEach((ring, i) => {
        ring.rotation.z = t * (0.3 + i * 0.1)
      })

      planes.forEach((plane, i) => {
        const offset = i * 0.9
        plane.position.y = planePositions[i][1] + Math.sin(t * 0.5 + offset) * 0.06
        plane.rotation.z = Math.sin(t * 0.3 + offset) * 0.03
      })
    }

    function dispose() {
      scene.remove(group)
      disposables.forEach((d) => {
        if ('dispose' in d && typeof (d as THREE.BufferGeometry).dispose === 'function') {
          ;(d as THREE.BufferGeometry).dispose()
        }
      })
    }

    return { tick, dispose }
  }

  // ── distribuidoras ─────────────────────────────────────────────────────────
  if (variant === 'distribuidoras') {
    const group = new THREE.Group()
    scene.add(group)

    // Central hub sphere
    const hubGeo = track(new THREE.SphereGeometry(0.42, 32, 32))
    const hubMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3b5bff,
        emissive: 0x3b5bff,
        emissiveIntensity: 0.6,
        metalness: 0.5,
        roughness: 0.2,
      })
    )
    const hub = new THREE.Mesh(hubGeo, hubMat)
    group.add(hub)

    // 6 orbiting nodes
    const nodeCount = 6
    const nodeOrbitRadii = [1.2, 1.4, 1.3, 1.5, 1.2, 1.6]
    const nodeOrbitSpeeds = [0.6, 0.45, 0.7, 0.4, 0.55, 0.5]
    const nodeOrbitOffsets = [0, 1.0, 2.1, 3.2, 4.3, 5.1]
    const nodeOrbitTilts = [0, 0.3, -0.2, 0.5, -0.4, 0.1]
    const nodeColors = [0x3b5bff, 0x7c3aed, 0x5a70ff, 0x6a3aed, 0x4b68ff, 0x8c4aff]

    const nodes: THREE.Mesh[] = []
    const nodePivots: THREE.Object3D[] = []

    for (let i = 0; i < nodeCount; i++) {
      const pivot = new THREE.Object3D()
      pivot.rotation.x = nodeOrbitTilts[i]
      pivot.rotation.z = (i / nodeCount) * Math.PI * 0.5
      group.add(pivot)
      nodePivots.push(pivot)

      const geo = track(new THREE.SphereGeometry(0.11, 16, 16))
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: nodeColors[i],
          emissive: nodeColors[i],
          emissiveIntensity: 0.4,
          metalness: 0.3,
          roughness: 0.4,
        })
      )
      const node = new THREE.Mesh(geo, mat)
      node.position.set(nodeOrbitRadii[i], 0, 0)
      pivot.add(node)
      nodes.push(node)
    }

    // LineSegments: hub to each node (dynamic positions updated in tick)
    const linePositions = new Float32Array(nodeCount * 6) // 2 verts * 3 coords per line
    const lineGeo = track(new THREE.BufferGeometry())
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    const lineMat = track(
      new THREE.LineBasicMaterial({ color: 0x3b5bff, transparent: true, opacity: 0.5 })
    )
    const lines = new THREE.LineSegments(lineGeo, lineMat as THREE.LineBasicMaterial)
    group.add(lines)

    // 3 data packet spheres along 3 edges
    const packetGeo = track(new THREE.SphereGeometry(0.055, 8, 8))
    const packetMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        emissive: 0x60a5fa,
        emissiveIntensity: 0.8,
      })
    )
    const packets: THREE.Mesh[] = []
    const packetEdges = [0, 2, 4] // which node edges to animate along
    const packetOffsets = [0, 2.1, 4.2]
    for (let i = 0; i < 3; i++) {
      const p = new THREE.Mesh(packetGeo, packetMat)
      group.add(p)
      packets.push(p)
    }

    const _hubPos = new THREE.Vector3()
    const _nodeWorldPos = new THREE.Vector3()

    function tick(t: number) {
      // Pulse hub
      ;(hubMat as THREE.MeshStandardMaterial).emissiveIntensity =
        0.6 + Math.sin(t * 2.0) * 0.2

      // Orbit nodes
      for (let i = 0; i < nodeCount; i++) {
        nodePivots[i].rotation.y = t * nodeOrbitSpeeds[i] + nodeOrbitOffsets[i]
      }

      // Update line positions
      hub.getWorldPosition(_hubPos)
      for (let i = 0; i < nodeCount; i++) {
        nodes[i].getWorldPosition(_nodeWorldPos)
        const base = i * 6
        linePositions[base + 0] = _hubPos.x
        linePositions[base + 1] = _hubPos.y
        linePositions[base + 2] = _hubPos.z
        linePositions[base + 3] = _nodeWorldPos.x
        linePositions[base + 4] = _nodeWorldPos.y
        linePositions[base + 5] = _nodeWorldPos.z
      }
      lineGeo.attributes.position.needsUpdate = true

      // Animate packets along edges
      const _nwp = new THREE.Vector3()
      for (let i = 0; i < 3; i++) {
        const edgeIdx = packetEdges[i]
        nodes[edgeIdx].getWorldPosition(_nwp)
        const frac = ((t * 0.7 + packetOffsets[i]) % 2.0) / 2.0
        // ping-pong between hub and node
        const ping = frac < 1.0 ? frac : 2.0 - frac
        packets[i].position.lerpVectors(_hubPos, _nwp, ping)
      }
    }

    function dispose() {
      scene.remove(group)
      disposables.forEach((d) => {
        if ('dispose' in d && typeof (d as THREE.BufferGeometry).dispose === 'function') {
          ;(d as THREE.BufferGeometry).dispose()
        }
      })
    }

    return { tick, dispose }
  }

  // ── manufactura ───────────────────────────────────────────────────────────
  if (variant === 'manufactura') {
    const group = new THREE.Group()
    scene.add(group)

    // TorusKnot
    const knotGeo = track(new THREE.TorusKnotGeometry(0.5, 0.18, 100, 16))
    const knotMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        metalness: 0.75,
        roughness: 0.25,
        emissive: 0x3b5bff,
        emissiveIntensity: 0.15,
      })
    )
    const knot = new THREE.Mesh(knotGeo, knotMat)
    group.add(knot)

    // EdgesGeometry wrapping the knot
    const edgesGeo = track(new THREE.EdgesGeometry(knotGeo))
    const edgesMat = track(
      new THREE.LineBasicMaterial({
        color: 0x3b5bff,
        transparent: true,
        opacity: 0.35,
      })
    )
    const edges = new THREE.LineSegments(edgesGeo, edgesMat)
    group.add(edges)

    // Outer caliper ring
    const outerGeo = track(new THREE.TorusGeometry(0.95, 0.018, 8, 64))
    const outerMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x7c3aed,
        transparent: true,
        opacity: 0.8,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.2,
      })
    )
    const outer = new THREE.Mesh(outerGeo, outerMat)
    outer.rotation.x = Math.PI / 2.2
    group.add(outer)

    // Inner caliper ring
    const innerGeo = track(new THREE.TorusGeometry(0.72, 0.012, 8, 64))
    const innerMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x3b5bff,
        transparent: true,
        opacity: 0.6,
        emissive: 0x3b5bff,
        emissiveIntensity: 0.15,
      })
    )
    const inner = new THREE.Mesh(innerGeo, innerMat)
    inner.rotation.x = Math.PI / 3
    group.add(inner)

    function tick(t: number) {
      knot.rotation.y = t * 0.35
      knot.rotation.z = t * 0.15
      edges.rotation.y = t * 0.35
      edges.rotation.z = t * 0.15
      outer.rotation.z = t * 0.2
      inner.rotation.z = -t * 0.28
    }

    function dispose() {
      scene.remove(group)
      disposables.forEach((d) => {
        if ('dispose' in d && typeof (d as THREE.BufferGeometry).dispose === 'function') {
          ;(d as THREE.BufferGeometry).dispose()
        }
      })
    }

    return { tick, dispose }
  }

  // ── primera-version ────────────────────────────────────────────────────────
  // (default fallthrough)
  {
    const group = new THREE.Group()
    scene.add(group)

    const heights = [0.3, 0.5, 0.8, 1.1, 1.4]
    const xPositions = [-0.9, -0.45, 0, 0.45, 0.9]
    const baseY = -0.7

    const boxes: THREE.Mesh[] = []
    const boxMats: THREE.MeshPhysicalMaterial[] = []
    const edgesGroup: THREE.LineSegments[] = []

    heights.forEach((h, i) => {
      const geo = track(new THREE.BoxGeometry(0.28, h, 0.28))
      const mat = track(
        new THREE.MeshPhysicalMaterial({
          color: 0x7c3aed,
          transparent: true,
          opacity: 0.65,
          emissive: 0x7c3aed,
          emissiveIntensity: 0.1,
          metalness: 0.3,
          roughness: 0.2,
          transmission: 0.1,
        })
      )
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(xPositions[i], baseY + h / 2, 0)
      group.add(mesh)
      boxes.push(mesh)
      boxMats.push(mat as THREE.MeshPhysicalMaterial)

      // Wireframe edges
      const eGeo = track(new THREE.EdgesGeometry(geo))
      const eMat = track(
        new THREE.LineBasicMaterial({
          color: i % 2 === 0 ? 0x7c3aed : 0x3b5bff,
          transparent: true,
          opacity: 0.6,
        })
      )
      const eMesh = new THREE.LineSegments(eGeo, eMat)
      eMesh.position.copy(mesh.position)
      group.add(eMesh)
      edgesGroup.push(eMesh)
    })

    function tick(t: number) {
      boxes.forEach((box, i) => {
        // Staggered pulse: each box gets its peak 0.7s apart
        const phase = t - i * 0.7
        const pulse = Math.max(0, Math.sin(phase * 1.4))
        boxMats[i].emissiveIntensity = 0.1 + pulse * 0.5
        const s = 1 + pulse * 0.04
        box.scale.set(s, s, s)
        edgesGroup[i].scale.copy(box.scale)
      })

      // Gentle group rotation
      group.rotation.y = Math.sin(t * 0.25) * 0.15
    }

    function dispose() {
      scene.remove(group)
      disposables.forEach((d) => {
        if ('dispose' in d && typeof (d as THREE.BufferGeometry).dispose === 'function') {
          ;(d as THREE.BufferGeometry).dispose()
        }
      })
    }

    return { tick, dispose }
  }
}

// ─── component ────────────────────────────────────────────────────────────────

function Cro3DStageInner({ variant, className }: Cro3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    // Respect reduced motion (re-check in case media query changed)
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    // Try to create renderer
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      queueMicrotask(() => setFallback(true))
      return
    }

    // Check context was actually created
    if (!renderer.getContext()) {
      queueMicrotask(() => setFallback(true))
      renderer.dispose()
      return
    }

    const pixelRatio = Math.min(
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      1.75
    )
    renderer.setPixelRatio(pixelRatio)
    renderer.setClearColor(0x000000, 0)

    const w = container.clientWidth
    const h = container.clientHeight
    renderer.setSize(w, h, false)

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100)
    camera.position.z = 4.2

    // Lights (all variants)
    const ambient = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambient)

    const cobaltKey = new THREE.PointLight(0x3b5bff, 2.5, 8)
    cobaltKey.position.set(2, 2, 3)
    scene.add(cobaltKey)

    const violetFill = new THREE.PointLight(0x7c3aed, 1.8, 8)
    violetFill.position.set(-2, -1, 2)
    scene.add(violetFill)

    const amberRim = new THREE.PointLight(0xff8a4c, 0.8, 6)
    amberRim.position.set(0, -3, 1)
    scene.add(amberRim)

    // Scene group for mouse-driven rotation
    const sceneGroup = new THREE.Group()
    scene.add(sceneGroup)

    // Build variant scene (adds to scene directly — objects we add go through sceneGroup)
    // We re-route scene.add calls by passing sceneGroup as the "scene" so buildScene
    // adds into the group for mouse rotation
    const { tick: variantTick, dispose: variantDispose } = buildScene(sceneGroup as unknown as THREE.Scene, variant)

    // Mouse tracking
    const mouseTarget = { x: 0, y: 0 }
    const mouseCurrent = { x: 0, y: 0 }

    function onPointerMove(e: PointerEvent) {
      if (!container) return
      const rect = container.getBoundingClientRect()
      mouseTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouseTarget.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    container.addEventListener('pointermove', onPointerMove)

    // Visibility / IntersectionObserver
    let visible = true
    let docHidden = document.hidden

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting
      },
      { threshold: 0.1 }
    )
    observer.observe(container)

    function onVisibilityChange() {
      docHidden = document.hidden
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    // Resize
    function onResize() {
      if (!container) return
      const nw = container.clientWidth
      const nh = container.clientHeight
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh, false)
    }
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)

    // rAF loop
    let rafId: number
    let startTime: number | null = null

    function animate(ts: number) {
      rafId = requestAnimationFrame(animate)

      if (!visible || docHidden) return

      if (startTime === null) startTime = ts
      const t = (ts - startTime) / 1000

      // Lerp mouse
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06

      // Apply to scene group
      sceneGroup.rotation.y = mouseCurrent.x * 0.08
      sceneGroup.rotation.x = mouseCurrent.y * 0.08

      variantTick(t)
      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      observer.disconnect()
      resizeObserver.disconnect()
      variantDispose()
      scene.remove(ambient, cobaltKey, violetFill, amberRim, sceneGroup)
      ambient.dispose()
      cobaltKey.dispose()
      violetFill.dispose()
      amberRim.dispose()
      renderer.dispose()
    }
  }, [variant])

  const fallbackColors: Record<Cro3DStageProps['variant'], string> = {
    despachos: 'radial-gradient(ellipse at 60% 40%, #3b5bff55 0%, #7c3aed33 60%, transparent 100%)',
    distribuidoras: 'radial-gradient(ellipse at 50% 50%, #3b5bff66 0%, #60a5fa22 60%, transparent 100%)',
    manufactura: 'radial-gradient(ellipse at 40% 60%, #60a5fa55 0%, #3b5bff33 60%, transparent 100%)',
    'primera-version': 'radial-gradient(ellipse at 55% 45%, #7c3aed55 0%, #e5488a22 60%, transparent 100%)',
  }

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', position: 'relative' }}
      className={className}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: fallback ? 'none' : 'block',
        }}
      />
      {fallback && (
        <div
          className="cro-3d-fallback"
          style={{
            position: 'absolute',
            inset: 0,
            background: fallbackColors[variant],
            borderRadius: '50%',
            filter: 'blur(32px)',
            transform: 'scale(0.85)',
          }}
        />
      )}
    </div>
  )
}

export { Cro3DStageInner }
export type { Cro3DStageProps as _Cro3DStageProps }
export default Cro3DStageInner
