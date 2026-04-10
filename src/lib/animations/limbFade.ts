import * as THREE from "three"

const _normal = new THREE.Vector3()
const _camDir = new THREE.Vector3()

/** Returns 0 (back/edge) to 1 (facing camera) based on angle */
export function computeLimbFade(
  spriteWorldPos: THREE.Vector3,
  cameraPos: THREE.Vector3,
): number {
  // Treat the sprite's position as the surface normal (origin-centered globe)
  _normal.copy(spriteWorldPos).normalize()
  _camDir.copy(cameraPos).normalize()
  const dot = _normal.dot(_camDir)
  // Smooth fade: fully visible when dot > 0.3, gone when dot < 0.05
  return Math.min(Math.max((dot - 0.05) / 0.25, 0), 1)
}
