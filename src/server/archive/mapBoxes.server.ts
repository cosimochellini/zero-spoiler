import type { MapPoint, MapRect } from '~/lib/view/map'

/**
 * The boxes a routeless map's names stand in (`placeNames.server`, #2402),
 * whether two of them ever meet, and where a frame has room for one. In
 * pixels at a 16 px root, with nothing measured on the page.
 */

/** Half of something: a box's middle to its edge. */
export const HALF = 0.5
/** What stays between a name and the map's edge. */
const EDGE = 1
/** Past the widest map a page draws, even with a smaller root size. */
const WIDEST = 1280

/** The advance of a name's letters, the widest of each kind. */
const THIN = 3.6
const SLIM = 5.3
const PLAIN = 7.8
const CAPITAL = 9.4
const BROAD = 12.3
const ADVANCES = new Map(
  [
    advancesOf(" ',.Iijlì’", THIN),
    advancesOf('-Jfrt', SLIM),
    advancesOf('MWmw', BROAD),
  ].flat(),
)
/** A name's padding, both sides together, and the height of a line. */
const PAD = 4
const LINE = 15.6

/** The letters of one kind, each with its advance. */
function advancesOf(letters: string, advance: number): [string, number][] {
  return Array.from(letters, (letter) => [letter, advance])
}

/** A box's size. */
export interface Size {
  height: number
  width: number
}

/** How wide a line of a place's name is, at most. */
export function widthOf(line: string): number {
  let width = PAD
  for (const letter of line) {
    width +=
      ADVANCES.get(letter)
      ?? (letter === letter.toLowerCase() ? PLAIN : CAPITAL)
  }

  return Math.ceil(width)
}

/** The size of a place's name set on these lines, at most. */
export function sizeOf(lines: string[]): Size {
  return {
    height: Math.ceil(lines.length * LINE + PAD * HALF),
    width: Math.max(...lines.map((line) => widthOf(line))),
  }
}

/** A stretch of the map drawn at the least width its names must hold at. */
export interface Frame extends Size {
  crop: MapRect
  /** Pixels in a unit of the world at that width. */
  scale: number
}

/** A stretch drawn `width` pixels wide or more. */
export function frameAt(crop: MapRect, width: number): Frame {
  const scale = width / crop.width

  return { crop, height: crop.height * scale, scale, width }
}

/**
 * A box on a frame: a point of the map, in pixels from the frame's corner at
 * its least width, how far the box's middle stands off it, and its size. As
 * the map grows the point moves away from the corner; the rest stays.
 */
export interface Mark extends Size {
  at: MapPoint
  x: number
  y: number
}

/** A box centred on a point of the world. */
export function markAt(
  { x, y }: MapPoint,
  size: Size,
  { crop, scale }: Frame,
): Mark {
  return {
    at: { x: (x - crop.x) * scale, y: (y - crop.y) * scale },
    height: size.height,
    width: size.width,
    x: 0,
    y: 0,
  }
}

/**
 * How many times its least width a map is, from and to, while two boxes on
 * one axis are nearer than `reach`: `|apart · times + off| < reach`.
 */
function startOf(apart: number, off: number, reach: number): number {
  if (apart === 0) {
    return Math.abs(off) < reach ? -Infinity : Infinity
  }

  return (-Math.sign(apart) * reach - off) / apart
}

function endOf(apart: number, off: number, reach: number): number {
  return apart === 0 ? Infinity : (Math.sign(apart) * reach - off) / apart
}

/** What a comparison of two boxes keeps between them. */
interface ClashOptions {
  frame: Frame
  gap: number
}

/**
 * Whether two boxes come within `gap` of each other at any width the map is
 * drawn at from the frame's up: a box beside its dot can meet another as the
 * map grows, not only as it shrinks.
 */
