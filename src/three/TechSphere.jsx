import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { orbitIcons } from '../data/content'

// Wireframe sphere with tech-stack glyphs orbiting on distinct rings —
// rendered via <Html> so labels stay crisp regardless of camera distance.
function OrbitingIcon({ label, radius, speed, offset, tilt }) {
  const ref = useRef(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime() * speed + offset
    ref.current.position.x = Math.cos(t) * radius
    ref.current.position.z = Math.sin(t) * radius
    ref.current.position.y = Math.sin(t * 0.6) * tilt
  })

  return (
    <group ref={ref}>
      <Html center distanceFactor={8} occlude={false}>
        <div className="px-3 py-1 rounded-full glass-card text-[11px] font-display text-white whitespace-nowrap select-none">
          {label}
        </div>
      </Html>
    </group>
  )
}

function WireSphere() {
  const meshRef = useRef(null)
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.08
  })
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.6, 20, 20]} />
      <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.35} />
    </mesh>
  )
}

function Scene() {
  const items = useMemo(
    () =>
      orbitIcons.map((label, i) => ({
        label,
        radius: 2.4 + (i % 3) * 0.35,
        speed: 0.25 + (i % 4) * 0.08,
        offset: i * (Math.PI / 4),
        tilt: 0.6 + (i % 2) * 0.4,
      })),
    []
  )

  return (
    <>
      <ambientLight intensity={0.8} />
      <WireSphere />
      {items.map((item, i) => (
        <OrbitingIcon key={i} {...item} />
      ))}
    </>
  )
}

export default function TechSphere() {
  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <Scene />
    </Canvas>
  )
}
