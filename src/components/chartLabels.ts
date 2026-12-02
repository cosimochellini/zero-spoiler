import {
  type Orientation,
  type Point,
  project,
  type Side,
} from '~/components/chartGeometry'

/**
 * Name measurements shared by reached-label placement and saga visibility.
 * Points and letter counts determine their boxes, without measuring the
 * page. Saga names get the least clear scale; reached stop names use these
 * boxes to find room at every scale in `chartLabelLayout` (owner, #728).
 */

/** One name to set beside its stop. */
export interface NameSpot {
  at: Point
  /** How many letters it has. */
  length: number
  /** The side of its point it stands on; `null` centred on it. */
  side: null | Side
  /** Set upright, its line running down the page. */
  upright?: boolean
}

/** Half of something: a box's middle to its edge. */
const HALF = 0.5

/** How wide a letter of a name is set, in pixels, on average. */
const LETTER = 6.6
/** A name's padding, both sides together, and its line. */
const PAD = 10
const LINE = 18
/** How far a name stands off its stop's middle. */
const GAP = 10
/** A stop's dot, as an obstacle: a little more than the dot itself. */
const DOT = 14

/** The scales tried, from the whole chart on a narrow phone to the closest zoom. */
const LEAST = 0.3
const MOST = 6
const STEP = 1.06
const SCALES: number[] = []
for (let scale = LEAST; scale <= MOST; scale *= STEP) {
  SCALES.push(scale)
}

export interface LabelBox {
  height: number
  width: number
  x: number
  y: number
}

/**
 * A name's box with its point at the chart's corner: how far its middle
 * stands off the point, and its size. Neither changes with the scale.
 */
function offsetOf(spot: NameSpot): LabelBox {
  const width = spot.length * LETTER + PAD
  const off: Record<Side, Point> = {
    above: { x: 0, y: -(GAP + LINE * HALF) },
    below: { x: 0, y: GAP + LINE * HALF },
    left: { x: -(GAP + width * HALF), y: 0 },
    right: { x: GAP + width * HALF, y: 0 },
  }

  const by = spot.side === null ? { x: 0, y: 0 } : off[spot.side]

  return {
    x: by.x,
    y: by.y,
    width: spot.upright === true ? LINE : width,
    height: spot.upright === true ? width : LINE,
  }
}

/** A name's box at a scale, centred: off its point on its side. */
export function labelBoxOf(
  spot: NameSpot,
  orientation: Orientation,
  scale: number,
): LabelBox {
  return labelBoxAt(spot, project(spot.at, orientation), scale)
}

/** As `labelBoxOf`, its point already drawn in the world's box. */
export function labelBoxAt(
  spot: NameSpot,
  drawn: Point,
  scale: number,
): LabelBox {
  const box = offsetOf(spot)

  return { ...box, x: drawn.x * scale + box.x, y: drawn.y * scale + box.y }
}

/**
 * Something a name must stay clear of, worked out once for every scale: its
 * point as drawn, and its box off that point.
 */
interface Obstacle {
  box: LabelBox
  drawn: Point
}

/** A stop's dot, as an obstacle, centred on its point. */
const DOT_BOX: LabelBox = { x: 0, y: 0, width: DOT, height: DOT }

/** Whether two obstacles' boxes overlap at a scale. */
function overlapAt(a: Obstacle, b: Obstacle, scale: number): boolean {
  return (
    Math.abs(a.drawn.x * scale + a.box.x - (b.drawn.x * scale + b.box.x))
      < (a.box.width + b.box.width) * HALF
    && Math.abs(a.drawn.y * scale + a.box.y - (b.drawn.y * scale + b.box.y))
      < (a.box.height + b.box.height) * HALF
  )
}

/**
 * The least scale each name shows from, in the order given, which is the
 * order of priority: a name gives way to every name before it and to every
 * dot. `Infinity` for a name that never fits.
 *
 * Every box is its drawn point times the scale plus a fixed offset, so the
 * points and offsets are worked out once and each scale is arithmetic only
 * (#779). Only the gaps between drawn points count, and a world's box moves
 * every drawn point by the same amount, so the default box serves any
 * world.
 */
