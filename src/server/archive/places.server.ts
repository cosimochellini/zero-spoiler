import type { ReaderArchive } from '~/data/features'
import type { Entity, LocalizedText, PlaceDossier } from '~/data/types'
import type { ChartPoint } from '~/lib/view/chart'
import type { MapRegionView, RegionShape } from '~/lib/view/map'
import type { PlacesView, SagaPick, StopView } from '~/lib/view/places'
import type {
  PortDossier,
  PortView,
  RecordView,
  ShipView,
  Slot,
} from '~/lib/view/records'

import { printedForm, printedRegion, seasOf, wordsOf } from './printed.server'
import { deferredOf, namedOf, recordOf } from './project.server'
import type { Reader } from './reader.server'

/**
 * What the places page and a peeked port are allowed to know. Plain
 * functions like the rest of `pages.server.ts`, kept apart for length.
 */

/**
 * The places page: the stops the reader has reached, each as the chart and
 * the index draw it, the ones past the bookmark as fog, and the ships.
 */
export function placesPage(r: Reader): PlacesView {
  const { covered, open, total } = r.split(r.archive.places, stopOf)
  const words = wordsOf(open, r)
  const opened = r.archive.regionsFor(open.map(({ sea }) => sea))
  const seas = seasOf(opened, r)
  const regions = namedRegionsOf(opened, words?.regions, r)

  return {
    // The ships sail the world map; a series without one has none to draw.
    ships:
      r.archive.series.features.worldMap ?
        reachedShips(r).map((entity) => shipOf(entity, r))
      : [],
    filed: total,
    // The drawings are most of the stops' bytes, and only the first few ship
    // with them; the rest are asked for as the index nears them.
    open: open.map((stop, index) =>
      index < INLINE_STOPS ? stop : deferredOf(stop),
    ),
    sagas: sagasOf(open, r),
    covered,
    ...(words !== undefined && { words }),
    ...(seas !== undefined && { seas }),
    ...(regions !== undefined && {
      regions: regions.map((region) => inkedOf(region)),
    }),
  }
}

/**
 * The opened regions' outlines, for a series whose world map takes its
 * regions from the server: these and no other, so a region the reader has
 * not reached is never sent. `undefined` for a world that draws its own,
 * and for a series without the map.
 */
function sentRegionsOf(
  opened: Set<string>,
  r: Reader,
): MapRegionView[] | undefined {
  return r.archive.series.features.worldMap ?
      r.archive.regionShapesFor?.(opened)
    : undefined
}

/**
 * The opened regions' outlines (`sentRegionsOf`), each named from `names`
 * where it has one: the series' own words for the regions the reader has
 * reached, and no other (#1781, #1737).
 */
export function namedRegionsOf(
  opened: Set<string>,
  names: Partial<Record<string, string>> | undefined,
  r: Reader,
): MapRegionView[] | undefined {
  return sentRegionsOf(opened, r)?.map((region) => {
    const name = names?.[region.id]
    return name === undefined ? region : { ...region, name }
  })
}

/**
 * A region as a page draws it unmoved: each polygon as one path, a third of
 * the bytes of its points in the hydration data, where each point is an
 * object of its own (#2394).
 */
export function inkedOf(region: MapRegionView): MapRegionView {
  return { ...region, shapes: region.shapes.map((shape) => pathOf(shape)) }
}

/** A polygon as its path; other pieces as they are. */
function pathOf(shape: RegionShape): RegionShape {
  if (!('points' in shape)) {
    return shape
  }
  const line = shape.points.map(({ x, y }) => [x, y].join(' ')).join('L')

  return { d: `M${line}Z` }
}

/** The sagas these stops are filed under, in route order, named. */
export function sagasOf(open: StopView[], r: Reader): SagaPick[] {
  const { locale } = r
  const picks: SagaPick[] = []
  for (const saga of sagaPicks(r)) {
    if (open.some((stop) => stop.saga === saga.number)) {
      picks.push({ number: saga.number, title: saga.name[locale] })
    }
  }

  return picks
}

/** A saga by its place in route order, from 1, and the places it files. */
interface FiledSaga {
  ids: Set<string>
  name: LocalizedText
  number: number
}

/** Every saga by its place in route order, from 1, and the places it files. */
const picksByArchive = new WeakMap<
  ReaderArchive,
  ReturnType<typeof buildPicks>
>()
function buildPicks(r: Reader): FiledSaga[] {
  const picks = r.archive.sagas.map((saga, at) => ({
    number: at + 1,
    name: saga.name,
    ids: new Set(saga.entries.map((entry) => entry.id)),
  }))
  return picks
}
function sagaPicks(r: Reader): ReturnType<typeof buildPicks> {
  let picks = picksByArchive.get(r.archive)
  if (picks === undefined) {
    picks = buildPicks(r)
    picksByArchive.set(r.archive, picks)
  }
  return picks
}

/**
 * The saga a place is filed under, by its place in route order from 1. A
 * data test holds that every place is filed under one.
 */
export function sagaNumberOf(id: string, r: Reader): number {
  const saga = sagaPicks(r).find(({ ids }) => ids.has(id))
  if (saga === undefined) {
    throw new Error(`${id} is filed under no saga`)
  }

  return saga.number
}

/**
 * One stop the reader has reached, as the chart and the index draw it. A
 * data test holds that every place has a dossier and is filed under a saga.
 */
