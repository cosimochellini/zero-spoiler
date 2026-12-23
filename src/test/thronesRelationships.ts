import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Locale } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import { relationshipsPage } from '~/server/archive/pages.server'
import { readerFor } from '~/server/archive/reader.server'
import { withoutDrawings } from '~/test/archive'
import { bookmarkAt, type Unit } from '~/test/gates'
import { loadedSeries } from '~/test/series'

/**
 * The kit of the Game of Thrones stage-6 relationship tests (#1943): one row
 * per step, written from the scene, and the cards a reader sees at a count.
 * The expected steps come from the rows alone; the kit reads the archive
 * only for the dial's ceilings and, in `stageSixSteps`, for the entries a
 * table must list.
 */

const { archive } = loadedSeries('game-of-thrones')

/** One step of an owner's page: the words new on one person's card. */
export interface RelationshipPin {
  /** The count the step opens at, in `unit`. */
  at: number
  /** The count of the other medium that orders the entry. */
  order: number
  owner: string
  person: string
  unit: Unit
  words: Record<Locale, string>
}

/** An owner's cards at a bookmark, drawings left out. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(
    relationshipsPage(id, readerFor(archive, bookmark, locale)),
  )
}

/** The summary an owner shows on a person at a count, if any. */
export function cardOn(
  [owner, person]: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): string | undefined {
  return projected(owner, bookmarkAt(unit, count), locale).find(
    (relation) => relation.person.id === person,
  )?.summary
}

/** The type an owner gives a person at a count, if any. */
export function typeOn(
  [owner, person]: [string, string],
  [unit, count]: [Unit, number],
  locale: Locale,
): string | undefined {
  return projected(owner, bookmarkAt(unit, count), locale).find(
    (relation) => relation.person.id === person,
  )?.type
}

/** The people an owner shows cards on at a count. */
export function people(
  owner: string,
  [unit, count]: [Unit, number],
  locale: Locale,
): string[] {
  return projected(owner, bookmarkAt(unit, count), locale).map(
    ({ person }) => person.id,
  )
}

/** The medium a pin's step is not told in. */
function otherUnit(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** The last count of a unit. */
function lastCountOf(unit: Unit): number {
  return unit === 'episode' ?
      archive.series.episodeCeiling
    : archive.series.chapterCeiling
}

/** The counts after stage 5 and up to stage 6's edge, in each unit. */
const STAGE_SIX: Record<Unit, [number, number]> = {
  episode: [51, 60],
  chapter: [272, 344],
}

/**
 * An owner's snapshots told inside stage 6, as `unit count` labels in the
 * unit that tells each. A snapshot both media tell gets a label in each.
 */
export function stageSixSteps(owner: string): string[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }
  const units: Unit[] = ['episode', 'chapter']

  const entries = archive.datedOf(entity, 'relationships')

  return units.flatMap((unit) => {
    const [from, to] = STAGE_SIX[unit]

    return entries
      .filter((entry) => toldIn(entry, unit))
      .map((entry) => (unit === 'episode' ? entry.episode : entry.chapter))
      .filter(
        (count): count is number =>
          count !== undefined && count >= from && count <= to,
      )
      .map((count) => `${unit} ${String(count)}`)
  })
}

/** The `unit at` labels a table pins for an owner, each once. */
export function pinnedSteps(pins: RelationshipPin[], owner: string): string[] {
  return [
    ...new Set(
      pins
        .filter((pin) => pin.owner === owner)
        .map(({ unit, at }) => `${unit} ${String(at)}`),
    ),
  ]
}

/**
 * The two checks every row gets, in one locale. The words are new at the
 * pin: absent one count before it and present at it, so a pin moved one
 * either way fails. They never show in the other medium, at the count that
 * orders the entry or at that medium's end, which catches an entry that
 * lost its `source`. That check means something only for an owner both media
 * tell: a one-medium owner has no page in the other medium at all.
 */
export function checkPins(pins: RelationshipPin[], locale: Locale): void {
  describe('the pinned steps', () => {
    it.each(pins)(
      'opens $owner’s step on $person at $unit $at',
      ({ owner, person, unit, at, words }) => {
        expect(
          cardOn([owner, person], [unit, at - 1], locale) ?? '',
        ).not.toContain(words[locale])
        expect(cardOn([owner, person], [unit, at], locale)).toContain(
          words[locale],
        )
      },
    )

    it.each(pins)(
      'keeps $owner’s step on $person at $unit $at out of the other medium',
      ({ owner, person, unit, order, words }) => {
        const other = otherUnit(unit)

        expect(
          cardOn([owner, person], [other, order], locale) ?? '',
          `${other} ${String(order)}`,
        ).not.toContain(words[locale])
        expect(
          cardOn([owner, person], [other, lastCountOf(other)], locale) ?? '',
          `${other} end`,
        ).not.toContain(words[locale])
      },
    )
  })
}
