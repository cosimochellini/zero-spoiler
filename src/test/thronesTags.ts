import { describe, expect, it } from 'vitest'

import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import { factionMembers } from '~/server/archive/factions.server'
import { readerFor } from '~/server/archive/reader.server'

import { changesIn } from './factionMembers'
import { type Side, sidesOf, type Unit } from './gates'
import { loadedSeries } from './series'

/**
 * The checks every stage of Game of Thrones' house tags runs on its own pins
 * (#2026 to #2031, #2573, #2659): a stage's test lists its tables and calls
 * `describeStageTags`, and nothing else. Each row is a member's change of
 * side and the episode and chapter that tell it, from the stage's section of
 * `docs/content-provenance/game-of-thrones-factions.md`, never read from the
 * archive. `source` is the one medium that tells it.
 */

const { archive } = loadedSeries('game-of-thrones')

/** One member's change of side on one faction, and where each medium tells it. */
export interface TagPin {
  chapter: number
  episode: number
  faction: string
  id: string
  source?: Unit
}

/** A stage's pins. */
export interface StageTags {
  /** Where a member joins: on no list before, current from the pin. */
  joins: TagPin[]
  /** Where a member leaves: current one count before, former from the pin. */
  leaves: TagPin[]
  /** Met as former members: on no list before, former from the pin. */
  metAsFormer: TagPin[]
  /**
   * Where a former member comes back: former one count before, current from
   * the pin.
   */
  rejoins?: TagPin[]
}

/** Where a member stands on a faction at a bookmark, if anywhere. */
export function standing(
  { faction, id }: Pick<TagPin, 'faction' | 'id'>,
  bookmark: Bookmark,
  locale: Locale = 'en',
): 'current' | 'former' | null {
  const reader = readerFor(archive, bookmark, locale)
  const entity = reader.archive.getEntity(faction)
  if (entity === undefined || !reader.sees(entity)) {
    return null
  }
  const { current, former } = factionMembers(entity, reader)
  if (current.some((member) => member.id === id)) {
    return 'current'
  }

  return former.some((member) => member.id === id) ? 'former' : null
}

/** Each row at both sides of its pin, in each medium that tells it. */
export function casesOf(pins: TagPin[]): (Side & TagPin)[] {
  return pins.flatMap((pin) =>
    sidesOf(pin, archive.series).map((side) => ({ ...pin, ...side })),
  )
}

/**
 * The last count a leak scan reads in one medium: the pin's own where the
 * medium tells it, else the medium's ceiling, which it must never reach.
 */
function lastRead(pin: TagPin, unit: Unit): number {
  const { chapterCeiling, episodeCeiling } = archive.series
  if (unit === 'chapter') {
    return (pin.source ?? unit) === unit ? pin.chapter : chapterCeiling
  }

  return (pin.source ?? unit) === unit ? pin.episode : episodeCeiling
}

/** The sweep's bookmarks, as keys. */
const SWEPT = new Set(
  archive.bookmarks.map((bookmark) => JSON.stringify(bookmark)),
)

/** Each check of a stage's tags, on its own pins. */
export function describeStageTags(
  title: string,
  { joins, leaves, metAsFormer, rejoins = [] }: StageTags,
): void {
  describe(title, () => {
    it.each(casesOf(joins))(
      'join $id to $faction at $unit $gate, and not one before',
      ({ before, faction, id, reached }) => {
        expect(standing({ faction, id }, before)).toBeNull()
        expect(standing({ faction, id }, reached)).toBe('current')
      },
    )

    it.each(casesOf(leaves))(
      'take $id off $faction at $unit $gate, and not one before',
      ({ before, faction, id, reached }) => {
        expect(standing({ faction, id }, before)).toBe('current')
        expect(standing({ faction, id }, reached)).toBe('former')
      },
    )

    it.each(casesOf(metAsFormer))(
      'meet $id as a former member of $faction at $unit $gate, and not before',
      ({ before, faction, id, reached }) => {
        expect(standing({ faction, id }, before)).toBeNull()
        expect(standing({ faction, id }, reached)).toBe('former')
      },
    )

    it.each(casesOf(rejoins))(
      'bring $id back to $faction at $unit $gate, and not one before',
      ({ before, faction, id, reached }) => {
        expect(standing({ faction, id }, before)).toBe('former')
        expect(standing({ faction, id }, reached)).toBe('current')
      },
    )

    // The entry itself, read off the data: a tag on a record's first entry
    // shows on no page before the record opens, wherever the entry is dated.
    it.each([...joins, ...metAsFormer])(
      'tag $id with $faction first on the entry dated at its pin',
      ({ chapter, episode, faction, id }) => {
        const entity = archive.getEntity(id)
        const texts =
          entity === undefined ?
            []
          : (archive.dossierOf(entity)?.affiliation ?? [])
        const first = texts.find(({ factions = [], formerFactions = [] }) =>
          [...factions, ...formerFactions].includes(faction),
        )

        expect([first?.episode, first?.chapter]).toStrictEqual([
          episode,
          chapter,
        ])
      },
    )

    // The payload sweep asks every page on both sides of each pin.
    it.each(casesOf([...joins, ...leaves, ...metAsFormer, ...rejoins]))(
      'sweep both sides of $id on $faction at $unit $gate',
      ({ before, reached }) => {
        expect(SWEPT.has(JSON.stringify(reached))).toBe(true)
        expect(before === null || SWEPT.has(JSON.stringify(before))).toBe(true)
      },
    )

    // The leak scan: no count before the pin puts the member on the page, in
    // either list, and a medium that does not tell the pin never does.
    it.each(
      [...joins, ...metAsFormer].flatMap((pin) =>
        (['episode', 'chapter'] as const).map((unit) => ({ ...pin, unit })),
      ),
    )(
      'show $id on $faction no sooner than the pin ($unit)',
      ({ unit, ...pin }) => {
        const { faction, id, source = unit } = pin
        const entity = archive.getEntity(faction)
        const told = source === unit
        const last = lastRead(pin, unit)
        const changes =
          entity === undefined ? {} : changesIn(archive, entity, [unit, last])

        expect(changes[id]?.[0]).toBe(told ? last : undefined)
      },
    )
  })
}
