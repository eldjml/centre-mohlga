import { useMemo } from 'react'
import * as THREE from 'three'

export default function Terrain() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(160, 120, 60, 40)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      let height =
        Math.sin(x * 0.04) * 0.5 +
        Math.sin(y * 0.03) * 0.4 +
        Math.sin(x * 0.08 + y * 0.06) * 0.25 +
        Math.sin(x * 0.12) * 0.15
      // Slope down toward the sea (positive Y = positive Z in world)
      if (y > 10) {
        height -= (y - 10) * 0.06
      }
      // Slight rise at the back for hills
      if (y < -20) {
        height += (-20 - y) * 0.03
      }
      pos.setZ(i, height)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, -5]} receiveShadow geometry={geometry}>
      <meshStandardMaterial
        color="#c4b896"
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  )
}
