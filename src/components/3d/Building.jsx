import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../../store/useStore'
import { PHASES } from '../../data/buildings'

function AmphitheaterShape({ data, isVisible, viewMode, emissiveColor, emissiveIntensity, onClick, onHover, onUnhover }) {
  const rows = 5
  const phase = PHASES[data.phase]
  return (
    <group position={data.position} rotation={[0, data.rotation, 0]}>
      {Array.from({ length: rows }).map((_, i) => {
        const radius = 3 + i * 1.4
        const height = i * 0.55
        return (
          <mesh
            key={i}
            position={[0, height, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
            onClick={onClick}
            onPointerOver={onHover}
            onPointerOut={onUnhover}
          >
            <ringGeometry args={[radius - 1, radius, 20, 1, 0, Math.PI]} />
            <meshStandardMaterial
              color={viewMode === 'conceptual' ? phase.conceptColor : '#e8dcc8'}
              roughness={0.85}
              transparent
              opacity={isVisible ? 1 : 0}
              wireframe={viewMode === 'conceptual'}
              emissive={emissiveColor}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        )
      })}
      {/* Stage platform */}
      <mesh position={[0, 0.15, 2]} receiveShadow onClick={onClick} onPointerOver={onHover} onPointerOut={onUnhover}>
        <cylinderGeometry args={[3.5, 3.5, 0.3, 20, 1, false, 0, Math.PI]} />
        <meshStandardMaterial
          color={viewMode === 'conceptual' ? phase.conceptColor : '#d4c4a0'}
          transparent
          opacity={isVisible ? 1 : 0}
          wireframe={viewMode === 'conceptual'}
        />
      </mesh>
      {viewMode === 'conceptual' && (
        <mesh position={[0, 3.5, 0]}>
          <sphereGeometry args={[0.35, 8, 8]} />
          <meshStandardMaterial color={phase.color} transparent opacity={isVisible ? 0.9 : 0} emissive={phase.color} emissiveIntensity={0.3} />
        </mesh>
      )}
    </group>
  )
}

function ForestPatch({ data, isVisible, onClick, onHover, onUnhover }) {
  const trees = useMemo(() => {
    const arr = []
    const rng = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }
    const r = rng(data.id.charCodeAt(0) * 137 + data.id.charCodeAt(1) * 53)
    const [w, , d] = data.size
    const count = Math.min(Math.floor((w * d) / 6), 120)
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (r() - 0.5) * w * 0.92,
        z: (r() - 0.5) * d * 0.92,
        scale: 0.7 + r() * 1.5,
        type: r() > 0.35 ? 'pine' : 'round',
        colorVar: r(),
      })
    }
    return arr
  }, [data])

  return (
    <group position={data.position} onClick={onClick} onPointerOver={onHover} onPointerOut={onUnhover}>
      {/* Forest floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]} receiveShadow>
        <planeGeometry args={[data.size[0], data.size[2]]} />
        <meshStandardMaterial color="#3a6a2a" transparent opacity={isVisible ? 0.6 : 0} roughness={1} />
      </mesh>
      {/* Undergrowth darker patches */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -0.33, 2]} receiveShadow>
        <circleGeometry args={[5, 8]} />
        <meshStandardMaterial color="#2d5a1e" transparent opacity={isVisible ? 0.4 : 0} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, -0.33, -4]} receiveShadow>
        <circleGeometry args={[4, 8]} />
        <meshStandardMaterial color="#2d5a1e" transparent opacity={isVisible ? 0.35 : 0} roughness={1} />
      </mesh>
      {/* Trees */}
      {trees.map((t, i) => {
        const green = t.colorVar > 0.6 ? '#2d6a22' : t.colorVar > 0.3 ? '#3d7a2e' : '#4a8a3e'
        return (
          <group key={i} position={[t.x, -0.3, t.z]}>
            <mesh position={[0, t.scale * 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.05 * t.scale, 0.09 * t.scale, t.scale * 1.8, 5]} />
              <meshStandardMaterial color="#5B3E10" transparent opacity={isVisible ? 1 : 0} />
            </mesh>
            {t.type === 'pine' ? (
              <>
                <mesh position={[0, t.scale * 2.5, 0]} castShadow>
                  <coneGeometry args={[t.scale * 0.65, t.scale * 2, 6]} />
                  <meshStandardMaterial color={green} roughness={0.85} transparent opacity={isVisible ? 1 : 0} />
                </mesh>
                {t.scale > 1 && (
                  <mesh position={[0, t.scale * 1.6, 0]} castShadow>
                    <coneGeometry args={[t.scale * 0.85, t.scale * 1.4, 6]} />
                    <meshStandardMaterial color={green} roughness={0.85} transparent opacity={isVisible ? 0.9 : 0} />
                  </mesh>
                )}
              </>
            ) : (
              <mesh position={[0, t.scale * 2.2, 0]} castShadow>
                <sphereGeometry args={[t.scale * 0.75, 7, 5]} />
                <meshStandardMaterial color={green} roughness={0.9} transparent opacity={isVisible ? 1 : 0} />
              </mesh>
            )}
          </group>
        )
      })}
    </group>
  )
}

