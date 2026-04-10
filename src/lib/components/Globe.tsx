import { memo, useState, useCallback, useEffect, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import type { GlobeProps, GlobeTheme } from "../types"
import { resolveTheme } from "../themes"
import GlobeScene from "./GlobeScene"
import Starfield from "./Starfield"

type GlobeCanvasProps<D> = GlobeProps<D> & {
  initialDistance: number
  resolvedTheme: GlobeTheme
  starfield: boolean
  starfieldCount: number
  onItemClick: (item: D, event: React.MouseEvent) => void
  onItemHover: (item: D | null) => void
}

function GlobeCanvasInner<D = Record<string, unknown>>(
  props: GlobeCanvasProps<D>,
) {
  const {
    initialDistance,
    resolvedTheme,
    starfield,
    starfieldCount,
    onItemClick,
    onItemHover,
    ...sceneProps
  } = props

  return (
    <Canvas
      camera={{ position: [0, 0, initialDistance], fov: 50, near: 1, far: 2000 }}
      style={{ width: "100%", height: "100%" }}
    >
      {starfield !== false && (
        <Starfield count={starfieldCount} theme={resolvedTheme} />
      )}
      <GlobeScene
        {...sceneProps}
        onClick={onItemClick}
        onHover={onItemHover}
        resolvedTheme={resolvedTheme}
      />
    </Canvas>
  )
}

const GlobeCanvas = memo(GlobeCanvasInner) as typeof GlobeCanvasInner

export default function Globe<D = Record<string, unknown>>(props: GlobeProps<D>) {
  const resolvedTheme: GlobeTheme = resolveTheme(props.theme)
  const {
    starfield = true,
    starfieldCount = 2000,
    initialDistance = 350,
    tooltip,
    detailPanel,
    onClick,
  } = props

  // Internal hover state for tooltip
  const [hoveredItem, setHoveredItem] = useState<D | null>(null)
  const hoveredItemRef = useRef<D | null>(null)
  const mousePosRef = useRef({ x: 0, y: 0 })
  const tooltipRef = useRef<HTMLDivElement | null>(null)

  // Internal selection state for detailPanel (if user doesn't control it)
  const [internalSelected, setInternalSelected] = useState<D | null>(null)

  const syncTooltipPosition = useCallback(() => {
    const tooltipEl = tooltipRef.current
    if (!tooltipEl) return

    tooltipEl.style.left = `${mousePosRef.current.x + 16}px`
    tooltipEl.style.top = `${mousePosRef.current.y - 10}px`
  }, [])

  const handleHover = useCallback(
    (item: D | null) => {
      if (hoveredItemRef.current === item) return
      hoveredItemRef.current = item
      setHoveredItem(item)
      props.onHover?.(item)
    },
    [props.onHover],
  )

  const handleClick = useCallback(
    (item: D, event: React.MouseEvent) => {
      setInternalSelected(item)
      onClick?.(item, event)
    },
    [onClick],
  )

  const handleCloseDetail = useCallback(() => {
    setInternalSelected(null)
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    mousePosRef.current = { x: e.clientX, y: e.clientY }
    syncTooltipPosition()
  }, [syncTooltipPosition])

  useEffect(() => {
    syncTooltipPosition()
  }, [hoveredItem, syncTooltipPosition])

  // Determine which item to show in detail panel
  const detailItem = internalSelected

  return (
    <div
      style={{ width: "100%", height: "100%", background: resolvedTheme.background, position: "relative" }}
      onMouseMove={handleMouseMove}
    >
      <GlobeCanvas
        {...props}
        initialDistance={initialDistance}
        resolvedTheme={resolvedTheme}
        starfield={starfield}
        starfieldCount={starfieldCount}
        onItemClick={handleClick}
        onItemHover={handleHover}
      />

      {/* UI overlay slots */}
      {props.header && (
        <div style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 50, pointerEvents: "none" }}>
          <div style={{ pointerEvents: "auto" }}>{props.header()}</div>
        </div>
      )}

      {props.filterBar && (
        <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 50 }}>
          {props.filterBar()}
        </div>
      )}

      {/* Tooltip follows cursor */}
      {tooltip && hoveredItem && (
        <div
          ref={tooltipRef}
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            zIndex: 300,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: resolvedTheme.frostedBg,
            backdropFilter: "blur(8px)",
            border: `1px solid ${resolvedTheme.frostedBorder}`,
            borderRadius: 8,
            padding: "8px 12px",
            pointerEvents: "none",
            maxWidth: 240,
          }}
        >
          {tooltip(hoveredItem)}
        </div>
      )}

      {/* Detail panel */}
      {detailPanel && detailItem && (
        detailPanel(detailItem, handleCloseDetail)
      )}
    </div>
  )
}
