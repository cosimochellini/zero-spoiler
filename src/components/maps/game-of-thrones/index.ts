import {
  type Box,
  CHART_HEIGHT,
  CHART_WIDTH,
  type Point,
  type Rect,
} from '~/components/chartGeometry'
import { viewsOf } from '~/components/chartView'
import type { MapWorld } from '~/components/mapWorld'
import { pointsIn } from '~/components/seaChartNames'
import type { StopView } from '~/lib/view/places'
import type { TintId } from '~/lib/view/records'

/**
 * Game of Thrones' world map as the browser holds it: the box from beyond
 * the Wall to Qarth, and how the map frames what is open. No region and no
 * decor: a region's outline and the name of the land it draws would tell a
 * reader where the story goes, so the server sends the reached ones with
 * the page (`regionShapesFor` on the series' archive, from
 * `~/data/series/game-of-thrones/map`). It has no route either: the map
 * opens regions and places, never a road between them (owner, #1732).
 */

/** The box across: Westeros on the left, Essos to Qarth on the right. */
const BOX: Box = { width: CHART_WIDTH, height: CHART_HEIGHT }

/**
 * Where a place under fog stands when nothing else places it: the box's
 * far east, the same for everyone.
 */
const FOG_END: Point = { x: 1560, y: 420 }

/** How far over its places a season is named. */
const OVER = 34

/**
 * The seasons' hues, by their place in order from 1: neighbours never share
 * a family, and none of the reds the page's ember accent sits beside.
 */
const SEASON_TINTS: TintId[] = [
  'azure',
  'ocher',
  'ice',
  'teal',
  'violet',
  'sand',
  'green',
  'lavender',
]

const HALF = 0.5

const { openingView } = viewsOf(BOX)

/** The middle of the box round some points. */
function middleOf(points: Point[]): Point {
  const xs = points.map(({ x }) => x)
  const ys = points.map(({ y }) => y)

  return {
    x: (Math.min(...xs) + Math.max(...xs)) * HALF,
    y: (Math.min(...ys) + Math.max(...ys)) * HALF,
  }
}

/** Where a season's name goes: over the middle of its open places. */
function sagaSpotOf(points: Point[]): Point {
  const x = points.reduce((sum, point) => sum + point.x, 0) / points.length

  return { x, y: Math.min(...points.map(({ y }) => y)) - OVER }
}

/**
 * The window the map opens on: the open places of the reader's season,
 * round their middle; the whole box before the reader has reached one.
 */
function openingOf(open: StopView[], here: null | StopView): Rect {
  if (here === null) {
    return openingView([], null)
  }
  const points = pointsIn(open, here.saga)

  return openingView(points, middleOf(points))
}

/**
 * Game of Thrones' world, its regions sent by the server. Named for the
 * series, not `MAP` as One Piece's is: both are reachable now (#1736), and
 * one name exported twice reads as a duplicate export.
 */
export const THRONES_MAP: MapWorld = {
  box: BOX,
  fogEnd: FOG_END,
  openingOf,
  // The world map names regions alone, each a link to its own page, where
  // the places are named (owner, #1921).
  placeNames: 'region-only',
  regionPages: true,
  sagaSpotOf,
  sagaTints: SEASON_TINTS,
}
