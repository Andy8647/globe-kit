import { GlobeTheme } from '../types';
import * as THREE from "three";
/** Load earth satellite image, apply grayscale + theme tint */
export declare function loadTintedEarthTexture(theme: GlobeTheme): Promise<THREE.Texture>;
