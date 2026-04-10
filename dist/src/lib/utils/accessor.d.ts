import { Accessor } from '../types';
/** Resolve an Accessor<D,V> into a concrete value for a given datum */
export declare function resolve<D, V>(accessor: Accessor<D, V>, datum: D): V;