export function clash(a: Mark, b: Mark, { frame, gap }: ClashOptions): boolean {
  const across = a.at.x - b.at.x
  const acrossOff = a.x - b.x
  const acrossReach = (a.width + b.width) * HALF + gap
  const from = Math.max(1, startOf(across, acrossOff, acrossReach))
  const to = Math.min(
    WIDEST / frame.width,
    endOf(across, acrossOff, acrossReach),
  )
  if (from >= to) {
    return false
  }
  const down = a.at.y - b.at.y
  const downOff = a.y - b.y
  const downReach = (a.height + b.height) * HALF + gap

  return (
    Math.max(from, startOf(down, downOff, downReach))
    < Math.min(to, endOf(down, downOff, downReach))
  )
}

/** Whether a box stands clear of these others. */
export function clearOf(
  mark: Mark,
  others: Mark[],
  options: ClashOptions,
): boolean {
  return others.every((other) => !clash(mark, other, options))
}

/** Whether a box stands whole in the frame; wider, it has only more room. */
export function holds({ height, width }: Frame, mark: Mark): boolean {
  const x = mark.at.x + mark.x
  const y = mark.at.y + mark.y
  const across = mark.width * HALF + EDGE
  const down = mark.height * HALF + EDGE

  return x >= across && x <= width - across && y >= down && y <= height - down
}

/** A search of a frame for a spot fixed to the map, for a box of one size. */
export interface SpotSearch {
  /** The dots it would rather not cover. */
  dots: Mark[]
  /** How far a spot is from where the box belongs, in pixels. */
  farOf: (spot: MapPoint) => number
  /** What else a spot must keep to. */
  fits: (spot: MapPoint) => boolean
  /** What a spot must cost less than. */
  least: number
  /** What one more dot covered is worth in distance. */
  price: number
  size: Size
  /** How far apart the spots tried are, in pixels. */
  step: number
}

export interface Spot extends MapPoint {
  cost: number
}

/** The least costly spot of a frame for a box; `undefined` for none. */
export function spotFor(frame: Frame, search: SpotSearch): Spot | undefined {
  const { farOf, fits, least, price, step } = search
  const grid = gridOf(frame, search)
  const { columns, left, top } = grid
  const covered = coveredOn(grid, search)
  let best: Spot | undefined
  for (const [index, count] of covered.entries()) {
    // What it covers alone may cost more than the best spot so far.
    const most = (best?.cost ?? least) - count * price
    if (most <= 0) {
      continue
    }
    const spot = {
      x: left + (index % columns) * step,
      y: top + Math.floor(index / columns) * step,
    }
    const far = farOf(spot)
    if (far < most && fits(spot)) {
      best = { ...spot, cost: far + count * price }
    }
  }

  return best
}

/** The spots of a search: where the first stands, and how many there are. */
interface Grid {
  columns: number
  left: number
  rows: number
  top: number
}

/** The spots of a frame a box stands at whole. */
function gridOf(frame: Frame, { size, step }: SpotSearch): Grid {
  const left = size.width * HALF + EDGE
  const top = size.height * HALF + EDGE

  return {
    columns: Math.floor((frame.width - left - left) / step) + 1,
    left,
    rows: Math.floor((frame.height - top - top) / step) + 1,
    top,
  }
}

/**
 * How many dots a box covers at each spot, row by row. Each dot marks the
 * few spots round it, so no spot is compared with every dot. Dots and spots
 * are both fixed to the map and only part as it grows, so the least width
 * settles it.
 */
function coveredOn(
  { columns, left, rows, top }: Grid,
  { dots, size, step }: SpotSearch,
): Uint8Array {
  const covered = new Uint8Array(Math.max(columns, 0) * Math.max(rows, 0))
  for (const { at, height, width } of dots) {
    const across = (size.width + width) * HALF
    const down = (size.height + height) * HALF
    const fromColumn = Math.max(0, Math.ceil((at.x - across - left) / step))
    const toColumn = Math.min(
      columns - 1,
      Math.floor((at.x + across - left) / step),
    )
    const toRow = Math.min(rows - 1, Math.floor((at.y + down - top) / step))
    let row = Math.max(0, Math.ceil((at.y - down - top) / step))
    for (; row <= toRow; row += 1) {
      for (let column = fromColumn; column <= toColumn; column += 1) {
        const index = row * columns + column
        covered[index] = (covered[index] ?? 0) + 1
      }
    }
  }

  return covered
}
