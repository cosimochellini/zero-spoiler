import type { Box, Point, Rect, RegionLabel } from '~/components/chartGeometry'
import type { MapRegion } from '~/components/mapWorld'
import type { Region } from '~/lib/view/chart'
import type { TintId } from '~/lib/view/records'

/**
 * One Piece's world on the sea chart: its box, its regions, its landmarks
 * and its sagas' hues. Not a record and no prose, so it may reach the
 * browser and sits outside `~/data` (issue #12); the rule that opens its
 * regions is `regionsFor` in `~/lib/view/chart`, which the server reads too.
 *
 * The world as Oda draws it, in a 1600×800 box: the Red Line a continent
 * standing upright down the middle, where Mary Geoise is, and at both edges,
 * where Reverse Mountain is; the Grand Line a band across the middle with a
 * Calm Belt either side, Paradise to the right of the middle and the New
 * World to the left; North Blue and East Blue above it, West Blue and South
 * Blue below, East and South on Paradise's side (owner, #728). The route
 * runs from East Blue up to Reverse Mountain at the right edge, then right
 * to left. Every point in `~/data/series/one-piece/chart` is in this box.
 */

const CHART_WIDTH = 1600
const CHART_HEIGHT = 800

/** One Piece's box across. */
export const BOX: Box = { width: CHART_WIDTH, height: CHART_HEIGHT }

/**
 * Where the route starts, before the first stop: in East Blue, by the first
 * two stops. With no bookmark it is all the chart shows, a ring with no name.
 */
export const ORIGIN: Point = { x: 860, y: 130 }

/**
 * Reverse Mountain, where the Red Line's right edge meets the Grand Line:
 * the route climbs it from East Blue into the Grand Line.
 */
export const REVERSE_MOUNTAIN: Point = { x: 1588, y: 400 }

/**
 * Where the fog tail ends: the far end of the New World, at the left edge,
 * whatever the reader has reached. It is the same point for everyone, so the
 * tail says nothing about where the stops under fog lie.
 */
export const FOG_END: Point = { x: 44, y: 400 }

/** Half of something: the middle of a length. */
const HALF = 0.5

/** How wide the Red Line stands at either edge, and down the middle. */
const EDGE = 24
const MIDDLE_WIDTH = 40
export const RED_LINE_X = (CHART_WIDTH - MIDDLE_WIDTH) * HALF
const PARADISE_X = RED_LINE_X + MIDDLE_WIDTH
const HALF_WIDTH = RED_LINE_X - EDGE
export const BELT_TOP = 250
export const BAND_TOP = 290
const BAND_BOTTOM = 510
export const BELT_BOTTOM = 550
const BELT = BAND_TOP - BELT_TOP
const BAND = BAND_BOTTOM - BAND_TOP
const BLUE_BOTTOM = CHART_HEIGHT - BELT_BOTTOM

/**
 * The Red Line's three stretches, at the left edge, down the middle and at
 * the right edge: its ridges stand down each (`./decor`).
 */
export const RED_LINE: Rect[] = [
  { x: 0, y: 0, width: EDGE, height: CHART_HEIGHT },
  { x: RED_LINE_X, y: 0, width: MIDDLE_WIDTH, height: CHART_HEIGHT },
  { x: CHART_WIDTH - EDGE, y: 0, width: EDGE, height: CHART_HEIGHT },
]

/**
 * Each region and the rectangles it is made of, across: the Blues open sea,
 * the Grand Line's halves ruled bands, the Calm Belts stippled, the Red Line
 * land.
 */
export const REGIONS: Record<Region, MapRegion> = {
  'north-blue': {
    kind: 'sea',
    shapes: [{ x: EDGE, y: 0, width: HALF_WIDTH, height: BELT_TOP }],
  },
  'east-blue': {
    kind: 'sea',
    shapes: [{ x: PARADISE_X, y: 0, width: HALF_WIDTH, height: BELT_TOP }],
  },
  'west-blue': {
    kind: 'sea',
    shapes: [
      { x: EDGE, y: BELT_BOTTOM, width: HALF_WIDTH, height: BLUE_BOTTOM },
    ],
  },
  'south-blue': {
    kind: 'sea',
    shapes: [
      { x: PARADISE_X, y: BELT_BOTTOM, width: HALF_WIDTH, height: BLUE_BOTTOM },
    ],
  },
  'grand-line': {
    kind: 'band',
    shapes: [{ x: PARADISE_X, y: BAND_TOP, width: HALF_WIDTH, height: BAND }],
  },
  'new-world': {
    kind: 'band',
    shapes: [{ x: EDGE, y: BAND_TOP, width: HALF_WIDTH, height: BAND }],
  },
  'calm-belt': {
    kind: 'belt',
    shapes: [
      { x: PARADISE_X, y: BELT_TOP, width: HALF_WIDTH, height: BELT },
      { x: PARADISE_X, y: BAND_BOTTOM, width: HALF_WIDTH, height: BELT },
    ],
  },
  'new-world-calm-belt': {
    kind: 'belt',
    shapes: [
      { x: EDGE, y: BELT_TOP, width: HALF_WIDTH, height: BELT },
      { x: EDGE, y: BAND_BOTTOM, width: HALF_WIDTH, height: BELT },
    ],
  },
  'red-line': { kind: 'land', shapes: RED_LINE },
}

/**
 * One name per region, clear of the route and the ships: in the open sea of
 * each Blue, and along a Calm Belt for the Grand Line's halves and the Calm
 * Belt itself, where the sagas' names leave room (`sagaSpotOf`).
 */
export const LABELS: Partial<Record<Region, RegionLabel>> = {
  'east-blue': { at: { x: 1480, y: 36 } },
  'north-blue': { at: { x: 400, y: 125 } },
  'west-blue': { at: { x: 400, y: 675 } },
  'south-blue': { at: { x: 1200, y: 675 } },
  'grand-line': {
    at: { x: 1200, y: (BELT_TOP + BAND_TOP) * HALF },
    upright: true,
  },
  'new-world': {
    at: { x: 400, y: (BELT_TOP + BAND_TOP) * HALF },
    upright: true,
  },
  'calm-belt': {
    at: { x: 1200, y: (BAND_BOTTOM + BELT_BOTTOM) * HALF },
    upright: true,
  },
  'red-line': { at: { x: 800, y: 700 }, upright: true },
}

/**
 * The hue each saga's stops and name are drawn in, by its place in route
 * order from 1: neighbours never share a family, and red stays Luffy's own
 * line. Gold is the route's, so no saga takes it.
 */
export const SAGA_TINTS: TintId[] = [
  'azure',
  'ocher',
  'ice',
  'blue',
  'violet',
  'orange',
  'teal',
  'pink',
  'lavender',
  'vermilion',
  'green',
  'sand',
]
