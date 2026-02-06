"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei"
import { useRef, Suspense, useMemo } from "react"
import * as THREE from "three"

function Particles() {
  const count = 80
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const positions = useMemo(() => {
    const arr: [number, number, number][] = []
    for (let i = 0; i < count; i++) {
      arr.push([
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
      ])
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const [px, py, pz] = positions[i]
      dummy.position.set(
        px + Math.sin(time * 0.2 + i * 0.7) * 0.4,
        py + Math.cos(time * 0.15 + i * 0.5) * 0.4,
        pz + Math.sin(time * 0.1 + i * 0.3) * 0.3
      )
      const s = 0.012 + Math.sin(time * 0.8 + i) * 0.006
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#D4AF37" transparent opacity={0.35} />
    </instancedMesh>
  )
}

function GlassSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.06
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <Float speed={1} rotationIntensity={0.15} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#D4AF37"
          roughness={0.15}
          metalness={0.85}
          distort={0.25}
          speed={1.2}
          transparent
          opacity={0.65}
        />
      </mesh>
    </Float>
  )
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#D4AF37" />
          <pointLight
            position={[-10, -10, -10]}
            intensity={0.4}
            color="#ffffff"
          />
          <GlassSphere />
          <Particles />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}