export function stopOf(entity: Entity, r: Reader): StopView {
  const dossier = r.archive.placeDossierOf(entity)
  if (dossier === undefined) {
    throw new Error(`${entity.id} has no dossier`)
  }

  return {
    ...recordOf(entity, r),
    ...namedOf(entity, r),
    chart: chartPointOf(entity, r),
    sea: printedRegion(dossier.region, r.archive.series.slug),
    form: printedForm(dossier.form, r.archive.series.slug),
    saga: sagaNumberOf(entity.id, r),
  }
}

/**
 * Where a place sits on the world map, or `null` for a series without one:
 * its archive may file a point, but no page of it draws the map.
 */
function chartPointOf(entity: Entity, r: Reader): ChartPoint | null {
  return r.archive.series.features.worldMap ?
      r.archive.chartPointOf(entity.id)
    : null
}

/** How many stops ship their drawings with them. */
const INLINE_STOPS = 3

/**
 * The ships the reader has reached, in their order. Only those: a covered
 * second ship would tell a reader at the start that the first one does not
 * last.
 */
export function reachedShips(r: Reader): Entity[] {
  return r
    .order(r.archive.ships)
    .filter(
      (entity) =>
        r.archive.shipDossierOf(entity) !== undefined && r.sees(entity),
    )
}

/**
 * How many tiles of each of a place page's lists ship their drawings with
 * them: the first rows, as an arc page's debuts. The rest come by id
 * (`loadDrawings`).
 */
const INLINE_TILES = 8

/**
 * A record in one of a place page's lists, by its position there: past the
 * first few its drawing, most of the tile's weight, is left for the page to
 * ask for (#2385).
 *
 * Only with a bookmark. With none the page stands at the place's own first
 * appearance while `loadDrawings` answers as a list, at the demo's end: past
 * the demo it would answer nothing, and before it a drawing later than the
 * page (Eddard Stark's at Winterfell). So that page carries every drawing.
 */
export function tileOf(entity: Entity, at: number, r: Reader): RecordView {
  const tile = recordOf(entity, r)
  return r.bookmark === null || at < INLINE_TILES ? tile : deferredOf(tile)
}

/**
 * The records filed at a place, each with its own fog already decided. An id
 * the reader's copy does not hold (one only the other medium tells) is left
 * out and takes no place in the count.
 */
function filedTiles(ids: string[], r: Reader): Slot<RecordView>[] {
  const tiles: Slot<RecordView>[] = []
  for (const id of ids) {
    const record = r.archive.getEntity(id)
    if (record === undefined) {
      continue
    }
    const at = tiles.length
    tiles.push(r.slot(record, (entry) => tileOf(entry, at, r)))
  }

  return tiles
}

/**
 * One port, with its dossier resolved: the arc named outright (an arc opens
 * no later than any place filed under it, which a data test holds), and each
 * record filed here with its own fog already decided.
 */
export function portOf(entity: Entity, r: Reader): PortView {
  const dossier = r.archive.placeDossierOf(entity)
  const arc =
    dossier?.arc === undefined ? undefined : r.archive.getEntity(dossier.arc)
  const { locale } = r

  return {
    ...recordOf(entity, r),
    summary: entity.summary[locale],
    chart: chartPointOf(entity, r),
    dossier:
      dossier === undefined ? null : (
        {
          sea: printedRegion(dossier.region, r.archive.series.slug),
          form: printedForm(dossier.form, r.archive.series.slug),
          arc: arc === undefined ? null : arc.name[locale],
          landmark: dossier.landmark[locale],
          log: dossier.log[locale],
          filedHere: filedTiles(dossier.filedHere, r),
          ...labelsOf(dossier, r),
        }
      ),
  }
}

/**
 * The labels a port's facts print: its words, for a series that labels them
 * itself, or its sea's name, for One Piece. Its own sea's and no other's: a
 * port lifted from under the fog names its sea, not the others the chart
 * would open with it.
 */
function labelsOf(
  dossier: Pick<PlaceDossier, 'form' | 'region'>,
  r: Reader,
): Pick<PortDossier, 'seaName' | 'words'> {
  const words = wordsOf([{ sea: dossier.region, form: dossier.form }], r)
  const seaName = seasOf([dossier.region], r)?.[dossier.region]

  return {
    ...(words !== undefined && { words }),
    ...(seaName !== undefined && { seaName }),
  }
}

/**
 * One ship, with her entry resolved: the place she is received at named
 * outright (it opens no later than the ship, which a data test holds), and
 * the latest fate and the places the reader has reached, and nothing later.
 * A data test holds that every ship has a dossier.
 */
export function shipOf(entity: Entity, r: Reader): ShipView {
  const dossier = r.archive.shipDossierOf(entity)
  if (dossier === undefined) {
    throw new Error(`${entity.id} has no dossier`)
  }
  const { locale } = r
  const fate = r.archive.latestOf(r, entity, 'fate')?.[locale]

  return {
    ...recordOf(entity, r),
    summary: entity.summary[locale],
    dossier: {
      builder: dossier.builder[locale],
      launched: r.archive.getEntity(dossier.launched)?.name[locale] ?? null,
      log: dossier.log[locale],
      ...(fate !== undefined && { fate }),
      ports: (dossier.ports ?? []).flatMap((arrival) => {
        const place = r.archive.getEntity(arrival.place)
        return place !== undefined && r.sees(place) ? [recordOf(place, r)] : []
      }),
    },
  }
}
