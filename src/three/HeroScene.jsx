import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Ambient dust field — faint white/blue points drifting slowly, giving the
// hero scene depth without competing with the foreground shapes.
function DustField() {
  const pointsRef = useRef(null)
  const positions = useMemo(() => {
    const count = 600
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.015
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#38BDF8"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  )
}

// A central wireframe crystal orb — the visual anchor of the hero.
function CrystalOrb({ mouse }) {
  const meshRef = useRef(null)
  const innerRef = useRef(null)

  useFrame((state, delta) => {
    if (!meshRef.current || !innerRef.current) return
    meshRef.current.rotation.y += delta * 0.15
    meshRef.current.rotation.x += delta * 0.05
    innerRef.current.rotation.y -= delta * 0.25

    // Subtle parallax tilt toward the cursor
    const targetX = mouse.current.y * 0.3
    const targetY = mouse.current.x * 0.3
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.02
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.02
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

// Small satellite low-poly shapes floating around the orb.
function FloatingShapes({ mouse }) {
  const groupRef = useRef(null)

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.position.x = mouse.current.x * 0.4
    groupRef.current.position.y = mouse.current.y * 0.2
  })

  const shapes = useMemo(
    () => [
      { pos: [-3, 1.2, -1], scale: 0.35, color: '#FFFFFF' },
      { pos: [3.2, -0.8, -0.5], scale: 0.5, color: '#38BDF8' },
      { pos: [-2.4, -1.6, 0.5], scale: 0.28, color: '#2563EB' },
      { pos: [2.6, 1.8, 0.2], scale: 0.4, color: '#FFFFFF' },
      { pos: [0.2, -2.4, -1.2], scale: 0.32, color: '#38BDF8' },
    ],
    []
  )

  return (
    <group ref={groupRef}>
      {shapes.map((s, i) => (
        <Float key={i} speed={1.2 + i * 0.15} rotationIntensity={1} floatIntensity={1.4}>
          <Icosahedron args={[s.scale, 0]} position={s.pos}>
            <meshBasicMaterial color={s.color} wireframe transparent opacity={0.7} />
          </Icosahedron>
        </Float>
      ))}
    </group>
  )
}

function Scene() {
  const mouse = useRef({ x: 0, y: 0 })

  useFrame(({ pointer }) => {
    mouse.current.x = pointer.x
    mouse.current.y = pointer.y
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <DustField />
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
        <CrystalOrb mouse={mouse} />
      </Float>
      <FloatingShapes mouse={mouse} />
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  )
}
