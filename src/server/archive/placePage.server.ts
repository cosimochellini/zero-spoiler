import type { Entity } from '~/data/types'
import { filmGate } from '~/lib/progress/spoiler'
import { sailedBy } from '~/lib/view/chart'
import {
  cornersOf,
  isIn,
  type MapRect,
  type MapRegionView,
  placeFrame,
  type RegionShape,
} from '~/lib/view/map'
import type {
  PlaceChartView,
  PlaceDetail,
  PlaceDrawing,
  RouteStopView,
  ShipDetail,
  VisitView,
} from '~/lib/view/places'
import type {
  DocumentHead,
  PortView,
  RecordView,
  ShipView,
} from '~/lib/view/records'

import { debutOf } from './debut.server'
import type { HeadKeys } from './head.server'
import { fitNames } from './placeNames.server'
import {
  inkedOf,
  namedRegionsOf,
  portOf,
  reachedShips,
  sagaNumberOf,
  shipOf,
  tileOf,
} from './places.server'
import { printedRegion, regionNamesOf } from './printed.server'
import type { Reader } from './reader.server'
import { recordPage, type RecordPageOptions } from './recordPage.server'

/** A stop's sea on the stretch of chart, or `null` for one with no dossier. */
function seaOf(place: Entity, r: Reader): null | string {
  const region = r.archive.placeDossierOf(place)?.region
  return region === undefined ? null : (
      printedRegion(region, r.archive.series.slug)
    )
}

/**
 * A place's own page: the entry the places page used to stack, the map
 * around it and its drawings. A ship's page is served
 * from the same address, with her entry and her drawings. Apart from the
 * places page's module, which it shares the port and the ships with.
 */

/** What a place's page calls itself, open and under fog. */
const PLACE_HEAD: HeadKeys = {
  foggedDescription: 'places.foggedDescription',
  foggedTitle: 'place.foggedTitle',
  pageTitle: 'place.pageTitle',
}

/** What a ship's page calls itself, open and under fog. */
const SHIP_HEAD: HeadKeys = {
  foggedDescription: 'ship.foggedDescription',
  foggedTitle: 'ship.foggedTitle',
  pageTitle: 'place.pageTitle',
}

/** A place's own page: what names it, and what it says. */
export interface PlacePage {
  detail: PlaceDetail
  head: DocumentHead
}

/** A ship's own page: what names her, and what it says. */
export interface ShipPage {
  head: DocumentHead
  ship: ShipDetail
}

/**
 * A place's or a ship's page, or `undefined` for an id the archive files as
 * neither. It returns rather than throws, for the same reason a character's
 * page does: `notFound()` is a router signal, and a signal thrown across an
 * RPC boundary is only an error.
 */
export function placePage(
  id: string,
  r: Reader,
): PlacePage | ShipPage | undefined {
  const ship = shipRecord(id, r)
  if (ship !== undefined) {
    const { head, detail } = recordPage(ship, r)
    return { head, ship: detail }
  }

  const page = placeRecord(id, r)
  return page === undefined ? undefined : recordPage(page, r)
}

/**
 * A place's page as its loader describes it, which its lift draws too
 * (`./peek.server`), or `undefined` for an id that is no place: a ship has
 * her own (`shipRecord`).
 */
export function placeRecord(
  id: string,
  r: Reader,
):
  | RecordPageOptions<'place', PortView, Pick<PlaceDetail, 'index' | 'total'>>
  | undefined {
  const entity = r.archive.getPlace(id)
  if (entity === undefined) {
    return undefined
  }

  // Sorted once, and only when the page is drawn: a lift draws neither.
  let order: Entity[] | undefined
  const ordered = (): Entity[] => (order ??= r.order(r.archive.places))

  return {
    kind: 'place',
    entity,
    head: PLACE_HEAD,
    slot: portOf,
    shown: () => ({
      index: ordered().findIndex((place) => place.id === id),
      total: ordered().length,
    }),
    // A series without the world map has none to draw.
    open: () => ({
      chart:
        r.archive.series.features.worldMap ?
          chartOf(entity, ordered(), r)
        : null,
      drawings: drawingsOf(entity, r),
      visits: visitsOf(entity, r),
      natives: nativesFor(entity, r),
      ...debutOf(entity, r),
    }),
  }
}

/**
 * A ship's page as its loader describes it, which her lift draws too, or
 * `undefined` for an id that is no ship. Her page holds her entry, her fate
 * and the places she reaches as far as the reader has come (`shipOf`), and
 * her drawings. Under fog, her slot's handle and thresholds, and no drawing:
 * the covered page a character or a place has (orchestrator ruling for
 * #676). Nothing on the site links to a ship the reader has not reached, so
 * only a reader who already has her name, typed in the address, lands on it;
 * the page adds the kind and the episode, as a covered character's does.
 */
export function shipRecord(
  id: string,
  r: Reader,
): RecordPageOptions<'ship', ShipView, object> | undefined {
  const entity = r.archive.getShip(id)
  if (entity === undefined) {
    return undefined
  }

  return {
    kind: 'ship',
    entity,
    head: SHIP_HEAD,
    slot: shipOf,
    open: () => ({ drawings: drawingsOf(entity, r), ...debutOf(entity, r) }),
  }
}

/**
 * The route the reader has sailed, as the places page's chart draws it, and
 * where this place is on it. Only the open stops: a stop past the bookmark
 * is counted, never placed.
 */
