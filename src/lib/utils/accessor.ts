import type { Accessor } from "../types"

/** Resolve an Accessor<D,V> into a concrete value for a given datum */
export function resolve<D, V>(accessor: Accessor<D, V>, datum: D): V {
  if (typeof accessor === "function") {
    return (accessor as (d: D) => V)(datum)
  }
  if (typeof accessor === "string") {
    return (datum as Record<string, unknown>)[accessor] as V
  }
  return accessor as V
}
