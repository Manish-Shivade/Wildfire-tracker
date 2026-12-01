import type { Geometry } from '../types';

/**
 * Returns a [lat, lng] position for a geometry so it can be placed on the map,
 * or null if the geometry has no usable coordinates.
 *
 * EONET stores coordinates as [lng, lat]. Leaflet expects [lat, lng], so we flip them.
 * - Point:   use the coordinates directly.
 * - Polygon: use the average of the outer ring's points (a simple centroid).
 */
export function getLatLng(geometry: Geometry | undefined): [number, number] | null {
  if (!geometry) return null;

  if (geometry.type === 'Point') {
    const [lng, lat] = geometry.coordinates as number[];
    return [lat, lng];
  }

  if (geometry.type === 'Polygon') {
    const ring = (geometry.coordinates as number[][][])[0];
    if (!ring?.length) return null;
    const sum = ring.reduce(
      (acc, [lng, lat]) => [acc[0] + lng, acc[1] + lat],
      [0, 0]
    );
    return [sum[1] / ring.length, sum[0] / ring.length];
  }

  return null;
}
