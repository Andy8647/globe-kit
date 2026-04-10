import * as THREE from "three";
/** Create a SpriteMaterial for an emoji character */
export declare function createEmojiMaterial(emoji: string, cache: Map<string, THREE.SpriteMaterial>): THREE.SpriteMaterial;
/** Create a SpriteMaterial for a text label */
export declare function createTextMaterial(text: string, opts: {
    width: number;
    height: number;
    font: string;
    color: string;
}, cache: Map<string, THREE.SpriteMaterial>): THREE.SpriteMaterial;
