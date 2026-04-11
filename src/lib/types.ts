import type { ReactNode } from "react"
import type { Object3D } from "three"

// ── Theme ──────────────────────────────────────────────────────────

export interface GlobeTheme {
  name: string
  globeTint: { r: number; g: number; b: number }
  atmosphere: string
  grid: string
  background: string
  text: string
  textSecondary: string
  accent: string
  frostedBg: string
  frostedBorder: string
}

// ── Label config ───────────────────────────────────────────────────

export interface LabelConfig {
  continents?: boolean
  countries?: boolean
  oceans?: boolean
  coordinates?: boolean
}

export interface CustomLabel {
  text: string
  lat: number
  lng: number
  size?: "small" | "medium" | "large"
}

// ── Entrance animations ────────────────────────────────────────────

export type EntranceType = "sprout" | "fade" | "scatter" | "none"

// ── Accessor helpers ───────────────────────────────────────────────

/** A function, string key, or static value */
export type Accessor<D, V> = ((d: D) => V) | (keyof D & string) | V

// ── Main props ─────────────────────────────────────────────────────

export interface GlobeProps<D = Record<string, unknown>> {
  /** Data array — each item becomes one marker on the globe */
  data: D[]

  /** Latitude accessor */
  lat: Accessor<D, number>

  /** Longitude accessor */
  lng: Accessor<D, number>

  /** Icon accessor — returns emoji string, image URL, or Object3D */
  icon?: Accessor<D, string | Object3D>

  /** Unique ID accessor — used for selection tracking */
  id?: Accessor<D, string>

  // ── Layout ─────────────────────────────────────

  /** Grid cell size in degrees. 0 = no grid, use exact coords. Default 5 */
  gridSize?: number

  /** How high the grid lines float above the surface (ratio). Default 0.06 */
  gridElevation?: number

  /** How high icons sit above the surface (ratio). Default 0.005 */
  iconElevation?: number

  /** Icon size in world units. Default 7 */
  iconSize?: number

  // ── Camera ─────────────────────────────────────

  /** Min camera distance (max zoom in). Default 200 */
  minDistance?: number

  /** Max camera distance (max zoom out). Default 500 */
  maxDistance?: number

  /** Initial camera distance. Default 350 */
  initialDistance?: number

  /** Auto-rotate. Default true */
  autoRotate?: boolean

  /** Auto-rotate speed. Default 0.3 */
  autoRotateSpeed?: number

  /** Rotate sensitivity. Default 0.25 */
  rotateSpeed?: number

  /** Enable scroll-to-zoom. Default true */
  enableZoom?: boolean

  /** Enable drag-to-rotate. Default true */
  enableRotate?: boolean

  // ── Appearance ─────────────────────────────────

  /** Built-in theme name or custom theme object */
  theme?: string | GlobeTheme

  /** Show starfield particles. Default true */
  starfield?: boolean

  /** Number of stars. Default 2000 */
  starfieldCount?: number

  /** Globe texture. Built-in name or URL. Default "blue-marble" */
  globeImage?: string

  /** Enable bump map. Default true */
  bumpMap?: boolean

  /** Atmosphere altitude ratio. Default 0.18 */
  atmosphereAltitude?: number

  // ── Labels ─────────────────────────────────────

  /** Which built-in label layers to show */
  labels?: LabelConfig | boolean

  /** Additional custom labels */
  customLabels?: CustomLabel[]

  // ── Animation ──────────────────────────────────

  /** Entrance animation type. Default "sprout" */
  entrance?: EntranceType

  /** Total entrance duration in seconds. Default 2.5 */
  entranceDuration?: number

  /** Max stagger delay in seconds. Default 2.0 */
  entranceStagger?: number

  // ── Interaction ────────────────────────────────

  /** Item click callback */
  onClick?: (item: D, event: React.MouseEvent) => void

  /** Hover callback */
  onHover?: (item: D | null) => void

  /** Controlled selected item ID — triggers fly-to */
  selectedId?: string | null

  // ── UI Slots (render props) ────────────────────

  /** Hover tooltip renderer */
  tooltip?: (item: D) => ReactNode

  /** Detail panel renderer */
  detailPanel?: (item: D, onClose: () => void) => ReactNode

  /** Filter bar renderer */
  filterBar?: () => ReactNode

  /** Header renderer */
  header?: () => ReactNode
}

// ── Internal types ─────────────────────────────────────────────────

export interface InternalDatum {
  lat: number
  lng: number
  type: "item" | "ocean" | "continent" | "country" | "coordinate"
  originalItem?: unknown
  label?: string
  icon?: string | Object3D
  id?: string
}
