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
