/** Snap items to a grid, one item per cell, with neighbor fallback */
export declare function snapToGrid<D>(items: D[], latFn: (d: D) => number, lngFn: (d: D) => number, idFn: (d: D) => string, gridDeg: number): Map<D, [number, number]>;
