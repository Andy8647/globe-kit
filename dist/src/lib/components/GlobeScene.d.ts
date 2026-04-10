import { GlobeProps, GlobeTheme } from '../types';
type GlobeSceneProps<D> = GlobeProps<D> & {
    resolvedTheme: GlobeTheme;
};
export default function GlobeScene<D = Record<string, unknown>>(props: GlobeSceneProps<D>): import("react/jsx-runtime").JSX.Element;
export {};
