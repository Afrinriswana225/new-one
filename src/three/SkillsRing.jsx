import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { orbitIcons } from '../data/content'

// A single orbiting node — glows and scales up on hover.
function RingNode({ label, angle, radius }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)

  useFrame(() => {
    if (ref.current) {
      ref.current.position.x = Math.cos(angle.current) * radius
      ref.current.position.y = Math.sin(angle.current) * radius
    }
  })

  return (
    <group ref={ref}>
      <Html center distanceFactor={7}>
        <div
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          data-cursor-hover
          className={`px-4 py-2 rounded-full border font-display text-xs transition-all duration-300 select-none cursor-pointer
            ${hovered
              ? 'border-electric-light bg-electric-light/15 text-white scale-125 shadow-glow-md'
              : 'border-white/15 bg-white/5 text-slate-body scale-100'}`}
        >
          {label}
        </div>
      </Html>
    </group>
  )
}

function Ring() {
  const groupRef = useRef(null)
  const angles = useMemo(
    () => orbitIcons.map((_, i) => ({ current: (i / orbitIcons.length) * Math.PI * 2 })),
    []
  )

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.z += delta * 0.06
    angles.forEach((a) => {
      a.current += delta * 0.12
    })
  })

  return (
    <group ref={groupRef}>
      {orbitIcons.map((label, i) => (
        <RingNode key={label} label={label} angle={angles[i]} radius={2.6} />
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.005, 8, 64]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

export default function SkillsRing() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <ambientLight intensity={0.8} />
      <Ring />
    </Canvas>
  )
}
