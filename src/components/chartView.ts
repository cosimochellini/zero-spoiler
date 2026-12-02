import {
  type Box,
  DEFAULT_BOX,
  type Point,
  type Rect,
} from '~/components/chartGeometry'

/**
 * The window onto the chart across, and how it zooms and pans (owner,
 * #728): the part of the chart's box it shows, in the chart's own units,
 * always in the chart's proportions and always inside it. Upright, on a
 * phone, the window is the whole chart and never moves. A world's map moves
 * its window in its own box (`viewsOf`).
 */

/** The most the chart zooms in: a fifth of its width fills the window. */
export const MAX_ZOOM = 5

/** Half of something: the middle of a length. */
const HALF = 0.5

/** Sea left round the saga the chart opens on: either side, above and below. */
const MARGIN = 90
const MARGIN_Y = 12
/** The least the chart opens on: the reader's saga, never one island. */
const OPENING_WIDTH = 720

/** A box's width over its height. */
const ratioOf = (box: Box): number => box.width / box.height

/** The narrowest window of a box: the closest zoom. */
const leastWidthOf = (box: Box): number => box.width / MAX_ZOOM

/** A window kept in the box's proportions, its zoom limits and its bounds. */
function clampIn(box: Box, view: Rect): Rect {
  const width = Math.min(Math.max(view.width, leastWidthOf(box)), box.width)
  const height = width / ratioOf(box)

  return {
    x: Math.min(Math.max(view.x, 0), box.width - width),
    y: Math.min(Math.max(view.y, 0), box.height - height),
    width,
    height,
  }
}

/** The window's middle. */
function middleOf(view: Rect): Point {
  return { x: view.x + view.width * HALF, y: view.y + view.height * HALF }
}

/** How far a zoom goes (above 1 is in), and the point it zooms about. */
interface ZoomBy {
  anchor: Point
  factor: number
}

/** The window zoomed about its anchor, which stays where it is in it. */
function zoomIn(box: Box, view: Rect, { anchor, factor }: ZoomBy): Rect {
  const width = Math.min(
    Math.max(view.width / factor, leastWidthOf(box)),
    box.width,
  )
  const scale = width / view.width

  return clampIn(box, {
    x: anchor.x - (anchor.x - view.x) * scale,
    y: anchor.y - (anchor.y - view.y) * scale,
    width,
    height: width / ratioOf(box),
  })
}

/**
 * How far inside the window's edge a point must be to count as shown: a
 * stop's target and a ship's ring stand round it.
 */
const SHOWN_INSET = 0.08

/** The window moved so `point` is well in it, or as it was if it already is. */
function showingIn(box: Box, view: Rect, point: Point): Rect {
  const insetX = view.width * SHOWN_INSET
  const insetY = view.height * SHOWN_INSET
  const inside =
    point.x > view.x + insetX
    && point.x < view.x + view.width - insetX
    && point.y > view.y + insetY
    && point.y < view.y + view.height - insetY

  return inside ? view : (
      clampIn(box, {
        ...view,
        x: point.x - view.width * HALF,
        y: point.y - view.height * HALF,
      })
    )
}

/** The whole of a box, the window unzoomed. */
function wholeView(box: Box): Rect {
  return { x: 0, y: 0, width: box.width, height: box.height }
}

/**
 * The window the chart opens on: everything in `points`, with `focus` at
 * its middle where the box's edges allow. The whole box with no focus.
 */
function openingIn(box: Box, points: Point[], focus: null | Point): Rect {
  if (focus === null) {
    return wholeView(box)
  }

  const ratio = ratioOf(box)
  const reach = { x: 0, y: 0 }
  for (const point of points) {
    reach.x = Math.max(reach.x, Math.abs(point.x - focus.x))
    reach.y = Math.max(reach.y, Math.abs(point.y - focus.y))
  }
  const width = Math.max(
    (reach.x + MARGIN) / HALF,
    ((reach.y + MARGIN_Y) / HALF) * ratio,
    OPENING_WIDTH,
  )

  return clampIn(box, {
    x: focus.x - width * HALF,
    y: focus.y - (width / ratio) * HALF,
    width,
    height: width / ratio,
  })
}

/** How a window moves in one world's box. */
export interface ChartViews {
  /** A window kept in the box's proportions, its zoom limits and its bounds. */
  clampView: (view: Rect) => Rect
  /** The window the chart opens on (`openingIn`). */
  openingView: (points: Point[], focus: null | Point) => Rect
  /** The window moved by this much of the chart, kept inside it. */
  panView: (view: Rect, by: Point) => Rect
  /** The window moved so `point` is well in it (`showingIn`). */
  showing: (view: Rect, point: Point) => Rect
  /** The whole box, the window unzoomed. */
  whole: Rect
  /** How far in a window is: 1 for the whole chart. */
  zoomOf: (view: Rect) => number
  /**
   * The window zoomed by `factor` (above 1 is in) about `anchor`, which
   * stays where it is in the window: the pointer's point, or the middle.
   */
  zoomView: (view: Rect, factor: number, anchor?: Point) => Rect
}

/** Each box's moves, made once, so a hook can depend on them. */
const viewsByBox = new WeakMap<Box, ChartViews>()

/** How a window moves in this box. */
export function viewsOf(box: Box): ChartViews {
  const kept = viewsByBox.get(box)
  if (kept !== undefined) {
    return kept
  }
  const views: ChartViews = {
    clampView: (view) => clampIn(box, view),
    openingView: (points, focus) => openingIn(box, points, focus),
    panView: (view, by) =>
      clampIn(box, { ...view, x: view.x + by.x, y: view.y + by.y }),
    showing: (view, point) => showingIn(box, view, point),
    whole: wholeView(box),
    zoomOf: (view) => box.width / view.width,
    zoomView: (view, factor, anchor = middleOf(view)) =>
      zoomIn(box, view, { anchor, factor }),
  }
  viewsByBox.set(box, views)

  return views
}

/** The moves in the default box. */
export const {
  clampView,
  openingView,
  panView,
  showing,
  whole: WHOLE,
  zoomOf,
  zoomView,
} = viewsOf(DEFAULT_BOX)

/** Whether two windows are the same. */
export function sameRect(a: Rect, b: Rect): boolean {
  return (
    a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height
  )
}
