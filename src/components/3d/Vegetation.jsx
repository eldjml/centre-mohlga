import { useMemo } from 'react'

function Tree({ position, scale = 1, type = 'round' }) {
  return (
    <group position={position}>
      <mesh position={[0, scale * 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.06 * scale, 0.1 * scale, scale * 1.8, 5]} />
        <meshStandardMaterial color="#7B5E14" roughness={0.9} />
      </mesh>
      {type === 'pine' ? (
        <>
          <mesh position={[0, scale * 2.4, 0]} castShadow>
            <coneGeometry args={[scale * 0.6, scale * 1.8, 6]} />
            <meshStandardMaterial color="#3d7a2e" roughness={0.85} />
          </mesh>
          {scale > 0.8 && (
            <mesh position={[0, scale * 1.6, 0]} castShadow>
              <coneGeometry args={[scale * 0.8, scale * 1.2, 6]} />
              <meshStandardMaterial color="#4a8a3e" roughness={0.85} />
            </mesh>
          )}
        </>
      ) : (
        <mesh position={[0, scale * 2.2, 0]} castShadow>
          <sphereGeometry args={[scale * 0.8, 7, 5]} />
          <meshStandardMaterial color="#5a8a3e" roughness={0.85} />
        </mesh>
      )}
    </group>
  )
}

function Bush({ position, scale = 0.5 }) {
  return (
    <mesh position={[position[0], position[1] + scale * 0.3, position[2]]} castShadow>
      <sphereGeometry args={[scale, 6, 4]} />
      <meshStandardMaterial color="#6b9e4a" roughness={0.9} />
    </mesh>
  )
}

export default function Vegetation() {
  const rng = (seed) => {
    let s = seed
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
  }

  const trees = useMemo(() => {
    const arr = []
    const r = rng(42)
    // Scattered trees around the perimeter
    for (let i = 0; i < 50; i++) {
      const x = (r() - 0.5) * 100
      const z = (r() - 0.5) * 70 - 5
      if (Math.abs(x) < 15 && Math.abs(z - 5) < 15) continue
      if (x < -20 && z < -5) continue // avoid forest zone
      arr.push({ pos: [x, -0.5, z], scale: 0.5 + r() * 1.0, type: r() > 0.4 ? 'round' : 'pine' })
    }
    // Coastal tree line
    for (let i = 0; i < 15; i++) {
      arr.push({ pos: [-40 + i * 6 + r() * 2, -0.5, 22 + r() * 3], scale: 0.6 + r() * 0.6, type: 'round' })
    }
    // Along paths
    for (let i = 0; i < 10; i++) {
      arr.push({ pos: [8 + r(), -0.5, -15 + i * 4 + r()], scale: 0.4 + r() * 0.5, type: r() > 0.5 ? 'pine' : 'round' })
    }
    return arr
  }, [])

  const bushes = useMemo(() => {
    const arr = []
    const r = rng(99)
    for (let i = 0; i < 30; i++) {
      const x = (r() - 0.5) * 80
      const z = (r() - 0.5) * 60 - 5
      if (Math.abs(x) < 12 && Math.abs(z - 5) < 12) continue
      arr.push({ pos: [x, -0.5, z], scale: 0.25 + r() * 0.4 })
    }
    return arr
  }, [])

  return (
    <group>
      {trees.map((t, i) => <Tree key={`t${i}`} position={t.pos} scale={t.scale} type={t.type} />)}
      {bushes.map((b, i) => <Bush key={`b${i}`} position={b.pos} scale={b.scale} />)}
    </group>
  )
}
