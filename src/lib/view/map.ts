/**
 * A world map's regions as the page draws them, shared by the server, which
 * sends a series' reached regions with its pages, and the engine, which
 * draws them (`MapWorld`, `~/components/mapWorld`). In the world's box,
 * across.
 */

/** A point in the world's box. */
export interface MapPoint {
  x: number
  y: number
}

/** A rectangle in the world's box. */
export interface MapRect extends MapPoint {
  height: number
  width: number
}

/** A region's shape as a closed run of points. */
export interface RegionPolygon {
  points: MapPoint[]
}

/**
 * A region's shape as SVG path data: upright it is turned with the map as a
 * whole.
 */
export interface RegionPath {
  d: string
}

/** One piece of a region: a rectangle, a polygon or a path. */
export type RegionShape = MapRect | RegionPath | RegionPolygon

/**
 * How a region is drawn: open sea with waves, a stippled belt, a ruled band,
 * or land.
 */
export type RegionKind = 'band' | 'belt' | 'land' | 'sea'

/** One region: how it is drawn and the pieces it is made of. */
export interface MapRegion {
  kind: RegionKind
  shapes: RegionShape[]
}

/** Where a region's name is written. */
export interface RegionLabelView {
  at: MapPoint
  /** A band, named along its length when it stands upright. */
  upright?: true
}

/**
 * One region the reader has opened, as the page draws it: its id, its
 * pieces, and where and what its name is written, if it is named.
 */
export interface MapRegionView extends MapRegion {
  id: string
  label?: RegionLabelView
  name?: string
}

/** A world's box across: its width and height, in its own units. */
export interface MapBox {
  height: number
  width: number
}

/** The box a world is drawn in, unless it names its own. */
export const WORLD_BOX: MapBox = { width: 1600, height: 800 }

/** The least of the chart a stretch shows, across: room for a stop each side. */
const CROP: MapPoint = { x: 360, y: 240 }
/** The sea left around the points a stretch frames, both sides together. */
const CROP_MARGINS = 120
/** Half, to find a middle. */
const MIDDLE = 0.5

/**
 * The part of the chart that frames these points, across: their bounds with
 * a margin of sea, at least `CROP` and in its proportions, and kept inside
 * the chart. A place's own page draws this stretch of the route, and the
 * server frames a region's own page with it (#1921).
 */
export function cropAround(
  points: MapPoint[],
  box: MapBox = WORLD_BOX,
): MapRect {
  const xs = points.map(({ x }) => x)
  const ys = points.map(({ y }) => y)
  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const right = Math.max(...xs)
  const bottom = Math.max(...ys)
  const ratio = CROP.x / CROP.y
  const tall = Math.max(bottom - top + CROP_MARGINS, CROP.y)
  const width = Math.min(
    Math.max(right - left + CROP_MARGINS, CROP.x, tall * ratio),
    box.width,
  )
  const height = Math.min(width / ratio, box.height)
  const inside = (centre: number, size: number, room: number): number =>
    Math.min(Math.max(centre - size * MIDDLE, 0), room - size)

  return {
    x: inside((left + right) * MIDDLE, width, box.width),
    y: inside((top + bottom) * MIDDLE, height, box.height),
    width,
    height,
  }
}

/** A place as its frame reads it: its point, and the region it is filed under. */
export interface FramedPlace {
  at: MapPoint
  sea: null | string
}

/**
 * The stretch a place's own page frames on a world with no route (Game of
 * Thrones, #1737): the place, and the point its region is named at when the
 * region is drawn with a name. The sea has neither, so a place on it is
 * framed alone. The server reads it to send only what the stretch shows
 * (`inFrame`, #2394) and the browser to draw it, so the two never part.
 */
export function placeFrame(
  { at, sea }: FramedPlace,
  regions: MapRegionView[],
  box?: MapBox,
): MapRect {
  // A sent region's id is the region word its places are filed under.
  const region = regions.find(({ id }) => id === sea)
  const label = region?.name === undefined ? undefined : region.label

  return cropAround(label === undefined ? [at] : [at, label.at], box)
}

/** Whether a point lies inside a stretch of the world. */
export function isIn(at: MapPoint, crop: MapRect): boolean {
  return (
    at.x >= crop.x
    && at.x <= crop.x + crop.width
    && at.y >= crop.y
    && at.y <= crop.y + crop.height
  )
}

/** Every corner of a region's piece, in the world's box; none for a path. */
export function cornersOf(shape: RegionShape): MapPoint[] {
  if ('points' in shape) {
    return shape.points
  }
  if ('d' in shape) {
    return []
  }

  return [
    { x: shape.x, y: shape.y },
    { x: shape.x + shape.width, y: shape.y + shape.height },
  ]
}
