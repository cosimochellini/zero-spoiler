import type { Orientation, Point, Rect } from '~/components/chartGeometry'
import { type Leg, spacedAlong } from '~/components/chartRoute'
import {
  drawnRegionsOf,
  type MapRoute,
  type MapWorld,
} from '~/components/mapWorld'
import {
  isOnRoute,
  namesOf,
  pointOf,
  type SagaName,
  type StopName,
} from '~/components/seaChartNames'
import type { ChartWords } from '~/components/useChartWords'
import { type Bookmark, modeOf } from '~/lib/progress/episode'
import { sailedBy } from '~/lib/view/chart'
import type { MapRegionView } from '~/lib/view/map'
import type { SagaPick, StopView } from '~/lib/view/places'
import type {
  CoveredRecord,
  PlaceWordsView,
  PortView,
  ShipView,
} from '~/lib/view/records'

export {
  isOnRoute,
  pointOf,
  type SagaName,
  sagaTintOf,
  type StopName,
} from '~/components/seaChartNames'

/** What the chart is drawn from: the places page's own payload. */
export interface SeaChartProps {
  bookmark: Bookmark
  /** The stops the reader has not reached: a number and an episode each. */
  covered: CoveredRecord[]
  /**
   * The ids of the open stops the index's picks leave on the page, the rest
   * drawn faint, the stops under fog too; `null` while nothing is picked.
   */
  lit?: null | Set<string>
  /** The stops the reader has reached, in their order. */
  open: StopView[]
  /** Trades a stop under fog's handle for the place, once the reader asks. */
  peekPort: (handle: string) => Promise<PortView>
  /**
   * The reached regions the server sent (`regions` on the places page), for
   * a world without its own.
   */
  regions?: MapRegionView[] | undefined
  /** The sagas the open stops are filed under, in route order, named. */
  sagas: SagaPick[]
  /** The names of the seas the open stops open (`seas` on the places page). */
  seas?: Partial<Record<string, string>> | undefined
  /**
   * The stretch of the world a region's own page frames (#1921), drawn as a
   * world of its own (`regionChartOf`); left out on the places page.
   */
  crop?: Rect | undefined
  /** The orientation the server drew, kept until the page hydrates. */
  served: Orientation
  /** The ships the reader has reached, in their order. */
  ships: ShipView[]
  /**
   * The labels of the open stops' words, for a series that labels them
   * itself (`words` on the places page): a stop's peek prints them.
   */
  words?: PlaceWordsView | undefined
}

/** A ship drawn on the route, and the stop she stands at. */
export interface ShipMark {
  at: Point
  current: boolean
  ship: ShipView
}

/** Everything both orientations of the chart draw, worked out once. */
export interface ChartModel {
  covered: CoveredRecord[]
  /** The words under the stops under fog: how many are left. */
  fog: string
  /** The last open stop, where the reader is; `null` with none open. */
  here: null | StopView
  legs: Leg[]
  /** As the props have it: `null` while nothing is picked. */
  lit: null | Set<string>
  marks: ShipMark[]
  open: StopView[]
  /** The window the chart opens on across: the reader's saga and the fog next. */
  opening: Rect
  /** The regions the open stops open, named, by the world's rule or the server's. */
  regions: MapRegionView[]
  sagaNames: SagaName[]
  /** The names the server sent for the regions the reader has opened. */
  seas: Partial<Record<string, string>> | undefined
  /** The open stops' names, the reader's own stop's left to its label. */
  stopNames: StopName[]
  /** What a screen reader hears for the drawing. */
  summary: string
  /** Where each stop under fog is drawn, in order. */
  tail: Point[]
  total: number
  /** As the props have it: the open stops' words, for a stop's peek. */
  words: PlaceWordsView | undefined
  /** The world the chart is drawn on. */
  world: MapWorld
}

/** An open stop, and which of the reached ships sailed to it. */
interface Reached {
  port: StopView
  ship: null | number
}

