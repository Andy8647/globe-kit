import { GlobeTheme } from '../types';
export declare const catppuccinMocha: GlobeTheme;
export declare const sepia: GlobeTheme;
export declare const ocean: GlobeTheme;
export declare const midnight: GlobeTheme;
export declare const aurora: GlobeTheme;
export declare const themes: Record<string, GlobeTheme>;
export declare function resolveTheme(theme: string | GlobeTheme | undefined): GlobeTheme;
