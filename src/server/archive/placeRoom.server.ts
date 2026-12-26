import type { MapPoint } from '~/lib/view/map'
import type { RouteStopView } from '~/lib/view/places'

import { type Frame, HALF, type Mark, type Size } from './mapBoxes.server'

/**
 * What the names of a routeless map's stretch are placed against, and the
 * spots beside a dot (`placeNames.server`, `placeOwnName.server`, #2402).
 */

/**
 * The narrowest map that writes more than its own place's name, 17.75rem,
 * and the one with room for more of them, 27.5rem. `PLACE_MAP`
 * (tokens.stylex.ts) is the same two widths, in rem: change both.
 */
export const NARROW = 284
export const WIDE = 440

/** A place's dot, and the page's own with its ring. */
export const DOT = 12
export const OWN_DOT = 22
/** What stays between two names, and between a name and a dot. */
export const NAME_GAP = 2
export const DOT_GAP = 1
/** How far past its dot's middle a name set above or below reaches back. */
const OVERHANG = 10

/** Tenths of the map's units are finer than a pixel on any screen. */
const TENTHS = 10

/** A point as it is sent. */
export function sentPoint({ x, y }: MapPoint): MapPoint {
  return {
    x: Math.round(x * TENTHS) / TENTHS,
    y: Math.round(y * TENTHS) / TENTHS,
  }
}

/** What the names of one stretch are placed against, at one least width. */
export interface Room {
  /** Every place's dot but the page's own, by its place. */
  dots: Map<RouteStopView, Mark>
  frame: Frame
  own: Mark
  /** The names written so far. */
  taken: Mark[]
}

/** The spots right beside a dot, best first. */
export function besideOf(at: MapPoint, size: Size, off: number): Mark[] {
  const { height, width } = size
  const across = off + width * HALF
  const down = off + height * HALF
  const back = width * HALF - OVERHANG
  const half = back * HALF

  return [
    [across, 0],
    [-across, 0],
    [0, -down],
    [0, down],
    [back, -down],
    [back, down],
    [-back, -down],
    [-back, down],
    [half, -down],
    [half, down],
    [-half, -down],
    [-half, down],
  ].map(([x = 0, y = 0]) => ({ at, height, width, x, y }))
}

/**
 * Those of some boxes that a name of this size beside its dot could meet:
 * the map only grows, so one out of reach at its least width stays so.
 */
export function nearOf(
  at: MapPoint,
  size: Size,
  marks: Iterable<Mark>,
): Mark[] {
  const near: Mark[] = []
  const slack = OWN_DOT + OWN_DOT
  for (const mark of marks) {
    const { height, width, x, y } = mark
    if (
      Math.abs(mark.at.x - at.x) < size.width + width + Math.abs(x) + slack
      && Math.abs(mark.at.y - at.y) < size.height + height + Math.abs(y) + slack
    ) {
      near.push(mark)
    }
  }

  return near
}

/** A dot with its gap round it. */
export function widened(dot: Mark): Mark {
  const gaps = DOT_GAP + DOT_GAP

  return { ...dot, height: dot.height + gaps, width: dot.width + gaps }
}
