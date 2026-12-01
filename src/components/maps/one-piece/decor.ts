import type { Point, Rect } from '~/components/chartGeometry'
import type { DecorGroup } from '~/components/mapWorld'

import { BOX, RED_LINE, REVERSE_MOUNTAIN } from './regions'

/**
 * What One Piece's sea chart draws on its world besides the seas: the Red
 * Line's ridges and Reverse Mountain, a Sea King in the Calm Belt, and the
 * compass rose. Each in the chart's own units; the engine turns them with
 * the chart on a phone (`SeaWorld`, `~/components/SeaChartDrawing`).
 */

/** How far apart the Red Line's ridges stand, down its length. */
const RIDGE_STEP = 20
/** A ridge's shape: how far it spreads across the band, its rise and foot. */
const RIDGE = { spread: 0.26, rise: 5, foot: 6, stagger: 4 }
/** Every other ridge, so the chevrons do not line up like a ruler. */
const ALTERNATE = 2

/** Reverse Mountain's peak at the right edge, and its snow. */
const PEAK: Point[] = [
  { x: 1548, y: 452 },
  { x: 1580, y: 352 },
  { x: 1600, y: 388 },
]
const CAP: Point[] = [
  { x: 1569, y: 386 },
  { x: 1580, y: 352 },
  { x: 1590, y: 370 },
]
/** The currents of East Blue and South Blue, climbing to the peak. */
const CURRENTS: Point[][] = [
  [
    { x: 1470, y: 236 },
    { x: 1540, y: 300 },
    { x: 1574, y: 368 },
  ],
  [
    { x: 1470, y: 564 },
    { x: 1540, y: 500 },
    { x: 1574, y: 432 },
  ],
]

/** The ridges down one stretch of the Red Line: a chevron every step. */
function ridgesOf(rect: Rect): Point[][] {
  const middle = rect.x + rect.width / ALTERNATE
  const half = rect.width * RIDGE.spread
  const rows = Math.floor(BOX.height / RIDGE_STEP)

  return Array.from({ length: rows }, (_, row) => {
    const y =
      (row + 1 / ALTERNATE) * RIDGE_STEP + (row % ALTERNATE) * RIDGE.stagger
    return [
      { x: middle - half, y: y + RIDGE.foot },
      { x: middle, y: y - RIDGE.rise },
      { x: middle + half, y: y + RIDGE.foot },
    ]
  })
}

/**
 * The Red Line as land: a ridge every so often down each of its three
 * stretches, and Reverse Mountain where the right edge meets the Grand
 * Line, with the currents of East Blue and South Blue climbing to it.
 */
const CONTINENT: DecorGroup = {
  region: 'red-line',
  marks: [
    { lines: RED_LINE.flatMap((rect) => ridgesOf(rect)), style: 'ridge' },
    { lines: [PEAK], closed: true, style: 'mountain' },
    { lines: [CAP], style: 'snow' },
    ...CURRENTS.map((points) => ({
      lines: [points],
      style: 'current' as const,
    })),
    { at: REVERSE_MOUNTAIN, r: 3, style: 'summit' },
  ],
}

/** A Sea King's back breaking the first half's southern Calm Belt, by its east end. */
const HUMPS: Point[][] = [
  [
    { x: 1406, y: 538 },
    { x: 1416, y: 520 },
    { x: 1426, y: 538 },
  ],
  [
    { x: 1434, y: 538 },
    { x: 1444, y: 518 },
    { x: 1454, y: 538 },
  ],
  [
    { x: 1462, y: 538 },
    { x: 1474, y: 514 },
    { x: 1482, y: 524 },
    { x: 1492, y: 522 },
  ],
]

/** The Sea King, drawn once the Calm Belt is open. */
const SEA_KING: DecorGroup = {
  region: 'calm-belt',
  marks: HUMPS.map((points) => ({ lines: [points], style: 'seaKing' })),
}

/** The compass rose's middle, in West Blue's far corner, and its points. */
const ROSE: Point = { x: 96, y: 712 }
const LONG = 38
const SHORT = 9
const at = (x: number, y: number): Point => ({ x: ROSE.x + x, y: ROSE.y + y })
const NORTH = [at(0, -LONG), at(SHORT, 0), at(0, SHORT), at(-SHORT, 0)]
const STAR = [
  at(0, -LONG),
  at(SHORT, -SHORT),
  at(LONG, 0),
  at(SHORT, SHORT),
  at(0, LONG),
  at(-SHORT, SHORT),
  at(-LONG, 0),
  at(-SHORT, -SHORT),
]

/**
 * The compass rose, drawn with the West Blue it decorates: north is the top
 * across, turned with the chart upright.
 */
const COMPASS: DecorGroup = {
  region: 'west-blue',
  marks: [
    { at: ROSE, r: LONG - SHORT, nonScaling: true, style: 'compassRing' },
    { lines: [STAR], closed: true, style: 'compass' },
    { lines: [NORTH], closed: true, style: 'compassNorth' },
  ],
}

/** The decor, in the order it is drawn. */
export const DECOR: DecorGroup[] = [CONTINENT, SEA_KING, COMPASS]
