import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

// Full-viewport ambient particle field — faint white/blue dust that drifts
// and subtly reacts to cursor position. Used behind the Contact section and
// optionally as a whole-page ambient backdrop.
function Field({ count = 800 }) {
  const pointsRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return arr
  }, [count])

  useFrame(({ pointer }, delta) => {
    mouse.current.x += (pointer.x - mouse.current.x) * 0.02
    mouse.current.y += (pointer.y - mouse.current.y) * 0.02
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
      pointsRef.current.rotation.x = mouse.current.y * 0.05
      pointsRef.current.rotation.y += mouse.current.x * 0.0003
    }
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#B8C4D9"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  )
}

export default function ParticleField({ count }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <Field count={count} />
    </Canvas>
  )
}
