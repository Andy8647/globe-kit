/** lat/lng to camera position using three-globe's convention */
export declare function latLngToCamera(lat: number, lng: number, radius: number): [number, number, number];
/** Smooth ease-in-out cubic */
export declare function easeInOutCubic(t: number): number;
/** Deterministic hash -> [0, 2*PI) for stagger phases */
export declare function hashPhase(str: string): number;
