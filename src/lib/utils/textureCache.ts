import * as THREE from "three"

/** Create a SpriteMaterial for an emoji character */
export function createEmojiMaterial(
  emoji: string,
  cache: Map<string, THREE.SpriteMaterial>,
): THREE.SpriteMaterial {
  const cached = cache.get(emoji)
  if (cached) return cached

  const size = 256
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")!
  ctx.font = `${size * 0.7}px serif`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(emoji, size / 2, size / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    sizeAttenuation: true,
  })
  cache.set(emoji, mat)
  return mat
}

/** Create a SpriteMaterial for a text label */
export function createTextMaterial(
  text: string,
  opts: { width: number; height: number; font: string; color: string },
  cache: Map<string, THREE.SpriteMaterial>,
): THREE.SpriteMaterial {
  const key = `${text}:${opts.width}:${opts.height}:${opts.font}:${opts.color}`
  const cached = cache.get(key)
  if (cached) return cached

  const canvas = document.createElement("canvas")
  canvas.width = opts.width
  canvas.height = opts.height
  const ctx = canvas.getContext("2d")!
  ctx.font = opts.font
  ctx.fillStyle = opts.color
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(text, opts.width / 2, opts.height / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true

  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    sizeAttenuation: true,
  })
  cache.set(key, mat)
  return mat
}
