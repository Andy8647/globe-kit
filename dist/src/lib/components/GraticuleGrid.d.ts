interface GraticuleGridProps {
    /** Grid cell size in degrees */
    gridDeg: number;
    /** How far above the globe surface (ratio). Default 0.08 */
    elevation?: number;
    /** Line color. Default "#585b70" */
    color?: string;
}
/**
 * A wireframe graticule (lat/lng grid) that floats above the globe.
 * Rendered as THREE.Line objects in a Group.
 */
export default function GraticuleGrid({ gridDeg, elevation, color, }: GraticuleGridProps): import("react/jsx-runtime").JSX.Element;
export {};