/**
 * The chart at this bookmark. Only what the payload already holds goes in:
 * a covered stop is a handle and two thresholds, so its dot is placed on the
 * tail by its rank alone. Without a route the world draws no leg and no
 * tail.
 */
export function modelOf(
  props: Omit<SeaChartProps, 'crop' | 'peekPort' | 'served'>,
  words: ChartWords,
  world: MapWorld,
): ChartModel {
  const { covered, open } = props
  const total = open.length + covered.length
  const reached = reachedOf(props)
  // A region's own map has no "you are here": its last place need not be
  // the reader's (`placeNames`).
  const here = world.placeNames === 'places' ? null : (open.at(-1) ?? null)
  const fog = words.fog(covered.length)
  const where =
    here === null ? [] : [words.stage(open.length, total), here.name]
  const { legs, tail } = routeOf(world.route, { covered, reached })

  return {
    covered,
    fog,
    here,
    legs,
    lit: props.lit ?? null,
    marks: marksOf(props.ships, reached),
    ...namesOf(open, here, { sagas: props.sagas, world }),
    open,
    opening: world.openingOf(open, here, tail),
    regions: drawnRegionsOf(
      world,
      open.map((port) => port.sea),
      { seas: props.seas, sent: props.regions },
    ),
    seas: props.seas,
    summary: [
      words.title,
      ...where,
      ...(covered.length === 0 ? [] : [fog]),
    ].join('. '),
    tail,
    total,
    words: props.words,
    world,
  }
}

/** The stops under fog and the open ones, with the ship that reached each. */
interface RouteOfOptions {
  covered: CoveredRecord[]
  reached: Reached[]
}

/** The legs through the open stops and the dots of the fog tail. */
type RouteOfResult = Pick<ChartModel, 'legs' | 'tail'>

/**
 * The route through the open stops and the fog tail past the last stop the
 * ship sails to, its dots spaced evenly by their count alone. A world
 * without a route has neither.
 */
function routeOf(
  route: MapRoute | undefined,
  { covered, reached }: RouteOfOptions,
): RouteOfResult {
  if (route === undefined) {
    return { legs: [], tail: [] }
  }
  const main = reached.findLast(({ port }) => isOnRoute(pointOf(port)))
  const from = main === undefined ? route.origin : pointOf(main.port)

  return {
    legs: route.legsOf(
      reached.map(({ port, ship }) => ({ at: pointOf(port), ship })),
    ),
    tail: spacedAlong(route.tailLine(from), covered.length),
  }
}

/**
 * The ship that reached each open stop: the last one the reader has reached
 * whose own threshold is no later than the stop's, in the reader's unit.
 */
function reachedOf({
  bookmark,
  open,
  ships,
}: Omit<SeaChartProps, 'crop' | 'peekPort' | 'served'>): Reached[] {
  const mode = modeOf(bookmark)

  return open.map((port) => ({ port, ship: sailedBy(port, ships, mode) }))
}

/**
 * Where each ship the reader has reached is drawn: the latest at the last
 * stop the ship sails to, and every earlier one, small, at the end of her
 * own stretch. Each carries her drawing as it stands at the bookmark, so a
 * ship's end shows exactly when her own timeline reaches it. An earlier
 * ship is left out while her last stop is the current one: the current ship
 * already stands there.
 */
function marksOf(ships: ShipView[], reached: Reached[]): ShipMark[] {
  const main = reached.findLast(({ port }) => isOnRoute(pointOf(port)))
  if (main === undefined) {
    return []
  }

  const marks = ships.map((ship, index): null | ShipMark => {
    if (index === ships.length - 1) {
      return { at: pointOf(main.port), current: true, ship }
    }

    const end = reached.findLast((stop) => stop.ship === index)
    return end === undefined || end === main ?
        null
      : { at: pointOf(end.port), current: false, ship }
  })

  return marks.filter((mark) => mark !== null)
}
