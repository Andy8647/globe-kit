import { GlobeTheme, InternalDatum, LabelConfig, CustomLabel } from '../types';
import * as THREE from "three";
export declare function generateLabelData(config: LabelConfig, customLabels?: CustomLabel[]): InternalDatum[];
export declare function useLabelMaterials(theme: GlobeTheme): {
    ocean: (text: string) => THREE.SpriteMaterial;
    continent: (text: string) => THREE.SpriteMaterial;
    country: (text: string) => THREE.SpriteMaterial;
};
