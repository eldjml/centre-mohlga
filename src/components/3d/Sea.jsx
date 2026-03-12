import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Sea() {
  const meshRef = useRef()
  const materialRef = useRef()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color('#1a6b8a') },
      uColor2: { value: new THREE.Color('#4da6c9') },
    }),
    []
  )

  useFrame((_, delta) => {
    uniforms.uTime.value += delta * 0.5
    if (meshRef.current) {
      const geo = meshRef.current.geometry
      const pos = geo.attributes.position
      const time = uniforms.uTime.value
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const z = pos.getZ(i)
        pos.setY(
          i,
          Math.sin(x * 0.3 + time) * 0.15 +
            Math.sin(z * 0.2 + time * 0.7) * 0.1
        )
      }
      pos.needsUpdate = true
      geo.computeVertexNormals()
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 40]} receiveShadow>
      <planeGeometry args={[200, 80, 60, 30]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#2a8ab4"
        transparent
        opacity={0.85}
        metalness={0.1}
        roughness={0.3}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
