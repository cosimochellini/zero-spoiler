import { cropAround, type Point, type Rect } from '~/components/chartGeometry'
import { spacedAlong } from '~/components/chartRoute'
import type { MapWorld } from '~/components/mapWorld'
import { isOnRoute } from '~/components/seaChartNames'
import type { MapRegionView } from '~/lib/view/map'
import type { PlaceChartView, RouteStopView } from '~/lib/view/places'

/**
 * The stretch of the world a place's map frames (`PlaceMap`): around the
 * stops either side of it on a route, or around the place and its region's
 * name on a world with none.
 */

/** Past the stop after this one, as a slice's end. */
const NEXT_END = 2

/** Whether a point lies inside the stretch framed. */
export function isIn(at: Point, crop: Rect): boolean {
  return (
    at.x >= crop.x
    && at.x <= crop.x + crop.width
    && at.y >= crop.y
    && at.y <= crop.y + crop.height
  )
}

/** What the stretch is framed on: the regions drawn, and the world. */
export interface StretchOfOptions {
  regions: MapRegionView[]
  world: MapWorld
}

export interface StretchOfResult {
  crop: Rect
  /**
   * Where the fog tail starts: the last stop the ship sails to on a world
   * with a route; on a world without one, the place itself (no tail).
   */
  from: Point
  tail: Point[]
}

/**
 * The stretch to frame, and the fog tail: from the reader's last stop, as on
 * the places page. The frame holds this stop and the ones either side; the
 * one before the first stop is the route's origin, and the one after the
 * reader's is the first dot of the tail. Without a route there is neither
 * (`routelessStretch`).
 */
export function stretchOf(
  { fogged, here, route }: PlaceChartView,
  { regions, world }: StretchOfOptions,
): StretchOfResult {
  const { route: way } = world
  if (way === undefined) {
    return routelessStretch(route[here], { regions, world })
  }
  // From the last stop the ship sails to, as on the places page: not
  // Luffy's own way, not a place only shown.
  const from = route.findLast(({ at }) => isOnRoute(at))?.at ?? way.origin
  const tail = spacedAlong(way.tailLine(from), fogged)
  const near = [
    ...(here === 0 ? [way.origin] : []),
    ...route.slice(Math.max(here - 1, 0), here + NEXT_END).map(({ at }) => at),
    ...(here === route.length - 1 ? tail.slice(0, 1) : []),
  ]

  return { crop: cropAround(near, world.box), from, tail }
}

/**
 * A routeless map's stretch (Game of Thrones, #1737): the place, and the
 * point its region is named at when the region is drawn with a name. The
 * sea has neither, so a place on it is framed alone. The places before and
 * after it in the story can lie anywhere on the map, so they are not
 * framed; the places nearby the reader has reached fall in the frame and
 * are named there.
 */
function routelessStretch(
  stop: RouteStopView | undefined,
  { regions, world }: StretchOfOptions,
): StretchOfResult {
  const at = stop?.at ?? world.fogEnd
  // A sent region's id is the region word its places are filed under.
  const region = regions.find(({ id }) => id === stop?.sea)
  const label = region?.name === undefined ? undefined : region.label
  const near = label === undefined ? [at] : [at, label.at]

  return { crop: cropAround(near, world.box), from: at, tail: [] }
}