function GardenDecor({ size, seed }) {
  const items = useMemo(() => {
    const arr = []
    const rng = (s) => { let v = s; return () => { v = (v * 16807) % 2147483647; return (v - 1) / 2147483646 } }
    const r = rng(seed * 31)
    const [w, , d] = size
    const count = Math.min(Math.floor((w * d) / 10), 40)
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (r() - 0.5) * w * 0.85,
        z: (r() - 0.5) * d * 0.85,
        scale: 0.2 + r() * 0.4,
        isTree: r() > 0.55,
      })
    }
    return arr
  }, [size, seed])

  return (
    <group>
      {items.map((item, i) =>
        item.isTree ? (
          <group key={i} position={[item.x, 0.2, item.z]}>
            <mesh position={[0, item.scale * 1.5, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.06, item.scale * 2.5, 4]} />
              <meshStandardMaterial color="#8B6914" />
            </mesh>
            <mesh position={[0, item.scale * 3.2, 0]} castShadow>
              <sphereGeometry args={[item.scale * 1.3, 6, 5]} />
              <meshStandardMaterial color="#5a8a3e" roughness={0.9} />
            </mesh>
          </group>
        ) : (
          <mesh key={i} position={[item.x, item.scale * 0.3 + 0.15, item.z]} castShadow>
            <sphereGeometry args={[item.scale, 5, 4]} />
            <meshStandardMaterial color="#6b9e4a" roughness={0.95} />
          </mesh>
        )
      )}
    </group>
  )
}

export default function Building({ data }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const viewMode = useStore((s) => s.viewMode)
  const activePhases = useStore((s) => s.activePhases)
  const selectedBuilding = useStore((s) => s.selectedBuilding)
  const setSelectedBuilding = useStore((s) => s.setSelectedBuilding)

  const isVisible = activePhases.includes(data.phase)
  const isSelected = selectedBuilding?.id === data.id
  const phase = PHASES[data.phase]

  const handleClick = (e) => { e.stopPropagation(); setSelectedBuilding(isSelected ? null : data) }
  const handleHover = (e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }
  const handleUnhover = () => { setHovered(false); document.body.style.cursor = 'auto' }

  const emissiveColor = isSelected ? '#4488aa' : hovered ? '#88bbcc' : '#000000'
  const emissiveIntensity = isSelected ? 0.3 : hovered ? 0.15 : 0

  if (data.type === 'amphitheater') {
    return <AmphitheaterShape data={data} isVisible={isVisible} viewMode={viewMode} emissiveColor={emissiveColor} emissiveIntensity={emissiveIntensity} onClick={handleClick} onHover={handleHover} onUnhover={handleUnhover} />
  }

  if (data.type === 'forest') {
    return <ForestPatch data={data} isVisible={isVisible} onClick={handleClick} onHover={handleHover} onUnhover={handleUnhover} />
  }

  const isGarden = data.type === 'garden'
  const color = viewMode === 'conceptual' ? phase.conceptColor : isGarden ? '#7a9e5c' : '#f0ebe4'

  useFrame(() => {
    if (!meshRef.current) return
    const target = isVisible ? 1 : 0
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, target, 0.08)
    meshRef.current.material.opacity = THREE.MathUtils.lerp(meshRef.current.material.opacity, isVisible ? 1 : 0, 0.08)
  })

  return (
    <group position={data.position} rotation={[0, data.rotation, 0]}>
      <mesh
        ref={meshRef}
        castShadow={!isGarden}
        receiveShadow
        onClick={handleClick}
        onPointerOver={handleHover}
        onPointerOut={handleUnhover}
      >
        <boxGeometry args={data.size} />
        <meshStandardMaterial
          color={color}
          transparent
          roughness={viewMode === 'conceptual' ? 0.95 : isGarden ? 0.95 : 0.7}
          metalness={0}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          wireframe={viewMode === 'conceptual'}
        />
      </mesh>

      {!isGarden && viewMode === 'realistic' && (
        <mesh position={[0, data.size[1] / 2 + 0.15, 0]} castShadow>
          <boxGeometry args={[data.size[0] + 0.4, 0.3, data.size[2] + 0.4]} />
          <meshStandardMaterial color="#c4956f" roughness={0.8} transparent opacity={isVisible ? 1 : 0} />
        </mesh>
      )}

      {isGarden && viewMode === 'realistic' && isVisible && (
        <GardenDecor size={data.size} seed={data.id.charCodeAt(0)} />
      )}

      {viewMode === 'conceptual' && !isGarden && (
        <mesh position={[0, data.size[1] / 2 + 0.6, 0]}>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshStandardMaterial color={phase.color} transparent opacity={isVisible ? 0.9 : 0} emissive={phase.color} emissiveIntensity={0.3} />
        </mesh>
      )}
    </group>
  )
}
