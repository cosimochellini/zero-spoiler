/**
 * The geometry of a world map, apart from any page and any series: the box
 * a map is drawn in, how a point turns when the map stands upright on a
 * phone, and where things stand over it. The places page draws the whole
 * map from it; a place's own page draws a stretch of it the same way. What
 * is drawn in the box, its regions, landmarks and route, is the series' own
 * (`MapWorld`, `~/components/mapWorld`); every function that reads the box
 * takes the world's, and the default box when it is left out.
 */

/** A point in the chart's box. */
export interface Point {
  x: number
  y: number
}

/** A rectangle in the chart's box. */
export interface Rect extends Point {
  height: number
  width: number
}

/** A map's box across: its width and height, in its own units. */
export interface Box {
  height: number
  width: number
}

/**
 * Across on a wide screen; down on a phone, the map turned a quarter so its
 * right edge is the top.
 */
export type Orientation = 'across' | 'down'

/** The default box: twice as wide as it is tall. */
export const CHART_WIDTH = 1600
export const CHART_HEIGHT = 800
export const DEFAULT_BOX: Box = { width: CHART_WIDTH, height: CHART_HEIGHT }

/**
 * How much longer the chart is upright than across. A phone scrolls, so the
 * route gets the room its stops need for a thumb.
 */
const STRETCH = 1.5

/** The chart's box in this orientation: its width and height. */
export function boxOf(orientation: Orientation, box: Box = DEFAULT_BOX): Point {
  return orientation === 'across' ?
      { x: box.width, y: box.height }
    : { x: box.height, y: box.width * STRETCH }
}

/**
 * A point of the chart as it is drawn in this orientation. Upright, the
 * right edge is the top.
 */
export function project(
  point: Point,
  orientation: Orientation,
  box: Box = DEFAULT_BOX,
): Point {
  return orientation === 'across' ?
      { x: point.x, y: point.y }
    : { x: point.y, y: (box.width - point.x) * STRETCH }
}

/** A rectangle of the chart as it is drawn in this orientation. */
export function projectRect(
  rect: Rect,
  orientation: Orientation,
  box: Box = DEFAULT_BOX,
): Rect {
  return orientation === 'across' ? rect : (
      {
        x: rect.y,
        y: (box.width - rect.x - rect.width) * STRETCH,
        width: rect.height,
        height: rect.width * STRETCH,
      }
    )
}

/**
 * Where a region's name is written, across. The name itself comes from the
 * server with the regions the reader has opened (`seas` on the places page).
 */
export interface RegionLabel {
  at: Point
  /** A band, named along its length when it stands upright. */
  upright?: true
}

/** Which side of a point something is set on. */
export type Side = 'above' | 'below' | 'left' | 'right'

/** Half the box: a label goes towards the half with more room. */
const MIDDLE = 0.5

/**
 * Which side of a point a label goes on, as drawn, so it stays on the chart
 * and off the route. Across, the route runs sideways, so a label goes below
 * a point in the upper half and above one in the lower. Upright, it runs
 * down the page, so a label goes beside the point, towards the wider side.
 */
export function sideOf(
  point: Point,
  orientation: Orientation,
  world: Box = DEFAULT_BOX,
): Side {
  const drawn = project(point, orientation, world)
  const box = boxOf(orientation, world)

  if (orientation === 'down') {
    return drawn.x < box.x * MIDDLE ? 'right' : 'left'
  }

  return drawn.y < box.y * MIDDLE ? 'below' : 'above'
}

/** The other side. */
export function across(side: Side): Side {
  const opposite: Record<Side, Side> = {
    above: 'below',
    below: 'above',
    left: 'right',
    right: 'left',
  }

  return opposite[side]
}

const PERCENT = 100
/** Two decimals of a percent: a hundredth of a pixel on the widest chart. */
const DECIMALS = 2

/** A share of the box, as a CSS percentage. */
function percent(value: number, of: number): string {
  return `${((value / of) * PERCENT).toFixed(DECIMALS)}%`
}

/** Where something stands over a frame, as CSS `left` and `top`. */
export interface Placement {
  left: string
  top: string
}

/**
 * Where a point is drawn in the window (`view`, as drawn), as CSS `left` and
 * `top` over the frame: what stands outside the world, a peek, is placed so.
 */
