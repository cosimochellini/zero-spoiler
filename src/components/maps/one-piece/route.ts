import type { Point } from '~/components/chartGeometry'
import {
  type Leg,
  type Line,
  type RouteStop,
  same,
  spacedAlong,
} from '~/components/chartRoute'
import type { ChartPoint } from '~/lib/view/chart'

import {
  BAND_TOP,
  BELT_TOP,
  FOG_END,
  ORIGIN,
  RED_LINE_X,
  REVERSE_MOUNTAIN,
} from './regions'

/**
 * The route on One Piece's sea chart (owner, #728): its legs through the
 * stops, over Reverse Mountain into the Grand Line and off it on Luffy's
 * own way; and the fog tail past the last stop. The engine draws them
 * (`~/components/chartRoute`).
 */

/**
 * The legs of the route through these stops, in the order given. The main
 * line runs from the origin through every stop the ship sails to, over
 * Reverse Mountain on the way into the Grand Line. Luffy's own way branches
 * off the last of them and returns there once the main route resumes;
 * a place the story only shows has no leg at all.
 */
export function legsOf(stops: RouteStop[]): Leg[] {
  let main: Point = ORIGIN
  let previous: ChartPoint | null = null

  return stops.flatMap((stop): Leg[] => {
    if (stop.at.seen === true) {
      return []
    }
    if (stop.at.line === 'luffy') {
      const from = previous?.line === 'luffy' ? previous : main
      previous = stop.at
      return [{ from, to: stop.at, line: 'luffy' }]
    }

    const returning: Leg[] =
      previous?.line === 'luffy' ?
        [{ from: previous, to: main, line: 'luffy' }]
      : []
    const from = main
    main = stop.at
    previous = stop.at
    return [
      ...returning,
      {
        from,
        to: stop.at,
        line: lineOf(stop.ship),
        ...(climbs(from, stop.at) && { via: [REVERSE_MOUNTAIN] }),
      },
    ]
  })
}

/** Whether a leg leaves the Blue above for the Grand Line: Reverse Mountain. */
function climbs(from: Point, to: Point): boolean {
  return from.y < BELT_TOP && to.y >= BAND_TOP && to.x > RED_LINE_X
}

function lineOf(ship: null | number): Line {
  if (ship === null) {
    return 'boat'
  }

  return ship === 0 ? 'first' : 'second'
}

/**
 * The line the fog tail follows from a stop: over Reverse Mountain if the
 * stop is still in East Blue, then along the middle of the Grand Line to the
 * fog's end. The same line for everyone from the same stop.
 */
export function tailLine(from: Point): Point[] {
  if (from.y < BELT_TOP) {
    return [from, REVERSE_MOUNTAIN, FOG_END]
  }
  const middle = { x: from.x, y: FOG_END.y }

  return same(middle, from) ? [from, FOG_END] : [from, middle, FOG_END]
}

/**
 * The stops under fog, spaced evenly along the tail's line to the fog's
 * end: where they really lie never reaches the page.
 */
export function tailOf(from: Point, count: number): Point[] {
  return spacedAlong(tailLine(from), count)
}
