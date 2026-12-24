import type { MapPoint, MapRect } from '~/lib/view/map'

/**
 * The boxes a routeless map's names stand in (`placeMapNames`, #2402), and
 * whether two of them ever meet. In pixels at a 16 px root, without
 * measuring the page.
 */

/** Past the widest map a page draws, even with a smaller root size. */
const WIDEST = 1280
/** Half of something: a box's middle to its edge. */
export const HALF = 0.5
/** What stays between a name and the map's edge. */
const EDGE = 1

/** The advance of a name's letters, the widest of each kind. */
const LETTERS = { thin: 3.6, slim: 5.3, plain: 7.8, capital: 9.4, wide: 12.3 }

/** What kind of letter this is. */
function kindOf(letter: string): keyof typeof LETTERS {
  if (/[ ',.Iijlì’]/u.test(letter)) {
    return 'thin'
  }
  if (/[-Jfrt]/u.test(letter)) {
    return 'slim'
  }
  if (/[mw]/iu.test(letter)) {
    return 'wide'
  }

  return /\p{Lu}/u.test(letter) ? 'capital' : 'plain'
}

/** A name's padding, both sides together, and the height of a line. */
const PAD = 4
const LINE = 15.6

/** A box's size. */
export interface Size {
  height: number
  width: number
}

/** The size of a place's name set on these lines, at most. */
export function sizeOf(lines: string[]): Size {
  const widths = lines.map((line) => {
    let width = PAD
    for (const letter of line) {
      width += LETTERS[kindOf(letter)]
    }
    return width
  })

  return {
    height: Math.ceil(lines.length * LINE + PAD * HALF),
    width: Math.ceil(Math.max(...widths)),
  }
}

/** A region's name: a mono letter's advance, its padding and its height. */
const REGION_LETTER = 7.2
const REGION_PAD = 9
const REGION_HEIGHT = 15

/** The size of a region's name. */
export function regionSizeOf(name: string): Size {
  return {
    height: REGION_HEIGHT,
    width: Math.ceil(name.length * REGION_LETTER + REGION_PAD),
  }
}

/**
 * A box on the map: a point of the world, how far its middle stands off it,
 * and its size. The point moves as the map scales; the rest does not.
 */
export interface Mark extends Size {
  at: MapPoint
  x: number
  y: number
}

/** A stretch of the map, and the least width it must hold its names at. */
export interface Frame {
  crop: MapRect
  least: number
  /** Pixels in a unit of the world at that width. */
  scale: number
}

/** A stretch drawn `least` pixels wide or more. */
export function frameAt(crop: MapRect, least: number): Frame {
  return { crop, least, scale: least / crop.width }
}

/** Two boxes on one axis: how far apart, and how near they may come. */
interface Axis {
  apart: number
  off: number
  reach: number
}

/** The scales, open at both ends, at which `|apart · s + off| < reach`. */
function rangeOf({ apart, off, reach }: Axis): [number, number] {
  if (apart === 0) {
    return Math.abs(off) < reach ? [-Infinity, Infinity] : [Infinity, -Infinity]
  }
  const one = (-reach - off) / apart
  const other = (reach - off) / apart

  return one < other ? [one, other] : [other, one]
}

/** The frame two boxes are in, and the gap they keep. */
export interface ClashOptions extends Frame {
  gap: number
}

/**
 * Whether two boxes come within `gap` of each other at any width the map is
 * drawn at from the frame's least up: a box beside its dot can meet another
 * as the map grows, not only as it shrinks.
 */
export function clash(
  a: Mark,
  b: Mark,
  { crop, gap, scale }: ClashOptions,
): boolean {
  const [fromX, toX] = rangeOf({
    apart: a.at.x - b.at.x,
    off: a.x - b.x,
    reach: (a.width + b.width) * HALF + gap,
  })
  const [fromY, toY] = rangeOf({
    apart: a.at.y - b.at.y,
    off: a.y - b.y,
    reach: (a.height + b.height) * HALF + gap,
  })
  const most = WIDEST / crop.width

  return Math.max(scale, fromX, fromY) < Math.min(most, toX, toY)
}

/** Whether a box stands whole in the frame; wider, it has only more room. */
export function holds({ crop, least, scale }: Frame, mark: Mark): boolean {
  const x = (mark.at.x - crop.x) * scale + mark.x
  const y = (mark.at.y - crop.y) * scale + mark.y
  const across = mark.width * HALF + EDGE
  const down = mark.height * HALF + EDGE

  return (
    x >= across
    && x <= least - across
    && y >= down
    && y <= crop.height * scale - down
  )
}

/** The spots of the frame, `step` pixels apart, a box can stand at whole. */
export function spotsIn(
  { crop, least, scale }: Frame,
  size: Size,
  step: number,
): Mark[] {
  const spots: Mark[] = []
  const across = size.width * HALF + EDGE
  const down = size.height * HALF + EDGE
  for (let y = down; y <= crop.height * scale - down; y += step) {
    for (let x = across; x <= least - across; x += step) {
      const at = { x: crop.x + x / scale, y: crop.y + y / scale }
      spots.push({ ...size, at, x: 0, y: 0 })
    }
  }

  return spots
}

/** How far a point is from a box fixed to the world, in the frame's pixels. */
export function gapTo({ x, y }: MapPoint, mark: Mark, scale: number): number {
  return Math.hypot(
    Math.max(0, Math.abs(mark.at.x - x) * scale - mark.width * HALF),
    Math.max(0, Math.abs(mark.at.y - y) * scale - mark.height * HALF),
  )
}
