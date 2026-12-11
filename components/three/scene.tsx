'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'
import { CanvasTexture, SRGBColorSpace } from 'three'

function dashboardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 400
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#f7f6fb'
  ctx.fillRect(0, 0, 640, 400)
  ctx.fillStyle = '#12121a'
  ctx.fillRect(0, 0, 150, 400)
  ctx.fillStyle = '#efeaff'
  ctx.fillRect(18, 28, 114, 28)
  ctx.fillStyle = '#4f46e5'
  const heights = [90, 140, 110, 180, 150, 210]
  heights.forEach((height, index) => {
    ctx.fillRect(190 + index * 68, 330 - height, 42, height)
  })
  ctx.fillStyle = '#0b0b14'
  ctx.font = '600 22px sans-serif'
  ctx.fillText('Portal', 190, 48)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function Panels() {
  const group = useRef<Group>(null)
  const map = useMemo(() => dashboardTexture(), [])
  useFrame((state) => {
    const node = group.current
    if (!node) return
    const targetY = state.pointer.x * 0.45
    const targetX = -state.pointer.y * 0.22
    node.rotation.y += (targetY - node.rotation.y) * 0.08
    node.rotation.x += (targetX - node.rotation.x) * 0.08
    const scroll = Number(document.documentElement.dataset.heroP || 0)
    state.camera.position.z = 4.6 - scroll * 0.7
  })
  return (
    <group ref={group} rotation={[0.08, -0.35, 0]}>
      {[0, 1, 2].map((index) => (
        <RoundedBox
          key={index}
          args={[1.85, 1.15, 0.05]}
          radius={0.06}
          position={[index * 0.12, index * -0.08, -index * 0.28]}
        >
          <meshStandardMaterial
            color={index === 0 ? '#ffffff' : '#efeaff'}
            metalness={0.08}
            roughness={0.28}
            map={index === 0 ? map ?? undefined : undefined}
          />
        </RoundedBox>
      ))}
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.4], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, 3]} intensity={1.6} />
      <pointLight position={[-2, 1, 2]} intensity={4} color="#7c3aed" />
      <Panels />
    </Canvas>
  )
}
