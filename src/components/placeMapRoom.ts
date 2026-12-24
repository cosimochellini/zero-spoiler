import {
  clash,
  type ClashOptions,
  type Frame,
  HALF,
  type Mark,
  sizeOf,
} from '~/components/placeMapBoxes'
import type { MapPoint } from '~/lib/view/map'

/**
 * What a routeless map's names are placed against, and the tests they share
 * (`placeMapFit`, `placeMapOwnName`, #2402).
 */

/** A place's dot, and the page's own with its ring. */
export const DOT = 12
export const OWN_DOT = 22
/** What stays between two names, and between a name and a dot. */
export const NAME_GAP = 2
export const DOT_GAP = 1
/** How far past its dot's middle a name set above or below reaches back. */
const OVERHANG = 10

/** What the names of one stretch are placed against. */
export interface Room {
  /** Every dot in or near the stretch but the page's own. */
  dots: Mark[]
  frame: Frame
  own: Mark
  /** The names written so far. */
  taken: Mark[]
}

/** A dot as a box. */
export function dotAt(at: MapPoint, size: number): Mark {
  return { at, height: size, width: size, x: 0, y: 0 }
}

/** The spots right beside a dot, best first. */
export function besideOf(at: MapPoint, lines: string[], off: number): Mark[] {
  const size = sizeOf(lines)
  const across = off + size.width * HALF
  const down = off + size.height * HALF
  const back = size.width * HALF - OVERHANG

  return [
    [across, 0],
    [-across, 0],
    [0, -down],
    [0, down],
    [back, -down],
    [back, down],
    [-back, -down],
    [-back, down],
    [back * HALF, -down],
    [back * HALF, down],
    [-back * HALF, -down],
    [-back * HALF, down],
  ].map(([x = 0, y = 0]) => ({ ...size, at, x, y }))
}

/** Whether a box stands clear of these others, `gap` pixels off each. */
export function clearOf(
  mark: Mark,
  others: Mark[],
  options: ClashOptions,
): boolean {
  return others.every((other) => !clash(mark, other, options))
}

/** How many of these dots a box covers. */
export function coveredBy(mark: Mark, dots: Mark[], frame: Frame): number {
  const near = { ...frame, gap: DOT_GAP }

  return dots.filter((dot) => clash(mark, dot, near)).length
}
