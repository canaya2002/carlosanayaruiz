import { geoAlbers } from 'd3-geo'
import { ALBERS } from '@/data/region-map'

/**
 * The same geoAlbers that drew the land. Pins call this with real
 * latitude and longitude, so a city cannot drift off its state.
 */
const projection = geoAlbers()
  .parallels(ALBERS.parallels)
  .rotate(ALBERS.rotate)
  .center(ALBERS.center)
  .scale(ALBERS.scale)
  .translate(ALBERS.translate)

export function projectCity(lat: number, lon: number): { x: number; y: number } {
  const point = projection([lon, lat])
  if (!point) return { x: 0, y: 0 }
  return { x: point[0], y: point[1] }
}
