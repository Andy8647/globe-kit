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
  } = props

  return (
    <div style={{ width: "100%", height: "100%", background: resolvedTheme.background }}>
      <Canvas
        camera={{ position: [0, 0, initialDistance], fov: 50, near: 1, far: 2000 }}
        style={{ width: "100%", height: "100%" }}
      >
        {starfield !== false && (
          <Starfield count={starfieldCount} theme={resolvedTheme} />
        )}
        <GlobeScene {...props} resolvedTheme={resolvedTheme} />
      </Canvas>

      {/* Render UI overlay slots outside the canvas */}
      {props.header?.()}
      {props.filterBar?.()}
    </div>
  )
}
