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
 * Nothing here reads a gate or a pin from the archive.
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
export function otherUnit(unit: Unit): Unit {
  return unit === 'episode' ? 'chapter' : 'episode'
}

/** The last count of a unit. */
export function lastCountOf(unit: Unit): number {
  return unit === 'episode' ?
      archive.series.episodeCeiling
    : archive.series.chapterCeiling
}
