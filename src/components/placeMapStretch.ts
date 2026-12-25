import type { Point, Rect } from '~/components/chartGeometry'
import { spacedAlong } from '~/components/chartRoute'
import type { MapWorld } from '~/components/mapWorld'
import { isOnRoute } from '~/components/seaChartNames'
import { cropAround, type MapRegionView, placeFrame } from '~/lib/view/map'
import type { PlaceChartView } from '~/lib/view/places'

/**
 * The stretch of the world a place's map frames (`PlaceMap`): around the
 * stops either side of it on a route, or around the place and its region's
 * name on a world with none.
 */

/** Past the stop after this one, as a slice's end. */
const NEXT_END = 2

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
 * reader's is the first dot of the tail. Without a route there is neither:
 * the frame is the one the server read to send the map (`placeFrame`), since
 * the places before and after it in the story can lie anywhere on the map.
 */
export function stretchOf(
  { fogged, here, route }: PlaceChartView,
  { regions, world }: StretchOfOptions,
): StretchOfResult {
  const { route: way } = world
  if (way === undefined) {
    const { at, sea } = route[here] ?? { at: world.fogEnd, sea: null }

    return {
      crop: placeFrame({ at, sea }, regions, world.box),
      from: at,
      tail: [],
    }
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

const PERCENT = 100

/** A share of a length, as a CSS percentage. */
export function percent(value: number, of: number): string {
  return `${String((value / of) * PERCENT)}%`
}
