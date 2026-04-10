/** Elastic ease-out for sprout effect */
export function elasticOut(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return Math.pow(2, -10 * t) * Math.sin((t - 0.1) * 5 * Math.PI) + 1
}

/** Compute entrance progress for a sprite */
export function getEntranceProgress(
  born: number,
  delay: number,
  duration: number,
): number {
  const age = (performance.now() - born) / 1000 - delay
  return Math.min(Math.max(age / duration, 0), 1)
}
