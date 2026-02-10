import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// Coffee Cup Mesh Component
function CoffeeCup({ rotationSpeed = 0.005 }) {
  const groupRef = useRef()

  // Rotate the cup slowly
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed
    }
  })

  // Create cup shape using lathe geometry
  const cupShape = useMemo(() => {
    const points = []
    // Bottom curve
    points.push(new THREE.Vector2(0.0, 0))
    points.push(new THREE.Vector2(0.6, 0))
    points.push(new THREE.Vector2(0.65, 0.05))
    // Side curve (slight taper outward)
    points.push(new THREE.Vector2(0.7, 0.3))
    points.push(new THREE.Vector2(0.75, 0.6))
    points.push(new THREE.Vector2(0.82, 0.9))
    points.push(new THREE.Vector2(0.9, 1.2))
    // Rim
    points.push(new THREE.Vector2(0.92, 1.25))
    points.push(new THREE.Vector2(0.88, 1.28))
    // Inner wall
    points.push(new THREE.Vector2(0.85, 1.25))
    points.push(new THREE.Vector2(0.78, 0.9))
    points.push(new THREE.Vector2(0.72, 0.6))
    points.push(new THREE.Vector2(0.67, 0.3))
    points.push(new THREE.Vector2(0.62, 0.1))
    points.push(new THREE.Vector2(0.0, 0.1))

    return new THREE.LatheGeometry(points, 32)
  }, [])

  // Handle geometry
  const handleShape = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0.9, 0.9, 0),
      new THREE.Vector3(1.3, 0.95, 0),
      new THREE.Vector3(1.3, 0.4, 0),
      new THREE.Vector3(0.9, 0.45, 0)
    )
    return new THREE.TubeGeometry(curve, 20, 0.06, 8, false)
  }, [])

  // Coffee surface
  const coffeeSurface = useMemo(() => {
    return new THREE.CircleGeometry(0.75, 32)
  }, [])

  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={1.5}>
      {/* Cup body - coffee brown ceramic */}
      <mesh geometry={cupShape} castShadow receiveShadow>
        <meshStandardMaterial
          color="#5D3A1A"
          roughness={0.4}
          metalness={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Handle */}
      <mesh geometry={handleShape} castShadow>
        <meshStandardMaterial
          color="#5D3A1A"
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>

      {/* Coffee liquid surface */}
      <mesh
        geometry={coffeeSurface}
        position={[0, 1.15, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#3d2314"
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {/* Latte art - simple heart shape using circles */}
      <group position={[0, 1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {/* Heart made of cream circles */}
        <mesh position={[-0.12, 0.1, 0]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.2} />
        </mesh>
        <mesh position={[0.12, 0.1, 0]}>
          <circleGeometry args={[0.15, 32]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.1, 0]} rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[0.25, 0.25]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.2} />
        </mesh>
      </group>

      {/* Steam particles effect */}
      <Steam />
    </group>
  )
}

// Steam effect component
function Steam() {
  const steamRef = useRef()
  const particleCount = 20

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < particleCount; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 0.5,
          1.3 + Math.random() * 0.5,
          (Math.random() - 0.5) * 0.5
        ],
        speed: 0.003 + Math.random() * 0.004,
        offset: Math.random() * Math.PI * 2
      })
    }
    return temp
  }, [])

  useFrame((state) => {
    if (steamRef.current) {
      const positions = steamRef.current.geometry.attributes.position
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        positions.array[i3 + 1] += particles[i].speed
        positions.array[i3] += Math.sin(state.clock.elapsedTime + particles[i].offset) * 0.001

        // Reset particle when it goes too high
        if (positions.array[i3 + 1] > 3) {
          positions.array[i3 + 1] = 1.3
          positions.array[i3] = (Math.random() - 0.5) * 0.5
          positions.array[i3 + 2] = (Math.random() - 0.5) * 0.5
        }
      }
      positions.needsUpdate = true
    }
  })

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    particles.forEach((p, i) => {
      pos[i * 3] = p.position[0]
      pos[i * 3 + 1] = p.position[1]
      pos[i * 3 + 2] = p.position[2]
    })
    return pos
  }, [particles])

  return (
    <points ref={steamRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ffffff"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  )
}

// Main 3D Scene Component
function CoffeeCup3D({ className = "" }) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 1.5, 5], fov: 45 }}
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3, 3, 2]} intensity={0.5} color="#fff5e6" />
        <pointLight position={[3, 2, -2]} intensity={0.3} color="#c9a67a" />

        {/* Floating animation wrapper */}
        <Float
          speed={2}
          rotationIntensity={0.2}
          floatIntensity={0.5}
        >
          <CoffeeCup rotationSpeed={0.003} />
        </Float>

        {/* Contact shadow for grounding */}
        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.5}
          scale={8}
          blur={2.5}
          far={5}
        />

        {/* Environment for reflections */}
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}

export default CoffeeCup3D
