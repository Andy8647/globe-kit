import { useCallback, useRef } from "react"
import * as THREE from "three"
import type { GlobeTheme, InternalDatum, LabelConfig, CustomLabel } from "../types"
import { createTextMaterial } from "../utils/textureCache"

// ---------------------------------------------------------------------------
// Static label datasets
// ---------------------------------------------------------------------------

const OCEAN_LABELS: { name: string; lat: number; lng: number }[] = [
  { name: "PACIFIC OCEAN", lat: 0, lng: -160 },
  { name: "ATLANTIC OCEAN", lat: 15, lng: -35 },
  { name: "INDIAN OCEAN", lat: -20, lng: 75 },
  { name: "SOUTHERN OCEAN", lat: -62, lng: 0 },
  { name: "ARCTIC OCEAN", lat: 78, lng: 0 },
]

const CONTINENT_LABELS: { name: string; lat: number; lng: number }[] = [
  { name: "ASIA", lat: 45, lng: 85 },
  { name: "EUROPE", lat: 54, lng: 15 },
  { name: "AFRICA", lat: 5, lng: 22 },
  { name: "NORTH AMERICA", lat: 48, lng: -100 },
  { name: "SOUTH AMERICA", lat: -15, lng: -58 },
  { name: "OCEANIA", lat: -25, lng: 135 },
]

const COUNTRY_LABELS: { name: string; lat: number; lng: number }[] = [
  { name: "Russia", lat: 62, lng: 95 },
  { name: "China", lat: 35, lng: 103 },
  { name: "India", lat: 22, lng: 78 },
  { name: "Japan", lat: 36, lng: 138 },
  { name: "Korea", lat: 36, lng: 128 },
  { name: "Philippines", lat: 13, lng: 122 },
  { name: "Indonesia", lat: -2, lng: 118 },
  { name: "Thailand", lat: 15, lng: 101 },
  { name: "Myanmar", lat: 20, lng: 97 },
  { name: "Malaysia", lat: 4, lng: 109 },
  { name: "Vietnam", lat: 16, lng: 108 },
  { name: "Pakistan", lat: 30, lng: 70 },
  { name: "Iran", lat: 33, lng: 53 },
  { name: "Iraq", lat: 33, lng: 44 },
  { name: "Turkey", lat: 39, lng: 35 },
  { name: "Saudi Arabia", lat: 24, lng: 45 },
  { name: "Egypt", lat: 27, lng: 30 },
  { name: "Kazakhstan", lat: 48, lng: 68 },
  { name: "Mongolia", lat: 47, lng: 105 },
  { name: "France", lat: 47, lng: 2 },
  { name: "Spain", lat: 40, lng: -4 },
  { name: "Italy", lat: 43, lng: 12 },
  { name: "Germany", lat: 51, lng: 10 },
  { name: "Ukraine", lat: 49, lng: 32 },
  { name: "Norway", lat: 64, lng: 12 },
  { name: "Greece", lat: 39, lng: 22 },
  { name: "Morocco", lat: 32, lng: -6 },
  { name: "Algeria", lat: 28, lng: 3 },
  { name: "United States", lat: 39, lng: -98 },
  { name: "Canada", lat: 56, lng: -106 },
  { name: "Mexico", lat: 23, lng: -102 },
  { name: "Brazil", lat: -10, lng: -52 },
  { name: "Argentina", lat: -35, lng: -65 },
  { name: "Colombia", lat: 4, lng: -72 },
  { name: "Nigeria", lat: 10, lng: 8 },
  { name: "Congo", lat: -3, lng: 23 },
  { name: "Sudan", lat: 16, lng: 30 },
  { name: "South Africa", lat: -30, lng: 25 },
  { name: "Kenya", lat: 0, lng: 38 },
  { name: "Ethiopia", lat: 9, lng: 39 },
  { name: "Madagascar", lat: -19, lng: 47 },
  { name: "Australia", lat: -25, lng: 134 },
  { name: "New Zealand", lat: -42, lng: 173 },
  { name: "Sri Lanka", lat: 7.5, lng: 80.5 },
]

// ---------------------------------------------------------------------------
// Generate label InternalDatum[] from config
// ---------------------------------------------------------------------------

export function generateLabelData(
  config: LabelConfig,
  customLabels?: CustomLabel[],
): InternalDatum[] {
  const result: InternalDatum[] = []

  if (config.oceans) {
    for (const o of OCEAN_LABELS) {
      result.push({
        lat: o.lat,
        lng: o.lng,
        type: "ocean",
        label: o.name,
      })
    }
  }

  if (config.continents) {
    for (const c of CONTINENT_LABELS) {
      result.push({
        lat: c.lat,
        lng: c.lng,
        type: "continent",
        label: c.name,
      })
    }
  }

  if (config.countries) {
    for (const c of COUNTRY_LABELS) {
      result.push({
        lat: c.lat,
        lng: c.lng,
        type: "country",
        label: c.name,
      })
    }
  }

  if (customLabels) {
    for (const cl of customLabels) {
      result.push({
        lat: cl.lat,
        lng: cl.lng,
        type: "country", // render custom labels like country labels
        label: cl.text,
      })
    }
  }

  return result
}

// ---------------------------------------------------------------------------
// Hook: cached label material creators, themed
// ---------------------------------------------------------------------------

export function useLabelMaterials(theme: GlobeTheme) {
  const oceanCache = useRef<Map<string, THREE.SpriteMaterial>>(new Map())
  const continentCache = useRef<Map<string, THREE.SpriteMaterial>>(new Map())
  const countryCache = useRef<Map<string, THREE.SpriteMaterial>>(new Map())

  const ocean = useCallback(
    (text: string) =>
      createTextMaterial(
        text,
        {
          width: 512,
          height: 64,
          font: "32px 'Inter', system-ui, sans-serif",
          color: `${theme.textSecondary}4d`, // ~30% opacity
        },
        oceanCache.current,
      ),
    [theme],
  )

  const continent = useCallback(
    (text: string) => {
      const spaced = text.split("").join("  ")
      return createTextMaterial(
        spaced,
        {
          width: 1024,
          height: 128,
          font: "bold 72px 'Inter', system-ui, sans-serif",
          color: `${theme.textSecondary}33`, // ~20% opacity
        },
        continentCache.current,
      )
    },
    [theme],
  )

  const country = useCallback(
    (text: string) =>
      createTextMaterial(
        text,
        {
          width: 512,
          height: 64,
          font: "36px 'Inter', system-ui, sans-serif",
          color: `${theme.textSecondary}59`, // ~35% opacity
        },
        countryCache.current,
      ),
    [theme],
  )

  return { ocean, continent, country }
}
