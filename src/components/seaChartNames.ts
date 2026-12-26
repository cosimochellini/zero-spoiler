import {
  across,
  type Box,
  DEFAULT_BOX,
  type Orientation,
  type Point,
  type Side,
  sideOf,
} from '~/components/chartGeometry'
import { type NameSpot, scalesOf } from '~/components/chartLabels'
import type { MapWorld } from '~/components/mapWorld'
import type { ChartPoint } from '~/lib/view/chart'
import type { SagaPick, StopView } from '~/lib/view/places'
import type { TintId } from '~/lib/view/records'

/**
 * What the sea chart writes on itself (owner, #728): every open stop's name
 * and each saga's name over its stretch, worked out from the open stops
 * alone. Where a saga's name goes is the world's own (`sagaSpotOf`).
 */

/** The box's corner: it stands in for a point a stop does not carry. */
const CORNER: ChartPoint = { x: 0, y: 0 }

/**
 * Where an open stop is drawn. Every place of a series with a map has a
 * point (its data test); the box's corner stands in for the `null` a record
 * that is not a place would carry.
 */
export function pointOf(port: Pick<StopView, 'chart'>): ChartPoint {
  return port.chart ?? CORNER
}

/** A stop the ship sails to: not Luffy's own way, not a place only shown. */
export function isOnRoute(point: ChartPoint): boolean {
  return point.line === undefined && point.seen !== true
}

/**
 * A saga's hue, by its place in route order from 1: the world's hues in
 * turn (`sagaTints`).
 */
export function sagaTintOf(saga: number, tints: TintId[]): TintId {
  return tints[(saga - 1) % tints.length] ?? 'azure'
}

/** Pixels per unit of the chart as drawn a name shows from, each way up. */
export type ShowsFrom = Record<Orientation, number>

/** What a stop's name is set from: its point, its id and the name. */
export type NamedStop = Pick<StopView, 'chart' | 'id' | 'name'>

/** An open stop's name on the chart, and its preferred side. */
export interface StopName {
  /** On a place's map, how many stops along the route from the page's own. */
  away?: number
  port: NamedStop
  side: Record<Orientation, Side>
}

/** A saga's name, written over its stretch of the route. */
export interface SagaName {
  at: Point
  from: ShowsFrom
  number: number
  tint: TintId
  title: string
}

/** About how many letters the reader's own label takes the room of. */
const HERE_LETTERS = 20
/** How many letters' room a saga's name takes: capitals, spaced wide. */
const SAGA_LETTER = 1.5

/**
 * The side a stop's name goes on. Across, away from the middle of the band,
 * towards the open sea, so names of neighbours on different lanes face
 * apart. Upright, the chart is narrow: towards its wider side, as the
 * reader's own label does, so no name runs off its edge.
 */
export function nameSideOf(
  point: Point,
  orientation: Orientation,
  box: Box = DEFAULT_BOX,
): Side {
  const side = sideOf(point, orientation, box)

  return orientation === 'across' ? across(side) : side
}

/** The open stops other than the reader's, each saga's first stop first. */
function claimOrder(open: StopView[], here: null | StopView): StopView[] {
  const first: StopView[] = []
  const rest: StopView[] = []
  for (const [index, port] of open.entries()) {
    if (port === here) {
      continue
    }
    if (open[index - 1]?.saga === port.saga) {
      rest.push(port)
    } else {
      first.push(port)
    }
  }

  return [...first, ...rest]
}

/** A saga's name, and where it goes. */
interface Placed {
  at: Point
  saga: SagaPick
}

/** Every name's spot, in the order they claim room. */
function spotsOf(
  { here, ordered, placed }: Claims,
  orientation: Orientation,
  box: Box,
): NameSpot[] {
  const spots: NameSpot[] = []
  if (here !== null) {
    spots.push({
      at: pointOf(here),
      length: HERE_LETTERS,
      side: sideOf(pointOf(here), orientation, box),
    })
  }
  for (const port of ordered) {
    spots.push({
      at: pointOf(port),
      length: port.name.length,
      side: nameSideOf(pointOf(port), orientation, box),
    })
  }
  for (const { at, saga } of placed) {
    spots.push({
      at,
      length: Math.ceil(saga.title.length * SAGA_LETTER),
      side: null,
      upright: orientation === 'down',
    })
  }

  return spots
}

