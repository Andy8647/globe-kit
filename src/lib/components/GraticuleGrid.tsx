import { useMemo } from "react"
import * as THREE from "three"

interface GraticuleGridProps {
  /** Grid cell size in degrees */
  gridDeg: number
  /** How far above the globe surface (ratio). Default 0.08 */
  elevation?: number
  /** Line color. Default "#585b70" */
  color?: string
}

/**
 * A wireframe graticule (lat/lng grid) that floats above the globe.
 * Rendered as THREE.Line objects in a Group.
 */
export default function GraticuleGrid({
  gridDeg,
  elevation = 0.08,
  color = "#585b70",
}: GraticuleGridProps) {
  const gridGroup = useMemo(() => {
    // Globe radius in r3f-globe is ~101
    const R = 101 * (1 + elevation)
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    })
    const group = new THREE.Group()
    const segments = 64

    // Latitude lines
    for (let lat = -80; lat <= 80; lat += gridDeg) {
      const phi = (90 - lat) * (Math.PI / 180)
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2
        points.push(
          new THREE.Vector3(
            R * Math.sin(phi) * Math.cos(theta),
            R * Math.cos(phi),
            R * Math.sin(phi) * Math.sin(theta),
          ),
        )
      }
      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          material,
        ),
      )
    }

    // Longitude lines
    for (let lng = -180; lng < 180; lng += gridDeg) {
      const theta = lng * (Math.PI / 180)
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= segments; i++) {
        const phi = (i / segments) * Math.PI
        points.push(
          new THREE.Vector3(
            R * Math.sin(phi) * Math.cos(theta),
            R * Math.cos(phi),
            R * Math.sin(phi) * Math.sin(theta),
          ),
        )
      }
      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          material,
        ),
      )
    }

    return group
  }, [gridDeg, elevation, color])

  return <primitive object={gridGroup} />
}
