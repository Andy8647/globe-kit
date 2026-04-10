import { useState, useCallback } from "react"
import { Canvas } from "@react-three/fiber"
import type { GlobeProps, GlobeTheme } from "../types"
import { resolveTheme } from "../themes"
import GlobeScene from "./GlobeScene"
import Starfield from "./Starfield"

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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Internal selection state for detailPanel (if user doesn't control it)
  const [internalSelected, setInternalSelected] = useState<D | null>(null)

  const handleHover = useCallback(
    (item: D | null) => {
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

  // Determine which item to show in detail panel
  const detailItem = internalSelected

  return (
    <div
      style={{ width: "100%", height: "100%", background: resolvedTheme.background, position: "relative" }}
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
    >
      <Canvas
        camera={{ position: [0, 0, initialDistance], fov: 50, near: 1, far: 2000 }}
        style={{ width: "100%", height: "100%" }}
      >
        {starfield !== false && (
          <Starfield count={starfieldCount} theme={resolvedTheme} />
        )}
        <GlobeScene
          {...props}
          onClick={handleClick}
          onHover={handleHover}
          resolvedTheme={resolvedTheme}
        />
      </Canvas>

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
          style={{
            position: "fixed",
            left: mousePos.x + 16,
            top: mousePos.y - 10,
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
