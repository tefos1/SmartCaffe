import { Float, MeshDistortMaterial } from '@react-three/drei'

export default function FeatureOrb({ position, color, geometry = 'icosahedron', scale = 0.5, distort = 0.3, speed = 1.5 }) {
  return (
    <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.8}>
      <mesh position={position} scale={scale}>
        {geometry === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusGeometry args={[0.8, 0.32, 32, 64]} />}
        {geometry === 'sphere' && <sphereGeometry args={[1, 32, 32]} />}
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.55}
          roughness={0.05}
          metalness={0.2}
          distort={distort}
          speed={speed}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  )
}
