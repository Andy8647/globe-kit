import { useMemo } from "react"
import * as THREE from "three"
import type { GlobeTheme } from "../types"

interface StarfieldProps {
  count?: number
  theme: GlobeTheme
}

/** Particle starfield background surrounding the globe scene */
export default function Starfield({ count = 2000, theme }: StarfieldProps) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 800 + Math.random() * 700
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      sizes[i] = 0.5 + Math.random() * 1.5
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1))
    return geo
  }, [count])

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color={theme.textSecondary}
        size={1.2}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  )
}
