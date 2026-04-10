import * as THREE from "three"
import type { GlobeTheme } from "../types"

/** Load earth satellite image, apply grayscale + theme tint */
export function loadTintedEarthTexture(theme: GlobeTheme): Promise<THREE.Texture> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")!
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const d = imageData.data
      for (let i = 0; i < d.length; i += 4) {
        const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114
        d[i] = Math.min(255, gray * theme.globeTint.r)
        d[i + 1] = Math.min(255, gray * theme.globeTint.g)
        d[i + 2] = Math.min(255, gray * theme.globeTint.b)
      }
      ctx.putImageData(imageData, 0, 0)
      const texture = new THREE.CanvasTexture(canvas)
      texture.needsUpdate = true
      resolve(texture)
    }
    img.src = "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
  })
}
