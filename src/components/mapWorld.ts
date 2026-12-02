import type { Box, Point, Rect, RegionLabel } from '~/components/chartGeometry'
import type { Leg, RouteStop } from '~/components/chartRoute'
import type { StopView } from '~/lib/view/places'
import type { TintId } from '~/lib/view/records'

/**
 * What a series' world map is drawn from: its box, its regions and the rule
 * that opens them, what stands on it besides, its sagas' hues, and its route
 * if it has one. The engine (`SeaChart*`, `PlaceMap`, `seaChartModel`) reads
 * the world and nothing else of the series. A world holds no record and no
 * prose, so it may reach the browser; where each place sits and its outline
 * stay on the server (`chartPointOf` on the series' archive), sent with a
 * stop only once the reader has reached it.
 */

/**
 * How a region is drawn: open sea with waves, a stippled belt, a ruled band,
 * or land.
 */
export type RegionKind = 'band' | 'belt' | 'land' | 'sea'

/** A region's shape as a closed run of points, in the world's box across. */
export interface RegionPolygon {
  points: Point[]
}

/**
 * A region's shape as SVG path data, in the world's box across: upright it
 * is turned with the map as a whole.
 */
export interface RegionPath {
  d: string
}

/** One piece of a region: a rectangle, a polygon or a path. */
export type RegionShape = Rect | RegionPath | RegionPolygon

/** One region of the world: how it is drawn and the pieces it is made of. */
export interface MapRegion {
  kind: RegionKind
  shapes: RegionShape[]
}

/**
 * The house strokes a mark of the decor is drawn in. No style is named for
 * a place word (`mountain`, …): the archive gate looks for each series'
 * place words as quoted tokens in the client chunks.
 */
export type DecorStyle =
  | 'compass'
  | 'compassNorth'
  | 'compassRing'
  | 'current'
  | 'peak'
  | 'ridge'
  | 'seaKing'
  | 'snow'
  | 'summit'

/** A ring round a point, its radius in the world's units. */
export interface DecorCircle {
  at: Point
  /** Drawn with a stroke that keeps its width as the map scales. */
  nonScaling?: true
  r: number
  style: DecorStyle
}

/** Straight runs through points, as one path; `closed` shuts the last. */
export interface DecorLines {
  closed?: true
  lines: Point[][]
  style: DecorStyle
}

/** One mark of the decor. */
export type DecorMark = DecorCircle | DecorLines

/** Marks drawn together once a region is open: a landmark or an ornament. */
export interface DecorGroup {
  marks: DecorMark[]
  region: string
}

/** A route through the stops, for a world that has one. */
export interface MapRoute {
  /** The legs through the stops reached, in the order given. */
  legsOf: (stops: RouteStop[]) => Leg[]
  /** Where the route starts, before the first stop: a ring with no name. */
  origin: Point
  /** The line the fog tail follows from a stop to the fog's end. */
  tailLine: (from: Point) => Point[]
}

/** A series' world map. */
export interface MapWorld {
  /** The world's box across. */
  box: Box
  /** Drawn on the world once its region is open, in this order. */
  decor: DecorGroup[]
  /**
   * Where a stop under fog stands when nothing else places it: the end of
   * the fog, the same for everyone.
   */
  fogEnd: Point
  /** Where each region's name is written, across. */
  labels: Partial<Record<string, RegionLabel>>
  /**
   * The window the map opens on across: the reader's own stretch, given the
   * open stops, the reader's stop and the dots under fog, nearest first.
   */
  openingOf: (open: StopView[], here: null | StopView, tail: Point[]) => Rect
  /** Every region, by the id the opening rule names it by. */
  regions: Partial<Record<string, MapRegion>>
  /**
   * The rule that opens regions: the regions a reader who has reached
   * places filed under these words (a place dossier's `region`) may see.
   */
  regionsFor: (words: Iterable<string>) => Set<string>
  /** The route, for a world that has one; without it no leg is drawn. */
  route?: MapRoute
  /** Where a saga's name is written, given its open stops' points. */
  sagaSpotOf: (points: Point[], saga: number) => Point
  /** The sagas' hues, by their place in route order from 1, in turn. */
  sagaTints: TintId[]
}
