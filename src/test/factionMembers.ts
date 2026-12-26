import type { Entity, SeriesArchive } from '~/data/types'
import type { Bookmark } from '~/lib/progress/episode'
import { factionIndex, factionMembers } from '~/server/archive/factions.server'
import { entityForHandle } from '~/server/archive/handle.server'
import {
  pageReader,
  type Reader,
  readerFor,
} from '~/server/archive/reader.server'

import { bookmarkAt } from './gates'

/**
 * What the tests of a series' factions read off its archive (#2020, #2006),
 * against pins taken from its inventory in `docs/content-provenance`.
 */

export const FACTION_UNITS = ['episode', 'chapter'] as const

export type FactionUnit = (typeof FACTION_UNITS)[number]

/** Each faction, and the episode and the chapter that name it. */
export type FactionGate = [id: string, episode: null | number, chapter: number]

/**
 * A member and the counts where they change side in each medium: they join,
 * leave, and may join and leave again. None in a medium that never has them.
 * The same count twice is someone first met as they leave.
 */
export type FactionMember = [id: string, episodes: number[], chapters: number[]]

/** What one saga's characters add to the factions of its series (#2009). */
export interface SagaFactionPins {
  /** The groups the saga's characters add. */
  gates: FactionGate[]
  /** Who they add to each group, one of these or one filed before. */
  members: Record<string, FactionMember[]>
  /** Where a group is drawn again: the episode and the chapter of each stage. */
  redrawn: Record<string, [episode: number, chapter: number][]>
}

/** Every saga's members in one table, each group's lists joined. */
export function joinedMembers(
  tables: Record<string, FactionMember[]>[],
): Record<string, FactionMember[]> {
  const joined: Record<string, FactionMember[]> = {}
  const rows = tables.flatMap((table) => Object.entries(table))
  for (const [id, members] of rows) {
    joined[id] = [...(joined[id] ?? []), ...members]
  }
  return joined
}

/**
 * Current / former / covered members at a medium's end, by the pins: who
 * changed side an odd number of times is still in, and nobody is covered. A
 * group with no member in a medium is one that medium never names.
 */
export function pinnedCounts(
  members: Record<string, FactionMember[]>,
  unit: FactionUnit,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(members).flatMap(([id, list]) => {
      const told = Object.values(pinnedIn(list, unit))
      if (told.length === 0) {
        return []
      }
      const current = told.filter((counts) => counts.length % 2 === 1).length
      return [[id, `${String(current)}/${String(told.length - current)}/0`]]
    }),
  )
}

/** A reader of the archive at one count of one medium. */
export function readerOf(
  archive: SeriesArchive,
  unit: string,
  count: number,
): Reader {
  return readerFor(archive, bookmarkAt(unit, count), 'en')
}

/** The gates of one medium, the factions it never names left out. */
export function gatesIn(
  gates: FactionGate[],
  unit: string,
): [id: string, gate: number][] {
  return gates.flatMap(([id, episode, chapter]) => {
    const gate = unit === 'chapter' ? chapter : episode
    return gate === null ? [] : [[id, gate]]
  })
}

/** The factions a reader finds open on the index. */
export function openAt(reader: Reader): string[] {
  return factionIndex(reader).open.map(({ id }) => id)
}

/**
 * Who a faction covers for this bookmark, `null` with none. Its page sends
 * them only from two up (`factionBands`), so one alone is asked for here.
 */
export function coveredOn(
  archive: SeriesArchive,
  id: string,
  bookmark: Bookmark,
): (string | undefined)[] {
  const reader = pageReader(archive, bookmark, { id, locale: 'en' })
  const faction = reader.archive.getEntity(id)
  if (faction === undefined || !reader.sees(faction)) {
    return []
  }
  return factionMembers(faction, reader).covered.map(
    ({ handle }) => entityForHandle(handle, reader.archive)?.id,
  )
}

/** Every open faction's current / former / covered members. */
export function countsAt(
  archive: SeriesArchive,
  reader: Reader,
): Record<string, string> {
  return Object.fromEntries(
    archive.entities
      .filter((entity) => entity.kind === 'faction' && reader.sees(entity))
      .map((faction) => {
        const { covered, current, former } = factionMembers(faction, reader)
        return [
          faction.id,
          [current, former, covered].map((list) => list.length).join('/'),
        ]
      }),
  )
}

/** The members pinned in one medium, each with their counts. */
export function pinnedIn(
  members: FactionMember[],
  unit: FactionUnit,
): Record<string, number[]> {
  return Object.fromEntries(
    members
      .map(([id, episodes, chapters]): [string, number[]] => [
        id,
        unit === 'episode' ? episodes : chapters,
      ])
      .filter(([, counts]) => counts.length > 0),
  )
}

/** Who is on a faction's page, and whether as a current member. */
function sidesAt(
  faction: Entity,
  reader: Reader,
): [id: string, isIn: boolean][] {
  if (!reader.sees(faction)) {
    return []
  }
  const { current, former } = factionMembers(faction, reader)

  return [
    ...current.map(({ id }): [string, boolean] => [id, true]),
    ...former.map(({ id }): [string, boolean] => [id, false]),
  ]
}

/** The counts where each member changes side, read count by count. */
export function changesIn(
  archive: SeriesArchive,
  faction: Entity,
  [unit, last]: [FactionUnit, number],
): Record<string, number[]> {
  const changes: Record<string, number[]> = {}
  for (let count = 1; count <= last; count += 1) {
    const sides = sidesAt(faction, readerOf(archive, unit, count))
    for (const [id, isIn] of sides) {
      const told = (changes[id] ??= [])
      const wasIn = told.length % 2 === 1
      if (!isIn && told.length === 0) {
        told.push(count, count)
      } else if (isIn !== wasIn) {
        told.push(count)
      }
    }
  }
  return changes
}
