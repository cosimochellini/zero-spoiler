import { type Source, thresholdIn } from '~/lib/progress/spoiler'

import { orderByMode } from './order'
import { toldIn } from './reveal'
import type { Entity, Saga, SeriesArchive } from './types'

/**
 * The arcs that have a page of their own (#1997), and what every arc page and
 * the arcs' index say about each one that is the same for every reader: its
 * saga and its stretch of the story in each unit. Built once per copy of an
 * archive (`archiveIn`), so a page gates a few dozen arcs and never walks
 * the records. Server-only, like all of `~/data`; the sitemap reads it too,
 * so the pages it lists are the pages the route serves.
 */

/** Where an arc runs in one unit, both ends inclusive. */
export interface ArcStretch {
  first: number
  /** Absent for the last arc the unit tells: it runs on. */
  last?: number
}

/** An arc with a page, its saga and its stretch in each unit that tells it. */
export interface PagedArc {
  arc: Entity
  saga: Saga
  /** How many paged arcs its saga holds. */
  sagaArcs: number
  /**
   * A season's page (`SeriesArchive.seasonPages`, #2002) rather than an arc
   * record's: the series files its places under no arc, so its places are
   * those first seen in its stretch.
   */
  season?: true
  stretch: Partial<Record<Source, ArcStretch>>
}

/**
 * The paged arcs in the archive's order, and each by id; every arc each unit
 * tells, in its order, and the arc at a point.
 */
export interface ArcTable {
  arcs: PagedArc[]
  /**
   * The last arc in `route[unit]` that starts at or before `point`, the later
   * in route order when two start together. It decides nothing about
   * visibility: the caller gates what it sends.
   */
  at: (unit: Source, point: number) => Entity | undefined
  byId: Map<string, PagedArc>
  /**
   * Every arc each unit tells, saga headings included, in that unit's order
   * (`orderByMode`): ties go to the other unit's threshold, then to the
   * archive's order.
   */
  route: Record<Source, Entity[]>
}

/** What the table is read from: a copy of an archive, or the whole one. */
export type ArcSource = Pick<
  SeriesArchive,
  'arcs' | 'getEntity' | 'sagas' | 'seasonPages' | 'series'
>

const tables = new WeakMap<ArcSource, ArcTable>()

const UNITS: Source[] = ['episode', 'chapter']

/**
 * The table of a copy of an archive, built on its first ask and kept with
 * it. Arc records have pages, and the seasons of a series that files them
 * (`seasonPages`, Game of Thrones', #2002), after the arcs: a season runs
 * over its episodes in the show's table, and no chapter.
 *
 * An arc runs from its own start to the point before the next arc the unit
 * tells, filler included. An arc that starts where the next one starts in
 * every unit that tells it covers no stretch at all and gets no page: One
 * Piece's `east-blue` is its saga filed as an arc, at the first episode and
 * chapter, where Romance Dawn starts too (owner, 2026-12-13; #2037 refiles
 * it as the saga's heading).
 */
export function arcTableOf(archive: ArcSource): ArcTable {
  const known = tables.get(archive)
  if (known !== undefined) {
    return known
  }

  const routeIn = (unit: Source): Entity[] =>
    orderByMode(
      archive.arcs.filter((arc) => toldIn(arc, unit)),
      unit,
    )
  const route = { episode: routeIn('episode'), chapter: routeIn('chapter') }
  const filed = archive.arcs.filter(
    (arc) => archive.getEntity(arc.id) !== undefined,
  )
  const stretches = stretchesOf(route)
  const sagaOf = new Map(
    archive.sagas.flatMap((saga) =>
      saga.entries.map((entry) => [entry.id, saga] as const),
    ),
  )
  const paged = filed.flatMap((arc) => {
    const stretch = stretches.get(arc.id)
    const saga = sagaOf.get(arc.id)
    return stretch === undefined || saga === undefined ?
        []
      : { arc, saga, stretch }
  })
  const arcs = [
    ...paged.map((entry) => ({
      ...entry,
      sagaArcs: paged.filter(({ saga }) => saga === entry.saga).length,
    })),
    ...seasonsOf(archive),
  ]
  const table = {
    at: (unit: Source, point: number) =>
      route[unit].findLast((arc) => thresholdIn(arc, unit) <= point),
    arcs,
    byId: new Map(arcs.map((entry) => [entry.arc.id, entry])),
    route,
  }
  tables.set(archive, table)

  return table
}

/**
 * Each season's page with its saga, the season alone, and the season's
 * episodes in the show's table.
 */
function seasonsOf({ sagas, seasonPages = [], series }: ArcSource): PagedArc[] {
  return seasonPages.flatMap((page) => {
    const saga = sagas.find(({ heading }) => heading?.id === page.id)
    const season = series.seasons.find(
      ({ first }) => first === page.revealedAtEpisode,
    )
    return saga === undefined || season === undefined ?
        []
      : {
          arc: page,
          saga,
          sagaArcs: 1,
          season: true,
          stretch: {
            episode: {
              first: season.first,
              ...(season.last !== null && { last: season.last }),
            },
          },
        }
  })
}

/**
 * Each arc's stretch in every unit that tells it, by id; an arc with none
 * in any unit is not in the map.
 */
function stretchesOf(
  route: ArcTable['route'],
): Map<string, PagedArc['stretch']> {
  const stretches = new Map<string, PagedArc['stretch']>()
  for (const unit of UNITS) {
    const told = route[unit]
    for (const [at, arc] of told.entries()) {
      const stretch = stretchIn(arc, told[at + 1], unit)
      if (stretch !== undefined) {
        stretches.set(arc.id, { ...stretches.get(arc.id), [unit]: stretch })
      }
    }
  }
  return stretches
}

/**
 * An arc's stretch in one unit, up to the next arc's start, or `undefined`
 * when the next starts where it does.
 */
function stretchIn(
  arc: Entity,
  next: Entity | undefined,
  unit: Source,
): ArcStretch | undefined {
  const first = thresholdIn(arc, unit)
  if (next === undefined) {
    return { first }
  }
  const last = thresholdIn(next, unit) - 1
  return last < first ? undefined : { first, last }
}
