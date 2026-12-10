declare module 'd3-geo' {
  interface GeoProjection {
    (point: [number, number]): [number, number] | null
    parallels(value: [number, number]): this
    rotate(value: [number, number, number]): this
    center(value: [number, number]): this
    scale(value: number): this
    translate(value: [number, number]): this
  }
  export function geoAlbers(): GeoProjection
}