function chartOf(
  entity: Entity,
  order: Entity[],
  r: Reader,
): null | PlaceChartView {
  const ships = reachedShips(r)
  const route: RouteStopView[] = []
  let here = -1

  for (const place of order) {
    const at = r.archive.chartPointOf(place.id)
    if (at === null || !r.sees(place)) {
      continue
    }
    if (place.id === entity.id) {
      here = route.length
    }
    route.push({
      at,
      id: place.id,
      name: place.name[r.locale],
      sea: seaOf(place, r),
      saga: sagaNumberOf(place.id, r),
      ship: sailedBy(place, ships, r.mode),
    })
  }

  if (here === -1) {
    return null
  }
  // Named as on the places page: the regions of the places the reader has
  // reached, and no other (#1737).
  const seas = route.flatMap(({ sea }) => sea ?? [])
  const regions = namedRegionsOf(
    r.archive.regionsFor(seas),
    regionNamesOf(seas, r),
    r,
  )

  return inFrame({
    fogged: order.filter((place) => !r.sees(place)).length,
    here,
    regions,
    route,
  })
}

/**
 * How far past the frame a place or a region is still sent, as a share of
 * the frame's width: a dot whose point lies just outside shows its edge
 * inside. A share, because a dot keeps its size on screen while the map
 * scales, so it holds from a phone to a wide screen.
 */
const FRAME_MARGIN = 0.1

/** A place's map before it is framed: `regions` only from the server's own. */
interface WholeChart extends Omit<PlaceChartView, 'regions'> {
  regions: MapRegionView[] | undefined
}

/**
 * A routeless map cut down to the stretch the page frames (`placeFrame`),
 * which never zooms or pans (#2394): the places in it, and the regions whose
 * bounds reach it, whole, so no outline has a cut edge. The rest of what the
 * reader has reached would be drawn out of sight. The place itself is in its
 * own frame, so it is always sent, and so is its region. A world that draws
 * its own regions sends its whole route, whose legs bend to one another.
 */
function inFrame({ fogged, here, regions, route }: WholeChart): PlaceChartView {
  const own = route[here]
  if (regions === undefined || own === undefined) {
    return { fogged, here, route }
  }
  const crop = placeFrame(own, regions)
  const margin = crop.width * FRAME_MARGIN
  const frame: MapRect = {
    x: crop.x - margin,
    y: crop.y - margin,
    width: crop.width + margin + margin,
    height: crop.height + margin + margin,
  }
  const shown = route.filter(({ at }) => isIn(at, frame))
  const drawn = regions.filter(({ shapes }) =>
    shapes.some((shape) => reaches(shape, frame)),
  )

  return {
    fogged,
    here: shown.indexOf(own),
    names: fitNames({ crop, own, regions: drawn, route: shown }),
    regions: drawn.map((region) => inkedOf(region)),
    route: shown,
  }
}

/** Whether a piece's bounds reach a stretch; a path has none to read, so it does. */
function reaches(shape: RegionShape, frame: MapRect): boolean {
  const corners = cornersOf(shape)
  const xs = corners.map(({ x }) => x)
  const ys = corners.map(({ y }) => y)

  return (
    corners.length === 0
    || (Math.max(...xs) >= frame.x
      && Math.min(...xs) <= frame.x + frame.width
      && Math.max(...ys) >= frame.y
      && Math.min(...ys) <= frame.y + frame.height)
  )
}

/**
 * The drawings of an open place or ship the reader has reached, oldest first
 * in the reader's unit: its first drawing, then each redrawing whose gate,
 * the later of its own and the record's (`reachedOf`), the reader has passed.
 * The same entries `drawingOf` picks the last of, so the last here is the
 * drawing the plate already holds. Empty while only the first is reached:
 * one drawing is not a change.
 */
function drawingsOf(entity: Entity, r: Reader): PlaceDrawing[] {
  const reached = r.archive.reachedOf(r, entity, 'redrawing')
  if (reached.length === 0) {
    return []
  }

  return [
    {
      strokes: r.archive.drawings[entity.visual.art] ?? [],
      revealedAtEpisode: entity.revealedAtEpisode,
      revealedAtChapter: entity.revealedAtChapter,
      ...filmGate(entity),
    },
    ...reached.map(({ gate, value }) => ({ strokes: value, ...gate })),
  ].toSorted((a, b) => r.threshold(a) - r.threshold(b))
}

/**
 * The later visits to a place the reader has reached, oldest first: each at
 * the later of its own pair and the place's (`withFeatures`), so a visit past the
 * bookmark, or its note, is never sent.
 */
function visitsOf(entity: Entity, r: Reader): VisitView[] {
  const reached: VisitView[] = []
  const visits = r.archive.placeDossierOf(entity)?.visits
  if (visits === undefined) {
    return reached
  }

  for (const { gate, value } of visits) {
    if (r.sees(gate)) {
      reached.push({ ...gate, note: value[r.locale] })
    }
  }

  return reached
}

/**
 * The characters who come from a place, as far as the reader has come: each
 * once its origin entry naming the place is reached, which is never before
 * the character, in the reader's order. Nobody else is sent or counted: a
 * covered tile here would say that someone is still to come from it.
 */
function nativesFor(entity: Entity, r: Reader): RecordView[] {
  const reached = r.archive.nativesOf(entity.id).flatMap((native) => {
    return r.sees(native.gate) ? [native.entity] : []
  })

  return r.order(reached).map((native, at) => tileOf(native, at, r))
}
