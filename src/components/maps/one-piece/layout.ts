import type { Point, Rect } from '~/components/chartGeometry'
import { viewsOf } from '~/components/chartView'
import { pointOf, pointsIn } from '~/components/seaChartNames'
import type { StopView } from '~/lib/view/places'

import { BELT_BOTTOM, BELT_TOP, BOX } from './regions'

/**
 * Where One Piece's sea chart writes its sagas' names and the window it
 * opens on (owner, #728), both read off the Grand Line's band.
 */

/** The two Calm Belts: the sagas beside the Grand Line take turns. */
const NORTH_AND_SOUTH = 2
/** How far past a Calm Belt a saga's name beside the Grand Line runs. */
const PAST_BELT = 16
const NORTH_OF_BELT = BELT_TOP - PAST_BELT
const SOUTH_OF_BELT = BELT_BOTTOM + PAST_BELT
/** The Grand Line's middle, down the chart. */
const BAND_MIDDLE = (BELT_TOP + BELT_BOTTOM) / NORTH_AND_SOUTH
/** How far over its stops a saga in a Blue is named. */
const OVER = 34

/**
 * Where a saga's name goes, over the middle of its open stops: in East
 * Blue, above them, clear of the Grand Line's sagas; beside the Grand Line,
 * just past its Calm Belts, north and south in turn, so two sagas side by
 * side keep apart.
 */
export function sagaSpotOf(points: Point[], saga: number): Point {
  const x = points.reduce((sum, point) => sum + point.x, 0) / points.length
  if (points.every((point) => point.y < BELT_TOP)) {
    return { x, y: Math.min(...points.map((point) => point.y)) - OVER }
  }

  return { x, y: saga % NORTH_AND_SOUTH === 0 ? NORTH_OF_BELT : SOUTH_OF_BELT }
}

/** Room left past the sagas' names at the window's top and bottom. */
const PAST_NAMES = 14
/**
 * How many dots of the fog tail the chart opens on past the reader's stop:
 * enough to show where the route turns next, and nothing the tail does not
 * already draw, since its dots are spaced by their count alone.
 */
const FOG_AHEAD = 3
/** Half of something: the middle of a length. */
const HALF = 0.5

/** The window the chart opens on, in One Piece's box. */
const { openingView } = viewsOf(BOX)

/**
 * The window the chart opens on: every open stop of the reader's saga. In a
 * Blue it also takes in the first few dots of the fog tail (`tail`, nearest
 * first) and centres on them all, so the reader's sea fills the window
 * rather than a corner of it (#1380). In the Grand Line it takes in the
 * band, both Calm Belts and the sagas' names past them, the reader's own
 * stop at its middle across and the band's middle at the window's.
 */
export function openingOf(
  open: StopView[],
  here: null | StopView,
  tail: Point[],
): Rect {
  if (here === null) {
    return openingView([], null)
  }

  const at = pointOf(here)
  const points = pointsIn(open, here.saga)
  if (at.y < BELT_TOP) {
    const framed = [...points, ...tail.slice(0, FOG_AHEAD)]
    return openingView(framed, middleOf(framed))
  }

  return openingView(
    [
      ...points,
      { x: at.x, y: NORTH_OF_BELT - PAST_NAMES },
      { x: at.x, y: SOUTH_OF_BELT + PAST_NAMES },
    ],
    { x: at.x, y: BAND_MIDDLE },
  )
}

/** The middle of the box round some points. */
function middleOf(points: Point[]): Point {
  const xs = points.map((point) => point.x)
  const ys = points.map((point) => point.y)

  return {
    x: (Math.min(...xs) + Math.max(...xs)) * HALF,
    y: (Math.min(...ys) + Math.max(...ys)) * HALF,
  }
}
