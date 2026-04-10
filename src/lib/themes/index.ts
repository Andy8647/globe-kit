import type { GlobeTheme } from "../types"

export const catppuccinMocha: GlobeTheme = {
  name: "catppuccin-mocha",
  globeTint: { r: 0.18, g: 0.17, b: 0.26 },
  atmosphere: "#8839ef",
  grid: "#585b70",
  background: "#11111b",
  text: "#cdd6f4",
  textSecondary: "#a6adc8",
  accent: "#fab387",
  frostedBg: "rgba(24, 24, 37, 0.85)",
  frostedBorder: "rgba(147, 153, 178, 0.12)",
}

export const sepia: GlobeTheme = {
  name: "sepia",
  globeTint: { r: 0.32, g: 0.26, b: 0.18 },
  atmosphere: "#8a7060",
  grid: "#6a5a48",
  background: "#0a0a0a",
  text: "#d4c8b8",
  textSecondary: "#a09080",
  accent: "#c8a878",
  frostedBg: "rgba(20, 18, 15, 0.88)",
  frostedBorder: "rgba(120, 100, 80, 0.15)",
}

export const ocean: GlobeTheme = {
  name: "ocean",
  globeTint: { r: 0.14, g: 0.20, b: 0.28 },
  atmosphere: "#2196f3",
  grid: "#37474f",
  background: "#060a12",
  text: "#b0c4de",
  textSecondary: "#78909c",
  accent: "#4fc3f7",
  frostedBg: "rgba(6, 10, 18, 0.88)",
  frostedBorder: "rgba(66, 165, 245, 0.12)",
}

export const midnight: GlobeTheme = {
  name: "midnight",
  globeTint: { r: 0.16, g: 0.16, b: 0.18 },
  atmosphere: "#ffffff",
  grid: "#333333",
  background: "#000000",
  text: "#e0e0e0",
  textSecondary: "#888888",
  accent: "#ffffff",
  frostedBg: "rgba(10, 10, 10, 0.9)",
  frostedBorder: "rgba(255, 255, 255, 0.08)",
}

export const aurora: GlobeTheme = {
  name: "aurora",
  globeTint: { r: 0.12, g: 0.22, b: 0.16 },
  atmosphere: "#66bb6a",
  grid: "#2e4a3a",
  background: "#060a08",
  text: "#b8d8c0",
  textSecondary: "#6a9a78",
  accent: "#81c784",
  frostedBg: "rgba(6, 10, 8, 0.88)",
  frostedBorder: "rgba(102, 187, 106, 0.12)",
}

const themeMap: Record<string, GlobeTheme> = {
  "catppuccin-mocha": catppuccinMocha,
  sepia,
  ocean,
  midnight,
  aurora,
}

export const themes = themeMap

export function resolveTheme(theme: string | GlobeTheme | undefined): GlobeTheme {
  if (!theme) return catppuccinMocha
  if (typeof theme === "string") return themeMap[theme] ?? catppuccinMocha
  return theme
}
