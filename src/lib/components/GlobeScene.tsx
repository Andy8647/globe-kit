import { useRef, useEffect, useState, useCallback, useMemo } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import R3fGlobe from "r3f-globe"
import type { GlobeMethods } from "r3f-globe"
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib"
import * as THREE from "three"
import type { GlobeProps, GlobeTheme, InternalDatum, LabelConfig } from "../types"
import { resolve } from "../utils/accessor"
import { loadTintedEarthTexture } from "../utils/earthTexture"
import { createEmojiMaterial } from "../utils/textureCache"
import { snapToGrid } from "../layout/gridSnap"
import { latLngToCamera, easeInOutCubic, hashPhase } from "../utils/coords"
import { elasticOut, getEntranceProgress } from "../animations/entrance"
import { computeLimbFade } from "../animations/limbFade"
import { generateLabelData, useLabelMaterials } from "./LabelLayer"
import GraticuleGrid from "./GraticuleGrid"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type GlobeSceneProps<D> = GlobeProps<D> & { resolvedTheme: GlobeTheme }

// ---------------------------------------------------------------------------
// GlobeScene — lives inside the R3F Canvas
// ---------------------------------------------------------------------------

export default function GlobeScene<D = Record<string, unknown>>(
  props: GlobeSceneProps<D>,
) {
  const {
    data,
    lat: latAcc,
    lng: lngAcc,
    icon: iconAcc,
    id: idAcc,
    gridSize = 5,
    gridElevation = 0.06,
    iconElevation = 0.005,
    iconSize = 7,
    minDistance = 200,
    maxDistance = 500,
    autoRotate: autoRotateProp = true,
    autoRotateSpeed = 0.3,
    rotateSpeed = 0.25,
    enableZoom = true,
    enableRotate = true,
    entrance = "sprout",
    entranceDuration: _entranceDuration = 2.5,
    entranceStagger = 2.0,
    selectedId,
    onClick,
    onHover,
    labels,
    customLabels,
    bumpMap = true,
    atmosphereAltitude = 0.18,
    resolvedTheme: theme,
  } = props

  const globeRef = useRef<GlobeMethods>(undefined)
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()

  // ── Auto-rotate (disable on user interaction) ──────────────────
  const [autoRotate, setAutoRotate] = useState(autoRotateProp)
  const handleUserInteraction = useCallback(() => setAutoRotate(false), [])

  // ── Earth material (tinted) ────────────────────────────────────
  const [globeMaterial, setGlobeMaterial] = useState<THREE.Material | undefined>()
  useEffect(() => {
    loadTintedEarthTexture(theme).then((texture) => {
      setGlobeMaterial(
        new THREE.MeshStandardMaterial({ map: texture, roughness: 1, metalness: 0 }),
      )
    })
  }, [theme])

  // ── Resolve data → InternalDatum[] with grid-snap ──────────────
  const objectData = useMemo<InternalDatum[]>(() => {
    // Extract accessors
    const latFn = (d: D) => resolve(latAcc, d)
    const lngFn = (d: D) => resolve(lngAcc, d)
    const idFn = (d: D) => (idAcc ? resolve(idAcc, d) : String(resolve(latAcc, d)))

    // Grid-snap items
    const gridPositions =
      gridSize > 0
        ? snapToGrid(data, latFn, lngFn, idFn, gridSize)
        : null

    const itemData: InternalDatum[] = data.map((d) => {
      const pos = gridPositions?.get(d) ?? [latFn(d), lngFn(d)]
      return {
        lat: pos[0],
        lng: pos[1],
        type: "item" as const,
        originalItem: d,
        icon: iconAcc ? resolve(iconAcc, d) : undefined,
        id: idAcc ? resolve(idAcc, d) : undefined,
      }
    })

    // Build label data from config
    const labelConfig: LabelConfig =
      typeof labels === "boolean"
        ? { continents: labels, countries: labels, oceans: labels }
        : labels ?? {}

    const labelData = generateLabelData(labelConfig, customLabels)

    return [...itemData, ...labelData]
  }, [data, latAcc, lngAcc, iconAcc, idAcc, gridSize, labels, customLabels])

  // ── Texture caches ─────────────────────────────────────────────
  const emojiCache = useRef<Map<string, THREE.SpriteMaterial>>(new Map())
  const labelMaterials = useLabelMaterials(theme)

  // ── Entrance timing ────────────────────────────────────────────
  const entranceStart = useRef(performance.now())

  // ── Limb-fade helper ───────────────────────────────────────────
  const _spriteWorldPos = useMemo(() => new THREE.Vector3(), [])
  const _cameraWorldPos = useMemo(() => new THREE.Vector3(), [])
  const limbFade = useCallback(
    (sprite: THREE.Object3D, cam: THREE.Camera): number => {
      sprite.updateWorldMatrix(true, false)
      cam.updateWorldMatrix(true, false)
      sprite.getWorldPosition(_spriteWorldPos)
      cam.getWorldPosition(_cameraWorldPos)
      return computeLimbFade(_spriteWorldPos, _cameraWorldPos)
    },
    [_cameraWorldPos, _spriteWorldPos],
  )

  // ── Build 3D objects ───────────────────────────────────────────
  const objectThreeObjectFn = useCallback(
    (d: object) => {
      const datum = d as InternalDatum
      const born = entranceStart.current

      // --- Ocean label ---
      if (datum.type === "ocean") {
        const sprite = new THREE.Sprite(labelMaterials.ocean(datum.label!).clone())
        const sw = 18
        const sh = 2.2
        sprite.scale.set(0, 0, 1)
        const delay = 1.8 + Math.random() * 0.6
        sprite.onBeforeRender = (_r, _s, cam) => {
          const p = getEntranceProgress(born, delay, 0.8)
          const e = elasticOut(p)
          const fade = limbFade(sprite, cam)
          sprite.scale.set(sw * e, sh * e, 1)
          sprite.material.opacity = p * fade
        }
        return sprite
      }

      // --- Continent label ---
      if (datum.type === "continent") {
        const sprite = new THREE.Sprite(labelMaterials.continent(datum.label!).clone())
        const sw = 35
        const sh = 4.5
        sprite.scale.set(0, 0, 1)
        const delay = 2.0 + Math.random() * 0.5
        sprite.onBeforeRender = (_r, _s, cam) => {
          const p = getEntranceProgress(born, delay, 1.0)
          const fade = limbFade(sprite, cam)
          sprite.scale.set(sw * p, sh * p, 1)
          sprite.material.opacity = p * 0.22 * fade
        }
        return sprite
      }

      // --- Country label ---
      if (datum.type === "country") {
        const sprite = new THREE.Sprite(labelMaterials.country(datum.label!).clone())
        const sw = 10
        const sh = 1.5
        sprite.scale.set(0, 0, 1)
        const delay = 2.2 + Math.random() * 0.8
        sprite.onBeforeRender = (_r, _s, cam) => {
          const p = getEntranceProgress(born, delay, 0.6)
          const fade = limbFade(sprite, cam)
          sprite.scale.set(sw * p, sh * p, 1)
          sprite.material.opacity = p * 0.4 * fade
        }
        return sprite
      }

      // --- Item (emoji) sprite ---
      const emoji = (typeof datum.icon === "string" ? datum.icon : null) ?? "📍"
      const group = new THREE.Group()
      const sprite = new THREE.Sprite(
        createEmojiMaterial(emoji, emojiCache.current).clone(),
      )
      const baseSize = iconSize
      let currentOpacity = 0

      const phase = hashPhase(datum.id ?? emoji)
      const delay =
        entrance === "none"
          ? 0
          : 0.3 + (phase / (Math.PI * 2)) * entranceStagger
      const sproutDuration = entrance === "none" ? 0 : 0.7

      sprite.scale.set(0, 0, 1)
      group.renderOrder = 10
      sprite.renderOrder = 10

      sprite.onBeforeRender = (_r, _s, cam) => {
        const now = performance.now()
        const t = now * 0.001
        const progress = sproutDuration > 0
          ? getEntranceProgress(born, delay, sproutDuration)
          : 1

        let grow: number
        if (entrance === "sprout") {
          grow = elasticOut(progress)
        } else if (entrance === "fade") {
          grow = progress
        } else if (entrance === "scatter") {
          grow = elasticOut(progress)
        } else {
          grow = 1
        }

        // Limb fade
        const fade = limbFade(group, cam)

        // Ongoing float after entrance complete
        const bob = progress >= 1 ? Math.sin(t * 1.2 + phase) * 0.4 : 0
        const pulse =
          progress >= 1
            ? baseSize + Math.sin(t * 2.0 + phase) * 0.3
            : baseSize

        const s = pulse * grow
        const targetOpacity = fade * Math.min(progress, 1)
        currentOpacity += (targetOpacity - currentOpacity) * 0.18
        sprite.scale.set(s, s, 1)
        sprite.material.opacity = currentOpacity
        sprite.position.y = (1 - grow) * -3 + bob
      }

      group.add(sprite)
      return group
    },
    [entrance, entranceStagger, iconSize, labelMaterials, limbFade],
  )

  // ── Object altitude accessor ───────────────────────────────────
  const objectAltitudeFn = useCallback(
    (d: object) => {
      const t = (d as InternalDatum).type
      if (t === "ocean") return 0.008
      if (t === "continent") return 0.003
      if (t === "country") return 0.006
      return iconElevation
    },
    [iconElevation],
  )

  // ── Click handler ──────────────────────────────────────────────
  const handleClick = useCallback(
    (_layer: string, elemData: object | undefined, event: React.MouseEvent) => {
      if (!elemData || !onClick) return
      const datum = elemData as InternalDatum
      if (datum.type === "item" && datum.originalItem) {
        onClick(datum.originalItem as D, event)
      }
    },
    [onClick],
  )

  // ── Hover handler ──────────────────────────────────────────────
  const handleHover = useCallback(
    (_layer: string | undefined, elemData: object | undefined) => {
      const datum = elemData as InternalDatum | undefined
      const isItem = datum?.type === "item"
      document.body.style.cursor = isItem ? "pointer" : ""
      onHover?.(isItem && datum?.originalItem ? (datum.originalItem as D) : null)
    },
    [onHover],
  )

  // ── Fly-to animation ──────────────────────────────────────────
  const flyRef = useRef<{
    start: THREE.Vector3
    end: THREE.Vector3
    startTime: number
    duration: number
  } | null>(null)

  useEffect(() => {
    if (!selectedId) return
    // Find the matching item in objectData
    const target = objectData.find(
      (d) => d.type === "item" && d.id === selectedId,
    )
    if (!target) return

    const flyDistance = Math.min(camera.position.length(), 220)
    const [tx, ty, tz] = latLngToCamera(target.lat, target.lng, flyDistance)
    flyRef.current = {
      start: camera.position.clone(),
      end: new THREE.Vector3(tx, ty, tz),
      startTime: performance.now(),
      duration: 1500,
    }
  }, [selectedId, objectData, camera])

  useFrame(() => {
    const fly = flyRef.current
    if (!fly) return
    const elapsed = performance.now() - fly.startTime
    const t = Math.min(elapsed / fly.duration, 1)
    camera.position.lerpVectors(fly.start, fly.end, easeInOutCubic(t))
    camera.lookAt(0, 0, 0)
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0)
      controlsRef.current.update()
    }
    if (t >= 1) flyRef.current = null
  })

  // ── Render ─────────────────────────────────────────────────────
  return (
    <>
      <R3fGlobe
        ref={globeRef}
        showGlobe={true}
        {...(globeMaterial ? { globeMaterial } : {})}
        bumpImageUrl={
          bumpMap
            ? "//unpkg.com/three-globe/example/img/earth-topology.png"
            : undefined
        }
        showAtmosphere={true}
        atmosphereColor={theme.atmosphere}
        atmosphereAltitude={atmosphereAltitude}
        showGraticules={false}
        objectsData={objectData}
        objectLat="lat"
        objectLng="lng"
        objectAltitude={objectAltitudeFn}
        objectThreeObject={objectThreeObjectFn}
        onClick={handleClick}
        onHover={handleHover}
      />

      <GraticuleGrid
        gridDeg={gridSize}
        elevation={gridElevation}
        color={theme.grid}
      />

      <OrbitControls
        ref={controlsRef}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
        enablePan={false}
        enableZoom={enableZoom}
        enableRotate={enableRotate}
        minDistance={minDistance}
        maxDistance={maxDistance}
        rotateSpeed={rotateSpeed}
        zoomSpeed={0.6}
        enableDamping
        dampingFactor={0.08}
        onStart={handleUserInteraction}
      />

      <ambientLight intensity={1.6} color={theme.text} />
      <directionalLight position={[100, 80, 100]} intensity={0.5} color={theme.text} />
    </>
  )
}
