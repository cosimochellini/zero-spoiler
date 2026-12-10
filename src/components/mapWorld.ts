import type { Box, Point, Rect, RegionLabel } from '~/components/chartGeometry'
import type { Leg, RouteStop } from '~/components/chartRoute'
import type { MapRegion, MapRegionView } from '~/lib/view/map'
import type { StopView } from '~/lib/view/places'
import type { TintId } from '~/lib/view/records'

/**
 * What a series' world map is drawn from: its box, its regions, what stands
 * on it besides, its sagas' hues, and its route if it has one. The engine
 * (`SeaChart*`, `PlaceMap`, `seaChartModel`) reads the world and nothing
 * else of the series. A world holds no record and no prose, so it may reach
 * the browser; where each place sits and its outline stay on the server
 * (`chartPointOf` on the series' archive), sent with a stop only once the
 * reader has reached it. So do the regions of a world whose region ids or
 * outlines would tell a reader where the story goes: the server sends the
 * reached ones with the page (`regions` on the payload).
 */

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

/**
 * The regions of a world that draws them from its own table, every one in
 * the browser: One Piece's, whose names its copy already ships.
 */
export interface StaticRegions {
  /** Where each region's name is written, across. */
  labels: Partial<Record<string, RegionLabel>>
  /**
   * The rule that opens regions: the regions a reader who has reached
   * places filed under these words (a place dossier's `region`) may see.
   */
  regionsFor: (words: Iterable<string>) => Set<string>
  /** Every region, by the id the opening rule names it by. */
  table: Partial<Record<string, MapRegion>>
}

/** What every world map has, whoever draws its regions. */
export interface WorldBase {
  /** The world's box across. */
  box: Box
  /**
   * Where a stop under fog stands when nothing else places it: the end of
   * the fog, the same for everyone.
   */
  fogEnd: Point
  /**
   * The window the map opens on across: the reader's own stretch, given the
   * open stops, the reader's stop and the dots under fog, nearest first.
   */
  openingOf: (open: StopView[], here: null | StopView, tail: Point[]) => Rect
  /**
   * Which names the map writes. Left out, every one: the regions', the
   * sagas', each open place's and where the reader is. `region-only` writes
   * the regions' alone, and each place keeps its name in its peek and its
   * label (#1921). `places` is a region's own map: the region's and its
   * places' names, with no saga and no "you are here", since the region's
   * last place need not be the reader's.
   */
  placeNames?: 'places' | 'region-only'
  /**
   * Whether each drawn region's name and outline lead to the region's own
   * page (`/places/regions/$region`, #1921).
   */
  regionPages?: true
  /** The route, for a world that has one; without it no leg is drawn. */
  route?: MapRoute
  /** Where a saga's name is written, given its open stops' points. */
  sagaSpotOf: (points: Point[], saga: number) => Point
  /** The sagas' hues, by their place in route order from 1, in turn. */
  sagaTints: TintId[]
}

/** A world that draws its own regions, every one in the browser. */
export interface StaticWorld extends WorldBase {
  /** Drawn on the world once its region is open, in this order. */
  decor: DecorGroup[]
  /** The world's own regions. */
  regions: StaticRegions
}

/**
 * A world whose regions the server sends, the reached ones only, with the
 * page. It has no decor here either: decor is keyed by region, so a static
 * list would name every region to every reader; it would come with the
 * server's regions instead.
 */
export interface ServerRegionWorld extends WorldBase {
  decor?: never
  regions?: never
}

/** A series' world map. */
export type MapWorld = ServerRegionWorld | StaticWorld

/** The regions the page sent, and the names of the seas it sent. */
export interface DrawnRegionsOptions {
  /** The reached regions the server sent, for a world without its own. */
  sent?: MapRegionView[] | undefined
  /** The names the server sent for a world's own regions, by id. */
  seas?: Partial<Record<string, string>> | undefined
}

/**
 * The regions to draw for open places filed under these words: the world's
 * own that its rule opens, named from `seas`, or those the server sent.
 */
export function drawnRegionsOf(
  world: MapWorld,
  words: string[],
  { seas, sent }: DrawnRegionsOptions,
): MapRegionView[] {
  const own = world.regions
  if (own === undefined) {
    return sent ?? []
  }

  const drawn: MapRegionView[] = []
  for (const id of own.regionsFor(words)) {
    const region = own.table[id]
    const label = own.labels[id]
    const name = seas?.[id]
    if (region !== undefined) {
      drawn.push({
        id,
        ...region,
        ...(label !== undefined && { label }),
        ...(name !== undefined && { name }),
      })
    }
  }

  return drawn
}