export function placeIn(
  point: Point,
  orientation: Orientation,
  view: Rect,
): Placement {
  return placeAt(project(point, orientation), view)
}

/** As `placeIn`, the point already drawn in the world's box. */
export function placeAt(drawn: Point, view: Rect): Placement {
  return {
    left: percent(drawn.x - view.x, view.width),
    top: percent(drawn.y - view.y, view.height),
  }
}

/** Where a point is drawn, as CSS `left` and `top` over the drawing. */
export function placeOf(
  point: Point,
  orientation: Orientation,
  world: Box = DEFAULT_BOX,
): Placement {
  const drawn = project(point, orientation, world)
  const box = boxOf(orientation, world)

  return { left: percent(drawn.x, box.x), top: percent(drawn.y, box.y) }
}

/** How far words stand off their point. */
const GAP = '1rem'

/** The whole chart in this orientation, as drawn: the window unzoomed. */
export function wholeOf(
  orientation: Orientation,
  world: Box = DEFAULT_BOX,
): Rect {
  const box = boxOf(orientation, world)

  return { x: 0, y: 0, width: box.x, height: box.y }
}

/**
 * The CSS `transform` for words set beside a point: on the given side, or
 * centred on it with none. Above, below or centred, they are pulled left in
 * proportion to how far right the point is on the chart, so words at the
 * edge never run off it. In the default box; `pullIn` takes a world's.
 */
export function pullOf(
  point: Point,
  orientation: Orientation,
  side: null | Side,
): string {
  return pullIn(point, side, { orientation, view: wholeOf(orientation) })
}

/** The orientation drawn, and the window the pull is in proportion to. */
export interface PullInOptions {
  /** The world's box; the default box when left out. */
  box?: Box
  orientation: Orientation
  view: Rect
}

/** As `pullOf`, in proportion to where the point is in a zoomed window. */
export function pullIn(
  point: Point,
  side: null | Side,
  { box = DEFAULT_BOX, orientation, view }: PullInOptions,
): string {
  const drawn = project(point, orientation, box)
  const share = Math.min(Math.max(drawn.x - view.x, 0), view.width)
  const pull = `-${percent(share, view.width)}`
  const at: Record<'none' | Side, string> = {
    above: `${pull}, calc(-100% - ${GAP})`,
    below: `${pull}, ${GAP}`,
    left: `calc(-100% - ${GAP}), -50%`,
    right: `${GAP}, -50%`,
    none: `${pull}, -50%`,
  }

  return `translate(${at[side ?? 'none']})`
}

/** The stop an arrow key moves to from this one, or `null` for another key. */
export function nextOf(
  key: string,
  from: number,
  count: number,
): null | number {
  switch (key) {
    case 'ArrowDown':
    case 'ArrowRight': {
      return Math.min(from + 1, count - 1)
    }
    case 'ArrowLeft':
    case 'ArrowUp': {
      return Math.max(from - 1, 0)
    }
    case 'End': {
      return count - 1
    }
    case 'Home': {
      return 0
    }
    default: {
      return null
    }
  }
}

/** The least of the chart a stretch shows, across: room for a stop each side. */
const CROP: Point = { x: 360, y: 240 }
/** The sea left around the points a stretch frames, both sides together. */
const CROP_MARGINS = 120

/**
 * The part of the chart that frames these points, across: their bounds with
 * a margin of sea, at least `CROP` and in its proportions, and kept inside
 * the chart. A place's own page draws this stretch of the route.
 */
export function cropAround(points: Point[], box: Box = DEFAULT_BOX): Rect {
  const xs = points.map(({ x }) => x)
  const ys = points.map(({ y }) => y)
  const left = Math.min(...xs)
  const top = Math.min(...ys)
  const right = Math.max(...xs)
  const bottom = Math.max(...ys)
  const ratio = CROP.x / CROP.y
  const tall = Math.max(bottom - top + CROP_MARGINS, CROP.y)
  const width = Math.min(
    Math.max(right - left + CROP_MARGINS, CROP.x, tall * ratio),
    box.width,
  )
  const height = Math.min(width / ratio, box.height)
  const inside = (centre: number, size: number, room: number): number =>
    Math.min(Math.max(centre - size * MIDDLE, 0), room - size)

  return {
    x: inside((left + right) * MIDDLE, width, box.width),
    y: inside((top + bottom) * MIDDLE, height, box.height),
    width,
    height,
  }
}
