import { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Environment, PerspectiveCamera, Float, MeshDistortMaterial } from '@react-three/drei'
import FeatureOrb from './FeatureOrb.jsx'

function Rig({ children }) {
  const group = useRef(null)

  useFrame((state) => {
    if (!group.current) return
    const x = (state.pointer.x * Math.PI) / 28
    const y = (state.pointer.y * Math.PI) / 36
    group.current.rotation.y += (x - group.current.rotation.y) * 0.04
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.04
  })

  return <group ref={group}>{children}</group>
}

// Perform WebGL check synchronously outside the component
const checkWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch (e) {
    return false
  }
}

const HAS_WEBGL = typeof window !== 'undefined' ? checkWebGL() : true

export default function Scene() {
  if (!HAS_WEBGL) {
    return null
  }

  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
      className="pointer-events-none lg:pointer-events-auto"
    >
      <PerspectiveCamera makeDefault position={[0, 0, 7]} fov={40} />
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 3, 5]} intensity={60} color="#22c55e" />
      <pointLight position={[-4, -2, 3]} intensity={50} color="#38bdf8" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />

      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={0.35} />
        <Rig>
          {/* Central AI core */}
          <Float speed={1} rotationIntensity={0.6} floatIntensity={1.2}>
            <mesh position={[0, 0, -1]} scale={1.7}>
              <icosahedronGeometry args={[1, 1]} />
              <MeshDistortMaterial
                color="#1e293b"
                transparent
                opacity={0.55}
                roughness={0.1}
                metalness={0.6}
                distort={0.35}
                speed={1.2}
                emissive="#22c55e"
                emissiveIntensity={0.25}
                wireframe
              />
            </mesh>
          </Float>

          <FeatureOrb position={[-2.6, 1.7, 0.6]} color="#22c55e" geometry="icosahedron" scale={0.5} />
          <FeatureOrb position={[2.7, 1.2, -0.4]} color="#38bdf8" geometry="octahedron" scale={0.55} />
          <FeatureOrb position={[-2.5, -1.8, -0.2]} color="#38bdf8" geometry="torus" scale={0.42} />
          <FeatureOrb position={[2.4, -1.6, 0.5]} color="#22c55e" geometry="sphere" scale={0.38} distort={0.5} speed={2} />
        </Rig>
        <Sparkles count={100} scale={[9, 7, 6]} size={2.4} speed={0.25} opacity={0.6} color="#9be8c2" />
      </Suspense>
    </Canvas>
  )
}
