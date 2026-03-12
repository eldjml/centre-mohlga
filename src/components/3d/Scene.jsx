import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Sea from './Sea'
import Terrain from './Terrain'
import Building from './Building'
import Vegetation from './Vegetation'
import { BUILDINGS } from '../../data/buildings'
import useStore from '../../store/useStore'

function Paths() {
  const pathColor = '#d4c4a8'
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 2]}>
        <planeGeometry args={[80, 1.5]} />
        <meshStandardMaterial color={pathColor} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8, -0.42, 0]} rotation-z={Math.PI / 2}>
        <planeGeometry args={[1.2, 50]} />
        <meshStandardMaterial color={pathColor} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-15, -0.42, 2]}>
        <planeGeometry args={[20, 1]} />
        <meshStandardMaterial color={pathColor} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25, -0.42, 10]} rotation-z={0.4}>
        <planeGeometry args={[1, 18]} />
        <meshStandardMaterial color={pathColor} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[28, -0.42, -3]}>
        <planeGeometry args={[16, 1]} />
        <meshStandardMaterial color={pathColor} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 20]}>
        <planeGeometry args={[70, 1.2]} />
        <meshStandardMaterial color="#c8b890" roughness={1} opacity={0.7} transparent />
      </mesh>
    </group>
  )
}

function SceneContent() {
  const setSceneLoaded = useStore((s) => s.setSceneLoaded)

  useEffect(() => {
    setSceneLoaded(true)
    return () => setSceneLoaded(false)
  }, [setSceneLoaded])

  return (
    <>
      <ambientLight intensity={0.4} color="#ffe8d6" />
      <directionalLight
        position={[30, 35, 20]}
        intensity={1.2}
        color="#fff5e6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        shadow-camera-near={0.5}
        shadow-camera-far={120}
        shadow-bias={-0.001}
      />
      <directionalLight position={[-15, 12, -15]} intensity={0.3} color="#b8d4e3" />
      <hemisphereLight args={['#87ceeb', '#c4b896', 0.3]} />

      <fog attach="fog" args={['#d4e6f0', 60, 160]} />

      <Sea />
      <Terrain />

      {BUILDINGS.map((b) => (
        <Building key={b.id} data={b} />
      ))}

      <Vegetation />
      <Paths />

      <ContactShadows position={[0, -0.58, 0]} opacity={0.25} scale={120} blur={2} far={25} />

      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        enableRotate
        minDistance={12}
        maxDistance={90}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0.2}
        target={[0, 0, 2]}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  )
}

function LoadingFallback() {
  return (
    <Html center>
      <div style={{ color: '#1a6b8a', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', textAlign: 'center' }}>
        Chargement de la scène 3D...
      </div>
    </Html>
  )
}

export default function Scene() {
  return (
    <Canvas
      shadows
      camera={{ position: [40, 30, 40], fov: 45, near: 0.1, far: 300 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={<LoadingFallback />}>
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
