"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei"
import { useRef, Suspense, useMemo, useState } from "react"
import * as THREE from "three"

function Particles() {
  // OPTIMASI: Jumlah partikel dikurangi agar tetap ringan
  const count = 40 
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  const positions = useMemo(() => {
    const arr: [number, number, number][] = []
    for (let i = 0; i < count; i++) {
      arr.push([
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
      ])
    }
    return arr
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.elapsedTime
    
    // Gerakan partikel pelan & hypnotizing
    for (let i = 0; i < count; i++) {
      const [px, py, pz] = positions[i]
      dummy.position.set(
        px + Math.sin(time * 0.1 + i) * 0.5,
        py + Math.cos(time * 0.1 + i) * 0.5,
        pz
      )
      const s = 0.02 + Math.sin(time * 0.5 + i) * 0.01
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 4, 4]} /> {/* Geometry low-poly untuk partikel */}
      <meshBasicMaterial color="#D4AF37" transparent opacity={0.4} />
    </instancedMesh>
  )
}

function GlassSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHover] = useState(false)
  const [active, setActive] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      
      meshRef.current.rotation.x = time * 0.05
      meshRef.current.rotation.y = time * 0.1

      const targetDistort = active ? 0.8 : (hovered ? 0.4 : 0.2)
      const targetScale = active ? 2.2 : (hovered ? 2.0 : 1.8)

      // PERBAIKAN: Tambahkan 'as any' agar TypeScript tidak error
      const material = meshRef.current.material as any
      
      material.distort = THREE.MathUtils.lerp(
        material.distort,
        targetDistort,
        0.1
      )
      
      const currentScale = meshRef.current.scale.x
      const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.1)
      meshRef.current.scale.set(newScale, newScale, newScale)
    }
  })

  return (
    <Float 
      speed={1.5} 
      rotationIntensity={0.2} 
      floatIntensity={0.5} 
      position={[0, 0, 0]} 
    >
      <mesh 
        ref={meshRef}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer' 
          setHover(true)
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto'
          setHover(false)
        }}
        onClick={() => {
          setActive(!active)
          if (window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate(50) 
          }
        }}
      >
        <icosahedronGeometry args={[1, 4]} /> 
        {/* @ts-ignore */}
        <MeshDistortMaterial
          color="#D4AF37"
          roughness={0.1}
          metalness={0.9}
          distort={0.2} 
          speed={2} 
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 select-none"> {/* select-none biar gak ke-block biru saat double click */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1]} // Tetap kunci di 1 untuk performa "Enteng"
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#D4AF37" />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FFFFFF" />
          
          <GlassSphere />
          <Particles />
          
          {/* Environment preset 'city' memberi refleksi tajam yg bagus buat emas */}
          <Environment preset="city" /> 
        </Suspense>
      </Canvas>
    </div>
  )
}