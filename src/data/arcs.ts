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
  stretch: Partial<Record<Source, ArcStretch>>
}

/** The paged arcs in the archive's order, and each by id. */
export interface ArcTable {
  arcs: PagedArc[]
  byId: Map<string, PagedArc>
}

/** What the table is read from: a copy of an archive, or the whole one. */
export type ArcSource = Pick<SeriesArchive, 'arcs' | 'getEntity' | 'sagas'>

const tables = new WeakMap<ArcSource, ArcTable>()

const UNITS: Source[] = ['episode', 'chapter']

/**
 * The table of a copy of an archive, built on its first ask and kept with
 * it. Only arc records have pages: a saga's own heading (`Saga.heading`,
 * Game of Thrones' seasons) is no record, and its page waits for #2002.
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

  const filed = archive.arcs.filter(
    (arc) => archive.getEntity(arc.id) !== undefined,
  )
  const stretches = stretchesOf(filed)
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
  const arcs = paged.map((entry) => ({
    ...entry,
    sagaArcs: paged.filter(({ saga }) => saga === entry.saga).length,
  }))
  const table = {
    arcs,
    byId: new Map(arcs.map((entry) => [entry.arc.id, entry])),
  }
  tables.set(archive, table)

  return table
}

/**
 * Each arc's stretch in every unit that tells it, by id; an arc with none
 * in any unit is not in the map.
 */
function stretchesOf(filed: Entity[]): Map<string, PagedArc['stretch']> {
  const stretches = new Map<string, PagedArc['stretch']>()
  for (const unit of UNITS) {
    const told = orderByMode(
      filed.filter((arc) => toldIn(arc, unit)),
      unit,
    )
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