/** What claims room on the chart: the reader's label, stops, then sagas. */
interface Claims {
  here: null | StopView
  ordered: StopView[]
  placed: Placed[]
}

/** The sagas to name, and the world that says where. */
export interface NamesOfOptions {
  sagas: SagaPick[]
  world: MapWorld
}

export interface NamesOfResult {
  sagaNames: SagaName[]
  stopNames: StopName[]
}

/**
 * Every name on the chart and the scale it shows from. They claim room in
 * order: the reader's own label (`Here`), the first stop of each saga, the
 * other stops in route order, then the sagas, which give way to every stop.
 */
export function namesOf(
  open: StopView[],
  here: null | StopView,
  { sagas, world }: NamesOfOptions,
): NamesOfResult {
  const claims = {
    here,
    ordered: claimOrder(open, here),
    placed: placeSagas(open, sagas, world),
  }
  const scales = scalesEachWay(
    claims,
    open.map((port) => pointOf(port)),
    world.box,
  )
  const lead = here === null ? 0 : 1
  // Read on demand: a page draws one orientation, and the server renders
  // only the one it serves, so the other is never placed there (#1736).
  const from = (index: number): ShowsFrom => ({
    get across() {
      return scales('across')[lead + index] ?? Infinity
    },
    get down() {
      return scales('down')[lead + index] ?? Infinity
    },
  })

  return {
    stopNames: claims.ordered.map((port) => ({
      port,
      side: {
        across: nameSideOf(pointOf(port), 'across', world.box),
        down: nameSideOf(pointOf(port), 'down', world.box),
      },
    })),
    sagaNames: claims.placed.map(({ at, saga }, index) => ({
      at,
      from: from(claims.ordered.length + index),
      number: saga.number,
      tint: sagaTintOf(saga.number, world.sagaTints),
      title: saga.title,
    })),
  }
}

/** How many placements are kept: a few bookmarks in each language, each way up. */
const KEPT = 128
/** Placements by orientation, every name's spot and every dot, least recently used first. */
const placements = new Map<string, number[]>()

/** The least scale every name shows from, in one orientation. */
type ScalesIn = (orientation: Orientation) => number[]

/**
 * The least scale every name shows from, each way up, placed only when an
 * orientation is asked for and then once. Placing the names is the chart's
 * costliest step and the same names at the same points always place the
 * same way, so a placement is kept by exactly what it reads: the
 * orientation, each name's point, length and side, and each dot (#779). A
 * page at a bookmark placed before skips it.
 */
function scalesEachWay(claims: Claims, dots: Point[], box: Box): ScalesIn {
  const placed: Partial<Record<Orientation, number[]>> = {}

  return (orientation) => {
    placed[orientation] ??= placementIn(claims, dots, { box, orientation })
    return placed[orientation]
  }
}

/** The world's box, and the orientation names are placed in. */
interface PlacementOptions {
  box: Box
  orientation: Orientation
}

/** The names' scales in one orientation, kept by what they read. */
function placementIn(
  claims: Claims,
  dots: Point[],
  { box, orientation }: PlacementOptions,
): number[] {
  const spots = spotsOf(claims, orientation, box)
  const key = JSON.stringify([orientation, spots, dots])
  const kept = placements.get(key)
  if (kept !== undefined) {
    placements.delete(key)
    placements.set(key, kept)
    return kept
  }

  // Only the gaps between drawn points count: the world's box, which moves
  // them all alike, is in the names' sides alone.
  const scales = scalesOf(spots, dots, orientation)
  placements.set(key, scales)
  if (placements.size > KEPT) {
    placements.delete(placements.keys().next().value ?? key)
  }

  return scales
}

/** The points of the open stops filed under a saga. */
export function pointsIn(open: StopView[], saga: number): Point[] {
  const points: Point[] = []
  for (const port of open) {
    if (port.saga === saga) {
      points.push(pointOf(port))
    }
  }

  return points
}

/** Where each saga's name goes, over the middle of its open stops. */
function placeSagas(
  open: StopView[],
  sagas: SagaPick[],
  world: MapWorld,
): Placed[] {
  const placed: Placed[] = []
  for (const saga of sagas) {
    const points = pointsIn(open, saga.number)
    if (points.length > 0) {
      placed.push({ at: world.sagaSpotOf(points, saga.number), saga })
    }
  }

  return placed
}