export function scalesOf(
  spots: NameSpot[],
  dots: Point[],
  orientation: Orientation,
): number[] {
  const names = spots.map((spot) => ({
    box: offsetOf(spot),
    drawn: project(spot.at, orientation),
    spot,
  }))
  const marks = dots.map((dot) => ({
    at: dot,
    box: DOT_BOX,
    drawn: project(dot, orientation),
  }))
  const placed: PlacedName[] = []
  for (const name of names) {
    const { x, y } = name.spot.at
    const others = marks.filter((mark) => mark.at.x !== x || mark.at.y !== y)
    placed.push({ from: leastFor(name, { others, placed }), name })
  }

  return placed.map(({ from }) => from)
}

/** A name already placed, and the least scale it is shown from. */
interface PlacedName {
  from: number
  name: Obstacle
}

/** The other stops' dots, and the names placed before this one. */
interface LeastForOptions {
  others: Obstacle[]
  placed: PlacedName[]
}

/** How far a computed bound is widened, so rounding never hides a clash. */
const SLACK = 1e-9

/** The scales, as a range of their indices in `SCALES`, low to high. */
interface ScaleRange {
  high: number
  low: number
}

/**
 * The open range of scales one axis of two boxes overlaps on: `|d·s + c| <
 * reach`, widened a hair. All of them when the points line up on it and
 * the boxes overlap; `null` when none.
 */
function axisRange(d: number, c: number, reach: number): Interval | null {
  if (d === 0) {
    return Math.abs(c) < reach + SLACK ?
        { from: -Infinity, to: Infinity }
      : null
  }
  const a = (-reach - c) / d
  const b = (reach - c) / d
  const from = Math.min(a, b)
  const to = Math.max(a, b)
  const slack = SLACK * (1 + Math.abs(from) + Math.abs(to))

  return { from: from - slack, to: to + slack }
}

/** An interval of scales, open at both ends. */
interface Interval {
  from: number
  to: number
}

/** The first index whose scale is above `value`. */
function firstAbove(value: number): number {
  let low = 0
  let high = SCALES.length
  while (low < high) {
    const middle = (low + high) >> 1
    if ((SCALES[middle] ?? Infinity) > value) {
      high = middle
    } else {
      low = middle + 1
    }
  }

  return low
}

/**
 * The scales at which two boxes may overlap, as indices into `SCALES`: a
 * superset of the scales `overlapAt` holds at, which only the exact test
 * then decides. `null` when there are none.
 */
function rangeOf(a: Obstacle, b: Obstacle): null | ScaleRange {
  const x = axisRange(
    a.drawn.x - b.drawn.x,
    a.box.x - b.box.x,
    (a.box.width + b.box.width) * HALF,
  )
  const y =
    x === null ? null : (
      axisRange(
        a.drawn.y - b.drawn.y,
        a.box.y - b.box.y,
        (a.box.height + b.box.height) * HALF,
      )
    )
  if (x === null || y === null) {
    return null
  }
  const low = firstAbove(Math.max(x.from, y.from))
  // The last index below the upper bound.
  const high = firstAbove(Math.min(x.to, y.to)) - 1

  return low > high ? null : { high, low }
}

/** The index to beat, and the least scale an obstacle is shown from. */
interface ClashOptions {
  floor: number
  least: number
}

/**
 * The highest index of `SCALES`, above `floor`, at which a name clashes
 * with one obstacle shown from `least`: `floor` when it clashes at none
 * above it. Only the scales its range can hold are tried, each with the
 * exact test, so the answer is the one a scan of every scale gives.
 */
function lastClash(
  name: Obstacle,
  obstacle: Obstacle,
  { floor, least }: ClashOptions,
): number {
  const range = rangeOf(name, obstacle)
  if (range === null) {
    return floor
  }
  for (
    let index = range.high;
    index > Math.max(range.low - 1, floor);
    index--
  ) {
    const scale = SCALES[index] ?? Infinity
    if (least <= scale && overlapAt(name, obstacle, scale)) {
      return index
    }
  }

  return floor
}

/**
 * The least scale one name stands clear from: the step past its last clash
 * with another stop's dot or a name before it, shown there. Each obstacle's
 * clashes are an interval of scales, so only the scales in it are tried
 * (#1736): the same answer as trying every scale with every obstacle, at a
 * fraction of the work.
 */
function leastFor(name: Obstacle, { others, placed }: LeastForOptions): number {
  let last = -1
  for (const dot of others) {
    last = lastClash(name, dot, { floor: last, least: -Infinity })
  }
  for (const other of placed) {
    last = lastClash(name, other.name, { floor: last, least: other.from })
  }
  if (last === -1) {
    return LEAST
  }
  const from = (SCALES[last] ?? Infinity) * STEP

  return from > MOST ? Infinity : from
}
