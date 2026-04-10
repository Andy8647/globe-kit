/** Snap items to a grid, one item per cell, with neighbor fallback */
export function snapToGrid<D>(
  items: D[],
  latFn: (d: D) => number,
  lngFn: (d: D) => number,
  idFn: (d: D) => string,
  gridDeg: number,
): Map<D, [number, number]> {
  const occupied = new Set<string>()
  const result = new Map<D, [number, number]>()

  const cellKey = (r: number, c: number) => `${r},${c}`

  // Sort by ID for deterministic assignment
  const sorted = [...items].sort((a, b) => idFn(a).localeCompare(idFn(b)))

  for (const item of sorted) {
    const lat = latFn(item)
    const lng = lngFn(item)
    const baseRow = Math.round(lat / gridDeg)
    const baseCol = Math.round(lng / gridDeg)

    // Try natural cell first
    const key0 = cellKey(baseRow, baseCol)
    if (!occupied.has(key0)) {
      occupied.add(key0)
      result.set(item, [baseRow * gridDeg, baseCol * gridDeg])
    } else {
      // Check 8 immediate neighbors
      let placed = false
      for (let dr = -1; dr <= 1 && !placed; dr++) {
        for (let dc = -1; dc <= 1 && !placed; dc++) {
          if (dr === 0 && dc === 0) continue
          const r = baseRow + dr
          const c = baseCol + dc
          const key = cellKey(r, c)
          if (!occupied.has(key)) {
            occupied.add(key)
            result.set(item, [r * gridDeg, c * gridDeg])
            placed = true
          }
        }
      }
      // If all neighbors taken, use original coords (allow overlap)
      if (!placed) {
        result.set(item, [lat, lng])
      }
    }
  }

  return result
}
