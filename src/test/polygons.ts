import type { MapPoint } from '~/lib/view/map'

/** One side of a polygon, from corner to corner. */
export type Edge = [MapPoint, MapPoint]

/** A polygon's edges, the last closing back to its first point. */
export function edgesOf(points: MapPoint[]): Edge[] {
  return points.map((point, at) => [
    point,
    points[(at + 1) % points.length] ?? point,
  ])
}

/** Whether a point lies inside a polygon (even-odd). */
export function inside({ x, y }: MapPoint, points: MapPoint[]): boolean {
  let within = false
  for (const [a, b] of edgesOf(points)) {
    if (
      a.y > y !== b.y > y
      && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
    ) {
      within = !within
    }
  }

  return within
}
